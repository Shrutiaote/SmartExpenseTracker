package com.coder.smartexpensetracker.service;

import java.util.List;

import com.coder.smartexpensetracker.dto.CategoryReportResponse;

public interface CategoryReportService {

    List<CategoryReportResponse> getCategoryWiseReport(Long userId);

}