package com.coder.smartexpensetracker.service;

import java.util.List;

import com.coder.smartexpensetracker.dto.CategoryReportResponse;
import com.coder.smartexpensetracker.dto.MonthlyReportResponse;

public interface CategoryReportService {

    List<CategoryReportResponse> getCategoryWiseReport(Long userId);
    
    MonthlyReportResponse getMonthlyReport(Long userId, int year, int month);
    

}