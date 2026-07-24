package com.coder.smartexpensetracker.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.coder.smartexpensetracker.entity.Budget;
import com.coder.smartexpensetracker.entity.User;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    Optional<Budget> findByUserAndMonthAndYear(
            User user,
            Integer month,
            Integer year);

}