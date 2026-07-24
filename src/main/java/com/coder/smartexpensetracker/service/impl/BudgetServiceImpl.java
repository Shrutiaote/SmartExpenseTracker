package com.coder.smartexpensetracker.service.impl;

import java.time.LocalDate;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.BudgetResponse;
import com.coder.smartexpensetracker.dto.BudgetSummaryResponse;
import com.coder.smartexpensetracker.dto.SetBudgetRequest;
import com.coder.smartexpensetracker.entity.Budget;
import com.coder.smartexpensetracker.entity.User;
import com.coder.smartexpensetracker.repository.BudgetRepository;
import com.coder.smartexpensetracker.repository.UserRepository;
import com.coder.smartexpensetracker.service.BudgetService;
import com.coder.smartexpensetracker.service.NotificationService;
import com.coder.smartexpensetracker.repository.ExpenseRepository;


@Service
public class BudgetServiceImpl implements BudgetService {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final ExpenseRepository expenseRepository;

    public BudgetServiceImpl(
            BudgetRepository budgetRepository,
            UserRepository userRepository,
            NotificationService notificationService,
            ExpenseRepository expenseRepository) {

        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
		this.expenseRepository = expenseRepository;
    }

    @Override
    public BudgetResponse setBudget(SetBudgetRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        Optional<Budget> existingBudget =
                budgetRepository.findByUserAndMonthAndYear(
                        user,
                        request.getMonth(),
                        request.getYear());

        Budget budget;

        if (existingBudget.isPresent()) {

            budget = existingBudget.get();

            budget.setBudgetAmount(request.getBudgetAmount());

        } else {

            budget = new Budget();

            budget.setUser(user);
            budget.setMonth(request.getMonth());
            budget.setYear(request.getYear());
            budget.setBudgetAmount(request.getBudgetAmount());

        }

        Budget savedBudget = budgetRepository.save(budget);

        notificationService.createNotification(
                user.getUserId(),
                "Budget Updated",
                "Monthly budget has been set to ₹"
                        + savedBudget.getBudgetAmount()
        );

        BudgetResponse response = new BudgetResponse();

        response.setBudgetId(savedBudget.getBudgetId());
        response.setMonth(savedBudget.getMonth());
        response.setYear(savedBudget.getYear());
        response.setBudgetAmount(savedBudget.getBudgetAmount());
        response.setMessage("Budget Saved Successfully");

        return response;
    }

    @Override
    public BudgetResponse getBudget(Long userId,
                                    Integer month,
                                    Integer year) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        Budget budget = budgetRepository
                .findByUserAndMonthAndYear(user, month, year)
                .orElseThrow(() ->
                        new RuntimeException("Budget Not Found"));

        BudgetResponse response = new BudgetResponse();

        response.setBudgetId(budget.getBudgetId());
        response.setMonth(budget.getMonth());
        response.setYear(budget.getYear());
        response.setBudgetAmount(budget.getBudgetAmount());

        return response;
    }

	@Override
	public BudgetSummaryResponse getBudgetSummary(Long userId, Integer month, Integer year) {
		 User user = userRepository.findById(userId)
		            .orElseThrow(() ->
		                    new RuntimeException("User Not Found"));

		    Budget budget = budgetRepository
		            .findByUserAndMonthAndYear(user, month, year)
		            .orElseThrow(() ->
		                    new RuntimeException("Budget Not Found"));

		    LocalDate startDate = LocalDate.of(year, month, 1);

		    LocalDate endDate =
		            startDate.withDayOfMonth(startDate.lengthOfMonth());

		    Double spent = expenseRepository.getMonthlyExpense(
		            userId,
		            startDate,
		            endDate);

		    Double remaining =
		            budget.getBudgetAmount() - spent;

		    Double progress =
		            (spent / budget.getBudgetAmount()) * 100;

		    BudgetSummaryResponse response =
		            new BudgetSummaryResponse();

		    response.setBudgetAmount(
		            budget.getBudgetAmount());

		    response.setSpentAmount(spent);

		    response.setRemainingAmount(remaining);

		    response.setProgressPercentage(progress);

		    response.setExceeded(spent > budget.getBudgetAmount());
		    
		    if (spent > budget.getBudgetAmount()) {

		        notificationService.createNotification(
		                userId,
		                "Budget Alert",
		                "You have exceeded your monthly budget by ₹"
		                        + (spent - budget.getBudgetAmount())
		        );

		    }

		    return response;
	}

}