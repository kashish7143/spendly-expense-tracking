package com.spendly.backend.controller;

import com.spendly.backend.model.Category;
import com.spendly.backend.model.Transaction;
import com.spendly.backend.model.User;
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
@RequestMapping("/api/reports")
public class ReportsController {

    private final TransactionRepository transactionRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;

    public ReportsController(TransactionRepository transactionRepository,
                             CategoryRepository categoryRepository,
                             UserRepository userRepository,
                             CurrentUserService currentUserService) {
        this.transactionRepository = transactionRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public Map<String, Object> getReport(@RequestParam(required = false) String month,
                                         Authentication authentication) {
        User user = userRepository.findByEmail(currentUserService.getEmail(authentication))
                .orElseThrow(() -> new IllegalStateException("User account was not found."));

        YearMonth selectedMonth = month == null || month.isBlank()
                ? YearMonth.now() : YearMonth.parse(month);
        LocalDate start = selectedMonth.atDay(1);
        LocalDate end = selectedMonth.atEndOfMonth();

        List<Transaction> transactions = transactionRepository.findByUser_Id(user.getId())
                .stream()
                .filter(t -> t.getTransactionDate() != null &&
                        !t.getTransactionDate().isBefore(start) &&
                        !t.getTransactionDate().isAfter(end))
                .toList();

        BigDecimal income = BigDecimal.ZERO;
        BigDecimal expense = BigDecimal.ZERO;
        Map<Integer, BigDecimal> categoryTotals = new HashMap<>();

        for (Transaction transaction : transactions) {
            if ("Income".equalsIgnoreCase(transaction.getType())) {
                income = income.add(transaction.getAmount());
            } else if ("Expense".equalsIgnoreCase(transaction.getType())) {
                expense = expense.add(transaction.getAmount());
                if (transaction.getCategoryId() != null) {
                    categoryTotals.merge(transaction.getCategoryId(), transaction.getAmount(), BigDecimal::add);
                }
            }
        }

        List<Map<String, Object>> categories = new ArrayList<>();
        for (Category category : categoryRepository.findAll()) {
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("name", category.getCategoryName());
            row.put("amount", categoryTotals.getOrDefault(category.getCategoryId(), BigDecimal.ZERO));
            categories.add(row);
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("month", selectedMonth.toString());
        result.put("income", income);
        result.put("expense", expense);
        result.put("balance", income.subtract(expense));
        result.put("categories", categories);
        return result;
    }
}
