package com.coder.smartexpensetracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.coder.smartexpensetracker.entity.User;
import com.coder.smartexpensetracker.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long>{

	List<Notification> findByUserOrderByCreatedAtDesc(User user);

    Long countByUserAndReadFalse(User user);
}
