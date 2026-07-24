package com.coder.smartexpensetracker.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.AddMoneyRecordRequest;
import com.coder.smartexpensetracker.dto.MoneyRecordResponse;
import com.coder.smartexpensetracker.dto.UpdateMoneyRecordRequest;
import com.coder.smartexpensetracker.service.MoneyRecordService;
import com.coder.smartexpensetracker.dto.MoneyRecordSummaryResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/money-records")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174"
})
@Validated
public class MoneyRecordController {

    private final MoneyRecordService moneyRecordService;

    public MoneyRecordController(MoneyRecordService moneyRecordService) {
        this.moneyRecordService = moneyRecordService;
    }

    // Add Borrow/Lend Record
    @PostMapping
    public ResponseEntity<MoneyRecordResponse> addRecord(
            @Valid @RequestBody AddMoneyRecordRequest request) {

        MoneyRecordResponse response = moneyRecordService.addRecord(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get All Records of User
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<MoneyRecordResponse>> getRecords(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                moneyRecordService.getRecords(userId));
    }

    // Get Record By Id
    @GetMapping("/{recordId}")
    public ResponseEntity<MoneyRecordResponse> getRecordById(
            @PathVariable Long recordId) {

        return ResponseEntity.ok(
                moneyRecordService.getRecordById(recordId));
    }

    // Update Record
    @PutMapping("/{recordId}")
    public ResponseEntity<MoneyRecordResponse> updateRecord(
            @PathVariable Long recordId,
            @Valid @RequestBody UpdateMoneyRecordRequest request) {

        return ResponseEntity.ok(
                moneyRecordService.updateRecord(recordId, request));
    }

    // Delete Record
    @DeleteMapping("/{recordId}")
    public ResponseEntity<String> deleteRecord(
            @PathVariable Long recordId) {

        moneyRecordService.deleteRecord(recordId);

        return ResponseEntity.ok("Record Deleted Successfully");
    }

    // Mark as Completed
    @PutMapping("/complete/{recordId}")
    public ResponseEntity<MoneyRecordResponse> markAsCompleted(
            @PathVariable Long recordId) {

        return ResponseEntity.ok(
                moneyRecordService.markAsCompleted(recordId));
    }
    
    @GetMapping("/summary/{userId}")
    public ResponseEntity<MoneyRecordSummaryResponse> getSummary(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                moneyRecordService.getSummary(userId));
    }

}