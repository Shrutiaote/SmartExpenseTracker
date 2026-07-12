package com.coder.smartexpensetracker.service.impl;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.DashboardResponse;
import com.coder.smartexpensetracker.repository.ExpenseRepository;
import com.coder.smartexpensetracker.service.DashboardService;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final ExpenseRepository expenseRepository;

    public DashboardServiceImpl(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    @Override
    public DashboardResponse getDashboard(Long userId) {

        DashboardResponse response = new DashboardResponse();

        Double totalExpenses = expenseRepository.getTotalExpensesByUser(userId);

        response.setTotalExpenses(totalExpenses);
        response.setTotalTransactions(
                expenseRepository.getTotalTransactionsByUser(userId));
        response.setHighestExpense(
                expenseRepository.getHighestExpenseByUser(userId));
        response.setAverageExpense(
                expenseRepository.getAverageExpenseByUser(userId));

        return response;
    }
}