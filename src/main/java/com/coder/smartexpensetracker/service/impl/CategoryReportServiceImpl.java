package com.coder.smartexpensetracker.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.CategoryReportResponse;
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
}