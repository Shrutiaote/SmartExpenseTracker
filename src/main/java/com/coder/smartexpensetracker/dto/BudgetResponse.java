package com.coder.smartexpensetracker.dto;

public class BudgetResponse {

    private Long budgetId;
    private Integer month;
    private Integer year;
    private Double budgetAmount;
    private String message;

    public BudgetResponse() {
    }

    public BudgetResponse(Long budgetId, Integer month, Integer year,
                          Double budgetAmount, String message) {
        this.budgetId = budgetId;
        this.month = month;
        this.year = year;
        this.budgetAmount = budgetAmount;
        this.message = message;
    }

    public Long getBudgetId() {
        return budgetId;
    }

    public void setBudgetId(Long budgetId) {
        this.budgetId = budgetId;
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

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}