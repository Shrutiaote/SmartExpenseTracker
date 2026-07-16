package com.coder.smartexpensetracker.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.CategoryReportResponse;
import com.coder.smartexpensetracker.dto.MonthlyReportResponse;
import com.coder.smartexpensetracker.service.CategoryReportService;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "http://localhost:5174"
	})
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
    
    @GetMapping("/monthly/{userId}")
    public ResponseEntity<MonthlyReportResponse> getMonthlyReport(

            @PathVariable Long userId,

            @RequestParam int year,

            @RequestParam int month

    ) {

        MonthlyReportResponse response =
                categoryReportService.getMonthlyReport(userId, year, month);

        return ResponseEntity.ok(response);

    }
    
}