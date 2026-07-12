package com.coder.smartexpensetracker.dto;

public class MonthlyReportResponse {

	private int month;
	private int year;
	private Double totalExpense;
	
	public MonthlyReportResponse() {
		// TODO Auto-generated constructor stub
	}

	public MonthlyReportResponse(int month, int year, Double totalExpense) {
		super();
		this.month = month;
		this.year = year;
		this.totalExpense = totalExpense;
	}

	public int getMonth() {
		return month;
	}

	public void setMonth(int month) {
		this.month = month;
	}

	public int getYear() {
		return year;
	}

	public void setYear(int year) {
		this.year = year;
	}

	public Double getTotalExpense() {
		return totalExpense;
	}

	public void setTotalExpense(Double totalExpense) {
		this.totalExpense = totalExpense;
	}
	
	
}
