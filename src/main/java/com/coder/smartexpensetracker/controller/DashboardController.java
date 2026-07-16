package com.coder.smartexpensetracker.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.DashboardResponse;
import com.coder.smartexpensetracker.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "http://localhost:5174"
	})
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<DashboardResponse> getDashboard(
            @PathVariable Long userId) {

        DashboardResponse response = dashboardService.getDashboard(userId);

        return ResponseEntity.ok(response);
    }
}