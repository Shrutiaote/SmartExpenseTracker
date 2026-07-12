package com.coder.smartexpensetracker.dto;

public class CategoryReportResponse {

    private String category;
    private Double totalAmount;

    // No-Argument Constructor
    public CategoryReportResponse() {
    }

    // Parameterized Constructor (Required for JPQL DTO Projection)
    public CategoryReportResponse(String category, Double totalAmount) {
        this.category = category;
        this.totalAmount = totalAmount;
    }

    // Getters and Setters
    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }
}