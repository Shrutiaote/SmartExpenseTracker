package com.coder.smartexpensetracker.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class SetBudgetRequest {

    @NotNull(message = "User Id is required")
    private Long userId;

    @NotNull(message = "Month is required")
    private Integer month;

    @NotNull(message = "Year is required")
    private Integer year;

    @NotNull(message = "Budget Amount is required")
    @Min(value = 1, message = "Budget must be greater than 0")
    private Double budgetAmount;

    public SetBudgetRequest() {
    }

    public SetBudgetRequest(Long userId, Integer month, Integer year, Double budgetAmount) {
        this.userId = userId;
        this.month = month;
        this.year = year;
        this.budgetAmount = budgetAmount;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Integer getMonth() {
        return month;
    }

    public void setMonth(Integer month) {
        this.month = month;
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public Double getBudgetAmount() {
        return budgetAmount;
    }

    public void setBudgetAmount(Double budgetAmount) {
        this.budgetAmount = budgetAmount;
    }
}