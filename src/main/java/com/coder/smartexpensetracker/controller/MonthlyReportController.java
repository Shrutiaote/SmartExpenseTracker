package com.coder.smartexpensetracker.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.coder.smartexpensetracker.dto.MonthlyReportResponse;
import com.coder.smartexpensetracker.service.MonthlyReportService;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "http://localhost:5174"
	})
public class MonthlyReportController {

    private final MonthlyReportService monthlyReportService;

    public MonthlyReportController(MonthlyReportService monthlyReportService) {
        this.monthlyReportService = monthlyReportService;
    }

    @GetMapping("/monthly")
    public ResponseEntity<MonthlyReportResponse> getMonthlyReport(
            @RequestParam Long userId,
            @RequestParam int month,
            @RequestParam int year) {

        MonthlyReportResponse response =
                monthlyReportService.getMonthlyReport(userId, month, year);

        return ResponseEntity.ok(response);
    }
}