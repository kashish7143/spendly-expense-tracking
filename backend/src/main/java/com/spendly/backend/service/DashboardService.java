package com.spendly.backend.service;

import com.spendly.backend.model.Category;
import com.spendly.backend.model.Transaction;
import com.spendly.backend.repository.CategoryRepository;
import com.spendly.backend.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final TransactionRepository transactionRepository;
    private final CategoryRepository categoryRepository;

    public DashboardService(TransactionRepository transactionRepository,
                            CategoryRepository categoryRepository) {
        this.transactionRepository = transactionRepository;
        this.categoryRepository = categoryRepository;
    }

    public Map<String, Object> getDashboardData(Integer userId) {
        List<Transaction> transactions = transactionRepository.findByUser_Id(userId);
        BigDecimal income = BigDecimal.ZERO;
        BigDecimal expense = BigDecimal.ZERO;

        for (Transaction transaction : transactions) {
            if ("Income".equalsIgnoreCase(transaction.getType())) {
                income = income.add(transaction.getAmount());
            } else if ("Expense".equalsIgnoreCase(transaction.getType())) {
                expense = expense.add(transaction.getAmount());
            }
        }

        Map<Integer, String> categoryNames = categoryRepository.findAll().stream()
                .collect(Collectors.toMap(Category::getCategoryId, Category::getCategoryName));

        List<Map<String, Object>> recentTransactions = transactions.stream()
                .sorted(Comparator.comparing(Transaction::getTransactionDate,
                        Comparator.nullsLast(Comparator.reverseOrder())))
                .limit(5)
                .map(transaction -> {
                    Map<String, Object> row = new LinkedHashMap<>();
                    row.put("id", transaction.getId());
                    row.put("title", transaction.getTitle());
                    row.put("amount", transaction.getAmount());
                    row.put("type", transaction.getType());
                    row.put("category", categoryNames.getOrDefault(transaction.getCategoryId(), "Other"));
                    row.put("transactionDate", transaction.getTransactionDate());
                    return row;
                })
                .toList();

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("income", income);
        result.put("expense", expense);
        result.put("balance", income.subtract(expense));
        result.put("recentTransactions", recentTransactions);
        return result;
    }
}
