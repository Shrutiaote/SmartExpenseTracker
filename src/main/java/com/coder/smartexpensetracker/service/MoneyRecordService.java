package com.coder.smartexpensetracker.service;

import java.util.List;

import com.coder.smartexpensetracker.dto.AddMoneyRecordRequest;
import com.coder.smartexpensetracker.dto.MoneyRecordResponse;
import com.coder.smartexpensetracker.dto.MoneyRecordSummaryResponse;
import com.coder.smartexpensetracker.dto.UpdateMoneyRecordRequest;

public interface MoneyRecordService {

    MoneyRecordResponse addRecord(AddMoneyRecordRequest request);

    List<MoneyRecordResponse> getRecords(Long userId);

    MoneyRecordResponse getRecordById(Long recordId);

    MoneyRecordResponse updateRecord(Long recordId,
                                     UpdateMoneyRecordRequest request);

    void deleteRecord(Long recordId);

    MoneyRecordResponse markAsCompleted(Long recordId);
    
    MoneyRecordSummaryResponse getSummary(Long userId);

}
