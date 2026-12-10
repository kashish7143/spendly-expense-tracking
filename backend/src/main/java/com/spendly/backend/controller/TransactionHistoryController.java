package com.spendly.backend.controller;

import com.spendly.backend.model.Category;
import com.spendly.backend.model.Transaction;
import com.spendly.backend.model.User;
import com.spendly.backend.repository.CategoryRepository;
import com.spendly.backend.repository.UserRepository;
import com.spendly.backend.service.CurrentUserService;
import com.spendly.backend.service.TransactionHistoryService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/transaction-history")
public class TransactionHistoryController {

    private final TransactionHistoryService transactionHistoryService;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final CurrentUserService currentUserService;

    public TransactionHistoryController(TransactionHistoryService transactionHistoryService,
                                        UserRepository userRepository,
                                        CategoryRepository categoryRepository,
                                        CurrentUserService currentUserService) {
        this.transactionHistoryService = transactionHistoryService;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public List<Map<String, Object>> getTransactionHistory(Authentication authentication) {
        User user = userRepository.findByEmail(currentUserService.getEmail(authentication))
                .orElseThrow(() -> new IllegalStateException("User account was not found."));

        return transactionHistoryService.getTransactionHistory(user).stream()
                .map(transaction -> {
                    String category = categoryRepository.findById(transaction.getCategoryId())
                            .map(Category::getCategoryName).orElse("Other");
                    Map<String, Object> row = new LinkedHashMap<>();
                    row.put("id", transaction.getId());
                    row.put("title", transaction.getTitle());
                    row.put("category", category);
                    row.put("amount", transaction.getAmount());
                    row.put("type", transaction.getType());
                    row.put("date", transaction.getTransactionDate());
                    row.put("transactionDate", transaction.getTransactionDate());
                    return row;
                })
                .toList();
    }
}
