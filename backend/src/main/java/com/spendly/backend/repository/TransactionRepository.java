package com.spendly.backend.repository;

import com.spendly.backend.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TransactionRepository extends JpaRepository<Transaction, Integer> {

    List<Transaction> findByUser_Id(Integer userId);

    Optional<Transaction> findByIdAndUser_Id(Integer id, Integer userId);

    List<Transaction> findByUser_IdAndCategoryIdAndTypeIgnoreCaseAndTransactionDateBetween(
            Integer userId, Integer categoryId, String type,
            LocalDate startDate, LocalDate endDate);
}
