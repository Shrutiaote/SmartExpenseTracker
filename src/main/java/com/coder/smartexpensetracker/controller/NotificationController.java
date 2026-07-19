package com.coder.smartexpensetracker.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.coder.smartexpensetracker.dto.NotificationCountResponse;
import com.coder.smartexpensetracker.dto.NotificationResponse;
import com.coder.smartexpensetracker.service.NotificationService;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174"
})
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    // Get all notifications of a user
    @GetMapping("/{userId}")
    public ResponseEntity<List<NotificationResponse>> getNotifications(
            @PathVariable Long userId) {

        List<NotificationResponse> response =
                notificationService.getNotifications(userId);

        return ResponseEntity.ok(response);
    }

    // Get unread notification count
    @GetMapping("/unread/{userId}")
    public ResponseEntity<NotificationCountResponse> getUnreadCount(
            @PathVariable Long userId) {

        NotificationCountResponse response =
                notificationService.getUnreadCount(userId);

        return ResponseEntity.ok(response);
    }

    // Mark notification as read
    @PutMapping("/read/{notificationId}")
    public ResponseEntity<String> markAsRead(
            @PathVariable Long notificationId) {

        notificationService.markAsRead(notificationId);

        return ResponseEntity.ok("Notification marked as read");
    }

}