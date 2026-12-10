package com.spendly.backend.repository;

import com.spendly.backend.model.Budget;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Integer> {
    List<Budget> findByUser_Id(Integer userId);
    Optional<Budget> findByBudgetIdAndUser_Id(Integer budgetId, Integer userId);
    Optional<Budget> findByUser_IdAndCategoryNameIgnoreCaseAndMonth(
            Integer userId, String categoryName, String month);
}
