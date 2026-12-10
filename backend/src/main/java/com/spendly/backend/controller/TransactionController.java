package com.spendly.backend.controller;

import com.spendly.backend.model.Category;
import com.spendly.backend.model.Transaction;
import com.spendly.backend.model.User;
import com.spendly.backend.repository.CategoryRepository;
import com.spendly.backend.repository.UserRepository;
import com.spendly.backend.service.CurrentUserService;
import com.spendly.backend.service.TransactionService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final CurrentUserService currentUserService;

    public TransactionController(TransactionService transactionService,
                                 UserRepository userRepository,
                                 CategoryRepository categoryRepository,
                                 CurrentUserService currentUserService) {
        this.transactionService = transactionService;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.currentUserService = currentUserService;
    }

    @PostMapping
    public Map<String, Object> addTransaction(@RequestBody Map<String, Object> data,
                                               Authentication authentication) {
        User user = getUser(authentication);
        String categoryName = String.valueOf(data.getOrDefault("category", ""));
        Category category = categoryRepository.findByCategoryNameIgnoreCase(categoryName.trim())
                .orElseThrow(() -> new IllegalArgumentException("Please select a valid category."));

        Transaction transaction = new Transaction();
        transaction.setUser(user);
        transaction.setCategoryId(category.getCategoryId());
        transaction.setTitle(String.valueOf(data.get("title")).trim());
        transaction.setAmount(new BigDecimal(String.valueOf(data.get("amount"))));
        transaction.setType(String.valueOf(data.get("type")));
        transaction.setTransactionDate(LocalDate.parse(String.valueOf(data.get("transactionDate"))));

        if (transaction.getTitle().isBlank() || transaction.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Title and a positive amount are required.");
        }

        return toResponse(transactionService.addTransaction(transaction), category.getCategoryName());
    }

    @GetMapping
    public List<Map<String, Object>> getTransactions(Authentication authentication) {
        User user = getUser(authentication);
        return transactionService.getTransactions(user).stream()
                .map(this::toResponse)
                .toList();
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteTransaction(@PathVariable Integer id,
                                                  Authentication authentication) {
        User user = getUser(authentication);
        transactionService.deleteTransactionForUser(id, user.getId());
        return Map.of("message", "Transaction deleted successfully.");
    }

    private User getUser(Authentication authentication) {
        String email = currentUserService.getEmail(authentication);
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("User account was not found."));
    }

    private Map<String, Object> toResponse(Transaction transaction) {
        String categoryName = categoryRepository.findById(transaction.getCategoryId())
                .map(Category::getCategoryName).orElse("Other");
        return toResponse(transaction, categoryName);
    }

    private Map<String, Object> toResponse(Transaction transaction, String categoryName) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("id", transaction.getId());
        result.put("title", transaction.getTitle());
        result.put("amount", transaction.getAmount());
        result.put("type", transaction.getType());
        result.put("category", categoryName);
        result.put("transactionDate", transaction.getTransactionDate());
        return result;
    }
}
