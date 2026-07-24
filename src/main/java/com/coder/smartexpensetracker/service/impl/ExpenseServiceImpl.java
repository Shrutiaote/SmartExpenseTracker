package com.coder.smartexpensetracker.service.impl;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.AddExpenseRequest;
import com.coder.smartexpensetracker.dto.AddExpenseResponse;
import com.coder.smartexpensetracker.dto.ExpenseListResponse;
import com.coder.smartexpensetracker.dto.ExpenseResponse;
import com.coder.smartexpensetracker.dto.UpdateExpenseRequest;
import com.coder.smartexpensetracker.entity.Expense;
import com.coder.smartexpensetracker.entity.User;
import com.coder.smartexpensetracker.repository.ExpenseRepository;
import com.coder.smartexpensetracker.repository.UserRepository;
import com.coder.smartexpensetracker.service.ExpenseService;
import com.coder.smartexpensetracker.service.NotificationService;

@Service
public class ExpenseServiceImpl implements ExpenseService {

	// Fields (Repositories)
    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    // Constructor
    public ExpenseServiceImpl(ExpenseRepository expenseRepository,
                              UserRepository userRepository, NotificationService notificationService) {
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
		this.notificationService = notificationService;
    }

	@Override
	public AddExpenseResponse addExpense(AddExpenseRequest request) {
		User user = userRepository.findById(request.getUserId())
		        .orElseThrow(() -> new RuntimeException("User not found"));
		
		 // Create Expense object
        Expense expense = new Expense();
        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setDescription(request.getDescription());
        expense.setExpenseDate(request.getExpenseDate());
        expense.setUser(user);

        // Save expense
        Expense savedExpense = expenseRepository.save(expense);
        notificationService.createNotification(
                user.getUserId(),
                "Expense Added",
                "₹" + savedExpense.getAmount()
                        + " added under "
                        + savedExpense.getCategory()
                        + " category."
        );
        

        // Prepare response
        AddExpenseResponse response = new AddExpenseResponse();
        response.setExpenseId(savedExpense.getExpenseId());
        response.setAmount(savedExpense.getAmount());
        response.setCategory(savedExpense.getCategory());
        response.setDescription(savedExpense.getDescription());
        response.setExpenseDate(savedExpense.getExpenseDate());
        response.setMessage("Expense Added Successfully");

        return response;
   
	}

	@Override
	public List<ExpenseListResponse> getExpensesByUser(Long userId) {
		User user = userRepository.findById(userId)
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    List<Expense> expenses = expenseRepository.findByUser(user);

	    List<ExpenseListResponse> responseList = new ArrayList<>();

	    for (Expense expense : expenses) {

	        ExpenseListResponse response = new ExpenseListResponse();

	        response.setExpenseId(expense.getExpenseId());
	        response.setAmount(expense.getAmount());
	        response.setCategory(expense.getCategory());
	        response.setDescription(expense.getDescription());
	        response.setExpenseDate(expense.getExpenseDate());

	        responseList.add(response);
	    }

	    return responseList;
	}
	
	@Override
	public ExpenseResponse updateExpense(Long expenseId, UpdateExpenseRequest request) {

	    // Find the existing expense
	    Expense expense = expenseRepository.findById(expenseId)
	            .orElseThrow(() -> new RuntimeException("Expense not found"));

	    // Update the fields
	    expense.setAmount(request.getAmount());
	    expense.setCategory(request.getCategory());
	    expense.setDescription(request.getDescription());
	    expense.setExpenseDate(request.getExpenseDate());

	    // Save the updated expense
	    Expense updatedExpense = expenseRepository.save(expense);
	    notificationService.createNotification(
	            expense.getUser().getUserId(),
	            "Expense Updated",
	            "Expense updated successfully."
	    );

	    // Prepare response
	    ExpenseResponse response = new ExpenseResponse();
	    response.setExpenseId(updatedExpense.getExpenseId());
	    response.setAmount(updatedExpense.getAmount());
	    response.setCategory(updatedExpense.getCategory());
	    response.setDescription(updatedExpense.getDescription());
	    response.setExpenseDate(updatedExpense.getExpenseDate());
	    response.setMessage("Expense Updated Successfully");

	    return response;
	}
	
	public void deleteExpense(Long expenseId) {

	    // Find the expense
	    Expense expense = expenseRepository.findById(expenseId)
	            .orElseThrow(() -> new RuntimeException("Expense not found"));

	    notificationService.createNotification(
	            expense.getUser().getUserId(),
	            "Expense Deleted",
	            "Expense removed successfully."
	    );
	    // Delete the expense
	    expenseRepository.delete(expense);
	}

	@Override
	public ExpenseResponse getExpenseById(Long expenseId) {
		Expense expense = expenseRepository.findById(expenseId)
	            .orElseThrow(() -> new RuntimeException("Expense Not Found"));

	    ExpenseResponse response = new ExpenseResponse();

	    response.setExpenseId(expense.getExpenseId());
	    response.setAmount(expense.getAmount());
	    response.setCategory(expense.getCategory());
	    response.setDescription(expense.getDescription());
	    response.setExpenseDate(expense.getExpenseDate());

	    return response;
	}
	
	@Override
	public List<ExpenseResponse> searchExpenses(
	        Long userId,
	        String keyword,
	        String category,
	        LocalDate startDate,
	        LocalDate endDate,
	        Double minAmount,
	        Double maxAmount) {

	    List<Expense> expenses =
	            expenseRepository.searchExpenses(
	                    userId,
	                    keyword,
	                    category,
	                    startDate,
	                    endDate,
	                    minAmount,
	                    maxAmount);

	    List<ExpenseResponse> responseList = new ArrayList<>();

	    for (Expense expense : expenses) {

	        ExpenseResponse response = new ExpenseResponse();

	        response.setExpenseId(expense.getExpenseId());
	        response.setAmount(expense.getAmount());
	        response.setCategory(expense.getCategory());
	        response.setDescription(expense.getDescription());
	        response.setExpenseDate(expense.getExpenseDate());

	        responseList.add(response);
	    }

	    return responseList;
	}

	
	
	
	
	
}