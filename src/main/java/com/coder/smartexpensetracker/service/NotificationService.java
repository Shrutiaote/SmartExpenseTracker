package com.coder.smartexpensetracker.service;

import java.util.List;

import com.coder.smartexpensetracker.dto.NotificationCountResponse;
import com.coder.smartexpensetracker.dto.NotificationResponse;

public interface NotificationService {

    List<NotificationResponse> getNotifications(Long userId);

    NotificationCountResponse getUnreadCount(Long userId);

    void markAsRead(Long notificationId);
    
    void createNotification(Long userId, String title, String message);

}