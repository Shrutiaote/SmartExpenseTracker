package com.coder.smartexpensetracker.service;

import com.coder.smartexpensetracker.dto.MoneyRecordSummaryResponse;
import com.coder.smartexpensetracker.dto.MonthlyReportResponse;

public interface MonthlyReportService {

    MonthlyReportResponse getMonthlyReport(Long userId, int month, int year);

    
}