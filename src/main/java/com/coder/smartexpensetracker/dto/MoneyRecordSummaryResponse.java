package com.coder.smartexpensetracker.dto;

public class MoneyRecordSummaryResponse {

    private Double totalBorrowed;
    private Double totalLent;
    private Double pendingAmount;
    private Double completedAmount;

    public MoneyRecordSummaryResponse() {
    }

    public Double getTotalBorrowed() {
        return totalBorrowed;
    }

    public void setTotalBorrowed(Double totalBorrowed) {
        this.totalBorrowed = totalBorrowed;
    }

    public Double getTotalLent() {
        return totalLent;
    }

    public void setTotalLent(Double totalLent) {
        this.totalLent = totalLent;
    }

    public Double getPendingAmount() {
        return pendingAmount;
    }

    public void setPendingAmount(Double pendingAmount) {
        this.pendingAmount = pendingAmount;
    }

    public Double getCompletedAmount() {
        return completedAmount;
    }

    public void setCompletedAmount(Double completedAmount) {
        this.completedAmount = completedAmount;
    }

}