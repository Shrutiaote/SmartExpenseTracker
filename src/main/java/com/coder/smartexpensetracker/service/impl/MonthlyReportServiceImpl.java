package com.coder.smartexpensetracker.service.impl;

import java.time.LocalDate;

import org.springframework.stereotype.Service;


import com.coder.smartexpensetracker.dto.MonthlyReportResponse;
import com.coder.smartexpensetracker.repository.ExpenseRepository;
import com.coder.smartexpensetracker.service.MonthlyReportService;


@Service
public class MonthlyReportServiceImpl implements MonthlyReportService {

    private final ExpenseRepository expenseRepository;

    public MonthlyReportServiceImpl(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    @Override
    public MonthlyReportResponse getMonthlyReport(Long userId, int month, int year) {

    	  LocalDate startDate = LocalDate.of(year, month, 1);

    	    LocalDate endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());

    	    Double totalExpense = expenseRepository.getMonthlyExpense(
    	            userId,
    	            startDate,
    	            endDate
    	    );

    	    return new MonthlyReportResponse(
    	            month,
    	            year,
    	            totalExpense
    	    );
    }

}

	