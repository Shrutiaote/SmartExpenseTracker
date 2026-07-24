package com.coder.smartexpensetracker.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.BudgetResponse;
import com.coder.smartexpensetracker.dto.BudgetSummaryResponse;
import com.coder.smartexpensetracker.dto.SetBudgetRequest;
import com.coder.smartexpensetracker.service.BudgetService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/budgets")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174"
})
@Validated
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    // Set or Update Budget
    @PostMapping
    public ResponseEntity<BudgetResponse> setBudget(
            @Valid @RequestBody SetBudgetRequest request) {

        BudgetResponse response = budgetService.setBudget(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get Budget
    @GetMapping("/{userId}/{month}/{year}")
    public ResponseEntity<BudgetResponse> getBudget(
            @PathVariable Long userId,
            @PathVariable Integer month,
            @PathVariable Integer year) {

        return ResponseEntity.ok(
                budgetService.getBudget(userId, month, year));
    }
    
    @GetMapping("/summary/{userId}/{month}/{year}")
    public ResponseEntity<BudgetSummaryResponse> getBudgetSummary(

            @PathVariable Long userId,
            @PathVariable Integer month,
            @PathVariable Integer year) {

        return ResponseEntity.ok(
                budgetService.getBudgetSummary(
                        userId,
                        month,
                        year));

    }
}