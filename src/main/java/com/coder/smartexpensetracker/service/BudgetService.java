package com.coder.smartexpensetracker.service;

import com.coder.smartexpensetracker.dto.BudgetResponse;
import com.coder.smartexpensetracker.dto.BudgetSummaryResponse;
import com.coder.smartexpensetracker.dto.SetBudgetRequest;

public interface BudgetService {

    BudgetResponse setBudget(SetBudgetRequest request);

    BudgetResponse getBudget(Long userId, Integer month, Integer year);
    
    BudgetSummaryResponse getBudgetSummary(Long userId, Integer month, Integer year);

}