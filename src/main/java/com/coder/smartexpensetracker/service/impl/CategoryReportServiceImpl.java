package com.coder.smartexpensetracker.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.CategoryReportResponse;
import com.coder.smartexpensetracker.dto.MonthlyReportResponse;
import com.coder.smartexpensetracker.repository.ExpenseRepository;
import com.coder.smartexpensetracker.service.CategoryReportService;

@Service
public class CategoryReportServiceImpl implements CategoryReportService {

    private final ExpenseRepository expenseRepository;

    public CategoryReportServiceImpl(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    @Override
    public List<CategoryReportResponse> getCategoryWiseReport(Long userId) {

        // We'll write the logic next
    	return expenseRepository.getCategoryWiseExpenses(userId);


    }
    
    @Override
    public MonthlyReportResponse getMonthlyReport(Long userId, int year, int month) {

        LocalDate startDate = LocalDate.of(year, month, 1);

        LocalDate endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());

        Double total = expenseRepository.getMonthlyExpense(
                userId,
                startDate,
                endDate
        );

        return new MonthlyReportResponse(month, year, total);

    }
   
}