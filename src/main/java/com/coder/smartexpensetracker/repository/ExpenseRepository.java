package com.coder.smartexpensetracker.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.coder.smartexpensetracker.dto.CategoryReportResponse;
import com.coder.smartexpensetracker.entity.Expense;
import com.coder.smartexpensetracker.entity.User;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUser(User user);
    
    @Query("SELECT COALESCE(SUM(e.amount), 0) FROM Expense e WHERE e.user.userId = :userId")
    Double getTotalExpensesByUser(@Param("userId") Long userId);

    
    @Query("SELECT COUNT(e) FROM Expense e WHERE e.user.userId = :userId")
    Long getTotalTransactionsByUser(@Param("userId") Long userId);

    @Query("SELECT COALESCE(MAX(e.amount), 0) FROM Expense e WHERE e.user.userId = :userId")
    Double getHighestExpenseByUser(@Param("userId") Long userId);

    @Query("SELECT COALESCE(AVG(e.amount), 0) FROM Expense e WHERE e.user.userId = :userId")
    Double getAverageExpenseByUser(@Param("userId") Long userId);
    
    @Query("""
    	       SELECT NEW com.coder.smartexpensetracker.dto.CategoryReportResponse(
    	           e.category,
    	           SUM(e.amount)
    	       )
    	       FROM Expense e
    	       WHERE e.user.userId = :userId
    	       GROUP BY e.category
    	       ORDER BY SUM(e.amount) DESC
    	       """)
    List<CategoryReportResponse> getCategoryWiseExpenses(
    	        @Param("userId") Long userId);
    
    @Query("""
    	       SELECT COALESCE(SUM(e.amount), 0)
    	       FROM Expense e
    	       WHERE e.user.userId = :userId
    	       AND e.expenseDate BETWEEN :startDate AND :endDate
    	       """)
    	Double getMonthlyExpense(
    	        @Param("userId") Long userId,
    	        @Param("startDate") LocalDate startDate,
    	        @Param("endDate") LocalDate endDate);
    
    @Query("""
            SELECT e
            FROM Expense e
            WHERE e.user.userId = :userId

            AND (
                :keyword IS NULL
                OR LOWER(e.description)
                LIKE LOWER(CONCAT('%', :keyword, '%'))
            )

            AND (
                :category IS NULL
                OR e.category = :category
            )

            AND (
                :startDate IS NULL
                OR e.expenseDate >= :startDate
            )

            AND (
                :endDate IS NULL
                OR e.expenseDate <= :endDate
            )

            AND (
                :minAmount IS NULL
                OR e.amount >= :minAmount
            )

            AND (
                :maxAmount IS NULL
                OR e.amount <= :maxAmount
            )

            ORDER BY e.expenseDate DESC
            """)
    List<Expense> searchExpenses(
            @Param("userId") Long userId,
            @Param("keyword") String keyword,
            @Param("category") String category,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("minAmount") Double minAmount,
            @Param("maxAmount") Double maxAmount
    );
}
