package com.coder.smartexpensetracker.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.AddExpenseRequest;
import com.coder.smartexpensetracker.dto.AddExpenseResponse;
import com.coder.smartexpensetracker.dto.ExpenseListResponse;
import com.coder.smartexpensetracker.dto.ExpenseResponse;
import com.coder.smartexpensetracker.dto.UpdateExpenseRequest;
import com.coder.smartexpensetracker.service.ExpenseService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "http://localhost:5174"
	})
@Validated
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    // Add Expense
    @PostMapping
    public ResponseEntity<AddExpenseResponse> addExpense(
            @Valid @RequestBody AddExpenseRequest request) {

        AddExpenseResponse response = expenseService.addExpense(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get All Expenses of a User
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ExpenseListResponse>> getExpensesByUser(
            @PathVariable Long userId) {

        List<ExpenseListResponse> expenses = expenseService.getExpensesByUser(userId);

        return ResponseEntity.ok(expenses);
    }
    
    @GetMapping("/{expenseId}")
    public ResponseEntity<ExpenseResponse> getExpenseById(
            @PathVariable Long expenseId) {

        ExpenseResponse response = expenseService.getExpenseById(expenseId);

        return ResponseEntity.ok(response);
    }
    
    
    
    
    // update expense
    @PutMapping("/{expenseId}")
    public ResponseEntity<ExpenseResponse> updateExpense(
            @PathVariable Long expenseId,
            @Valid @RequestBody UpdateExpenseRequest request) {

        ExpenseResponse response = expenseService.updateExpense(expenseId, request);

        return ResponseEntity.ok(response);
    }
    
    @DeleteMapping("/{expenseId}")
    public ResponseEntity<String> deleteExpense(@PathVariable Long expenseId) {

        expenseService.deleteExpense(expenseId);

        return ResponseEntity.ok("Expense Deleted Successfully");
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<ExpenseResponse>> searchExpenses(

            @RequestParam Long userId,

            @RequestParam(required = false)
            String keyword,

            @RequestParam(required = false)
            String category,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate,

            @RequestParam(required = false)
            Double minAmount,

            @RequestParam(required = false)
            Double maxAmount) {

        return ResponseEntity.ok(
                expenseService.searchExpenses(
                        userId,
                        keyword,
                        category,
                        startDate,
                        endDate,
                        minAmount,
                        maxAmount
                )
        );
    }
}