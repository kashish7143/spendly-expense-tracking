
package com.spendly.backend.service;

import com.spendly.backend.model.Transaction;
import com.spendly.backend.model.User;
import com.spendly.backend.repository.TransactionRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionHistoryService {

    private final TransactionRepository transactionRepository;

    public TransactionHistoryService(
            TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public List<Transaction> getTransactionHistory(User user) {
        return transactionRepository.findByUser_Id(user.getId());
    }
}
