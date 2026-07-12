package com.coder.smartexpensetracker.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.CategoryReportResponse;
import com.coder.smartexpensetracker.service.CategoryReportService;

@RestController
@RequestMapping("/api/reports")
public class CategoryReportController {

    private final CategoryReportService categoryReportService;

    public CategoryReportController(CategoryReportService categoryReportService) {
        this.categoryReportService = categoryReportService;
    }

    @GetMapping("/category/{userId}")
    public ResponseEntity<List<CategoryReportResponse>> getCategoryWiseReport(
            @PathVariable Long userId) {

        List<CategoryReportResponse> response =
                categoryReportService.getCategoryWiseReport(userId);

        return ResponseEntity.ok(response);
    }
}