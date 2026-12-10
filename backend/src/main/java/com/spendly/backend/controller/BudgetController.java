package com.spendly.backend.controller;

import com.spendly.backend.model.Budget;
import com.spendly.backend.model.User;
import com.spendly.backend.repository.BudgetRepository;
import com.spendly.backend.repository.CategoryRepository;
import com.spendly.backend.repository.TransactionRepository;
import com.spendly.backend.repository.UserRepository;
import com.spendly.backend.service.CurrentUserService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.*;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final TransactionRepository transactionRepository;
    private final CurrentUserService currentUserService;

    public BudgetController(BudgetRepository budgetRepository,
                            UserRepository userRepository,
                            CategoryRepository categoryRepository,
                            TransactionRepository transactionRepository,
                            CurrentUserService currentUserService) {
        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.transactionRepository = transactionRepository;
        this.currentUserService = currentUserService;
    }

    @PostMapping
    public Map<String, Object> addBudget(@RequestBody Map<String, Object> data,
                                         Authentication authentication) {
        User user = getUser(authentication);
        String categoryName = String.valueOf(data.getOrDefault("category", "")).trim();
        if (categoryName.isBlank() || categoryRepository.findByCategoryNameIgnoreCase(categoryName).isEmpty()) {
            throw new IllegalArgumentException("Please select a valid category.");
        }

        BigDecimal amount = new BigDecimal(String.valueOf(data.get("amount")));
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Budget amount must be greater than zero.");
        }

        String month = String.valueOf(data.get("month"));
        YearMonth.parse(month);

        Budget budget = budgetRepository
                .findByUser_IdAndCategoryNameIgnoreCaseAndMonth(user.getId(), categoryName, month)
                .orElseGet(Budget::new);
        budget.setUser(user);
        budget.setCategoryName(categoryName);
        budget.setAmount(amount);
        budget.setMonth(month);
        return toResponse(budgetRepository.save(budget), user.getId());
    }

    @GetMapping
    public List<Map<String, Object>> getBudgets(Authentication authentication) {
        User user = getUser(authentication);
        return budgetRepository.findByUser_Id(user.getId()).stream()
                .map(budget -> toResponse(budget, user.getId()))
                .toList();
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteBudget(@PathVariable Integer id,
                                            Authentication authentication) {
        User user = getUser(authentication);
        Budget budget = budgetRepository.findByBudgetIdAndUser_Id(id, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Budget not found."));
        budgetRepository.delete(budget);
        return Map.of("message", "Budget deleted successfully.");
    }

    private Map<String, Object> toResponse(Budget budget, Integer userId) {
        YearMonth yearMonth = YearMonth.parse(budget.getMonth());
        LocalDate start = yearMonth.atDay(1);
        LocalDate end = yearMonth.atEndOfMonth();
        String categoryName = budget.getCategoryName() == null ? "Other" : budget.getCategoryName();
        Integer categoryId = categoryRepository.findByCategoryNameIgnoreCase(categoryName)
                .map(category -> category.getCategoryId()).orElse(-1);

        BigDecimal spent = BigDecimal.ZERO;
        if (categoryId > 0) {
            spent = transactionRepository
                    .findByUser_IdAndCategoryIdAndTypeIgnoreCaseAndTransactionDateBetween(
                            userId, categoryId, "Expense", start, end)
                    .stream()
                    .map(transaction -> transaction.getAmount())
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", budget.getBudgetId());
        result.put("category", categoryName);
        result.put("amount", budget.getAmount());
        result.put("spent", spent);
        result.put("remaining", budget.getAmount().subtract(spent));
        result.put("month", budget.getMonth());
        result.put("progress", budget.getAmount().signum() == 0 ? 0 :
                spent.multiply(BigDecimal.valueOf(100)).divide(budget.getAmount(), 2,
                        java.math.RoundingMode.HALF_UP));
        return result;
    }

    private User getUser(Authentication authentication) {
        return userRepository.findByEmail(currentUserService.getEmail(authentication))
                .orElseThrow(() -> new IllegalStateException("User account was not found."));
    }
}
