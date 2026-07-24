package com.coder.smartexpensetracker.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.AddMoneyRecordRequest;
import com.coder.smartexpensetracker.dto.MoneyRecordResponse;
import com.coder.smartexpensetracker.dto.MoneyRecordSummaryResponse;
import com.coder.smartexpensetracker.dto.UpdateMoneyRecordRequest;
import com.coder.smartexpensetracker.entity.MoneyRecord;
import com.coder.smartexpensetracker.entity.User;
import com.coder.smartexpensetracker.repository.MoneyRecordRepository;
import com.coder.smartexpensetracker.repository.UserRepository;
import com.coder.smartexpensetracker.service.MoneyRecordService;
import com.coder.smartexpensetracker.service.NotificationService;

@Service
public class MoneyRecordServiceImpl implements MoneyRecordService {

    private final MoneyRecordRepository moneyRecordRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public MoneyRecordServiceImpl(
            MoneyRecordRepository moneyRecordRepository,
            UserRepository userRepository,
            NotificationService notificationService) {

        this.moneyRecordRepository = moneyRecordRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    
    @Override
    public MoneyRecordResponse addRecord(AddMoneyRecordRequest request) {

        // Find the user
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        // Create MoneyRecord
        MoneyRecord record = new MoneyRecord();

        record.setUser(user);
        record.setPersonName(request.getPersonName());
        record.setAmount(request.getAmount());
        record.setType(request.getType());
        record.setDueDate(request.getDueDate());
        record.setStatus(request.getStatus());
        record.setRemarks(request.getRemarks());

        // Save
        MoneyRecord savedRecord = moneyRecordRepository.save(record);

        // Create Notification
        notificationService.createNotification(
                user.getUserId(),
                request.getType() + " Record Added",
                "₹" + request.getAmount()
                        + " with "
                        + request.getPersonName()
                        + " has been added."
        );

        // Prepare Response
        MoneyRecordResponse response = new MoneyRecordResponse();

        response.setRecordId(savedRecord.getRecordId());
        response.setPersonName(savedRecord.getPersonName());
        response.setAmount(savedRecord.getAmount());
        response.setType(savedRecord.getType());
        response.setDueDate(savedRecord.getDueDate());
        response.setStatus(savedRecord.getStatus());
        response.setRemarks(savedRecord.getRemarks());
        response.setMessage("Record Added Successfully");

        return response;
    }

    @Override
    public List<MoneyRecordResponse> getRecords(Long userId) {

    	 // Find User
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));
        
        
     // Fetch all records
        List<MoneyRecord> records = moneyRecordRepository.findByUser(user);

        List<MoneyRecordResponse> responseList = new ArrayList<>();

        for (MoneyRecord record : records) {

            MoneyRecordResponse response = new MoneyRecordResponse();

            response.setRecordId(record.getRecordId());
            response.setPersonName(record.getPersonName());
            response.setAmount(record.getAmount());
            response.setType(record.getType());
            response.setDueDate(record.getDueDate());
            response.setStatus(record.getStatus());
            response.setRemarks(record.getRemarks());

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public MoneyRecordResponse getRecordById(Long recordId) {
    	MoneyRecord record = moneyRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Record Not Found"));

        MoneyRecordResponse response = new MoneyRecordResponse();

        response.setRecordId(record.getRecordId());
        response.setPersonName(record.getPersonName());
        response.setAmount(record.getAmount());
        response.setType(record.getType());
        response.setDueDate(record.getDueDate());
        response.setStatus(record.getStatus());
        response.setRemarks(record.getRemarks());

        return response;
    }

    @Override
    public MoneyRecordResponse updateRecord(Long recordId,
            UpdateMoneyRecordRequest request) {

    	 MoneyRecord record = moneyRecordRepository.findById(recordId)
    	            .orElseThrow(() -> new RuntimeException("Record Not Found"));

    	    record.setPersonName(request.getPersonName());
    	    record.setAmount(request.getAmount());
    	    record.setType(request.getType());
    	    record.setDueDate(request.getDueDate());
    	    record.setStatus(request.getStatus());
    	    record.setRemarks(request.getRemarks());

    	    MoneyRecord updatedRecord = moneyRecordRepository.save(record);

    	    notificationService.createNotification(
    	            record.getUser().getUserId(),
    	            "Borrow/Lend Record Updated",
    	            "Record with " + record.getPersonName() + " has been updated."
    	    );

    	    MoneyRecordResponse response = new MoneyRecordResponse();

    	    response.setRecordId(updatedRecord.getRecordId());
    	    response.setPersonName(updatedRecord.getPersonName());
    	    response.setAmount(updatedRecord.getAmount());
    	    response.setType(updatedRecord.getType());
    	    response.setDueDate(updatedRecord.getDueDate());
    	    response.setStatus(updatedRecord.getStatus());
    	    response.setRemarks(updatedRecord.getRemarks());
    	    response.setMessage("Record Updated Successfully");

    	    return response;
    }

    @Override
    public void deleteRecord(Long recordId) {
    	MoneyRecord record = moneyRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Record Not Found"));

        notificationService.createNotification(
                record.getUser().getUserId(),
                "Borrow/Lend Record Deleted",
                "Record with " + record.getPersonName() + " has been deleted."
        );

        moneyRecordRepository.delete(record);

    }


    @Override
    public MoneyRecordResponse markAsCompleted(Long recordId) {

    	MoneyRecord record = moneyRecordRepository.findById(recordId)
                .orElseThrow(() -> new RuntimeException("Record Not Found"));

        record.setStatus("COMPLETED");

        MoneyRecord updatedRecord = moneyRecordRepository.save(record);

        notificationService.createNotification(
                record.getUser().getUserId(),
                "Payment Completed",
                "Transaction with " + record.getPersonName() + " has been completed."
        );

        MoneyRecordResponse response = new MoneyRecordResponse();

        response.setRecordId(updatedRecord.getRecordId());
        response.setPersonName(updatedRecord.getPersonName());
        response.setAmount(updatedRecord.getAmount());
        response.setType(updatedRecord.getType());
        response.setDueDate(updatedRecord.getDueDate());
        response.setStatus(updatedRecord.getStatus());
        response.setRemarks(updatedRecord.getRemarks());
        response.setMessage("Record Marked As Completed");

        return response;
    }
    
    @Override
	public MoneyRecordSummaryResponse getSummary(Long userId) {
		MoneyRecordSummaryResponse response = new MoneyRecordSummaryResponse();

	    response.setTotalBorrowed(
	            moneyRecordRepository.getTotalBorrowed(userId));

	    response.setTotalLent(
	            moneyRecordRepository.getTotalLent(userId));

	    response.setPendingAmount(
	            moneyRecordRepository.getPendingAmount(userId));

	    response.setCompletedAmount(
	            moneyRecordRepository.getCompletedAmount(userId));

	    return response;
	}
    
}
