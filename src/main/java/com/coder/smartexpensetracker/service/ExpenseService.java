package com.coder.smartexpensetracker.service;

import java.util.List;

import com.coder.smartexpensetracker.dto.AddExpenseRequest;
import com.coder.smartexpensetracker.dto.AddExpenseResponse;
import com.coder.smartexpensetracker.dto.ExpenseListResponse;
import com.coder.smartexpensetracker.dto.ExpenseResponse;
import com.coder.smartexpensetracker.dto.UpdateExpenseRequest;

public interface ExpenseService {

    AddExpenseResponse addExpense(AddExpenseRequest request);
    
    List<ExpenseListResponse> getExpensesByUser(Long userId);
    
    ExpenseResponse updateExpense(Long expenseId, UpdateExpenseRequest request);

    void deleteExpense(Long expenseId);
    
    ExpenseResponse getExpenseById(Long expenseId);
}