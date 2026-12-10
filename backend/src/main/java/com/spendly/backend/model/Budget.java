package com.spendly.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "budgets")
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "budget_id")
    private Integer budgetId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "category_name")
    private String categoryName;

    @Column(name = "amount", nullable = false)
    private BigDecimal amount;

    // Store month as yyyy-MM, for example 2026-12.
    @Column(name = "month", nullable = false)
    private String month;

    public Integer getBudgetId() { return budgetId; }
    public void setBudgetId(Integer budgetId) { this.budgetId = budgetId; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    public String getMonth() { return month; }
    public void setMonth(String month) { this.month = month; }
}
