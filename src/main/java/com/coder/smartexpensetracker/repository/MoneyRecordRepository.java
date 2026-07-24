package com.coder.smartexpensetracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.coder.smartexpensetracker.entity.MoneyRecord;
import com.coder.smartexpensetracker.entity.User;

public interface MoneyRecordRepository extends JpaRepository<MoneyRecord, Long> {

    List<MoneyRecord> findByUser(User user);

    List<MoneyRecord> findByUserAndType(User user, String type);

    List<MoneyRecord> findByUserAndStatus(User user, String status);
    
    

    @Query("""
    		SELECT COALESCE(SUM(m.amount),0)
    		FROM MoneyRecord m
    		WHERE m.user.userId = :userId
    		AND m.type = 'BORROW'
    		""")
    		Double getTotalBorrowed(@Param("userId") Long userId);

    		@Query("""
    		SELECT COALESCE(SUM(m.amount),0)
    		FROM MoneyRecord m
    		WHERE m.user.userId = :userId
    		AND m.type = 'LEND'
    		""")
    		Double getTotalLent(@Param("userId") Long userId);

    		@Query("""
    		SELECT COALESCE(SUM(m.amount),0)
    		FROM MoneyRecord m
    		WHERE m.user.userId = :userId
    		AND m.status = 'PENDING'
    		""")
    		Double getPendingAmount(@Param("userId") Long userId);

    		@Query("""
    		SELECT COALESCE(SUM(m.amount),0)
    		FROM MoneyRecord m
    		WHERE m.user.userId = :userId
    		AND m.status = 'COMPLETED'
    		""")
    		Double getCompletedAmount(@Param("userId") Long userId);
}