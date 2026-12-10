package com.spendly.backend.service;

import com.spendly.backend.model.Transaction;
import com.spendly.backend.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public Transaction addTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    public List<Transaction> getTransactions(com.spendly.backend.model.User user) {
        return transactionRepository.findByUser_Id(user.getId());
    }

    public void deleteTransactionForUser(Integer id, Integer userId) {
        Transaction transaction = transactionRepository.findByIdAndUser_Id(id, userId)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found."));
        transactionRepository.delete(transaction);
    }
}
