package com.coder.smartexpensetracker.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.coder.smartexpensetracker.dto.NotificationCountResponse;
import com.coder.smartexpensetracker.dto.NotificationResponse;
import com.coder.smartexpensetracker.entity.Notification;
import com.coder.smartexpensetracker.entity.User;
import com.coder.smartexpensetracker.repository.NotificationRepository;
import com.coder.smartexpensetracker.repository.UserRepository;
import com.coder.smartexpensetracker.service.NotificationService;

@Service
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationServiceImpl(NotificationRepository notificationRepository,
                                   UserRepository userRepository) {

        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    @Override
    public List<NotificationResponse> getNotifications(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        List<Notification> notifications =
                notificationRepository.findByUserOrderByCreatedAtDesc(user);

        List<NotificationResponse> responseList = new ArrayList<>();

        for (Notification notification : notifications) {

            NotificationResponse response = new NotificationResponse();

            response.setNotificationId(notification.getNotificationId());
            response.setTitle(notification.getTitle());
            response.setMessage(notification.getMessage());
            response.setRead(notification.isRead());
            response.setCreatedAt(notification.getCreatedAt());

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public NotificationCountResponse getUnreadCount(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        Long count = notificationRepository.countByUserAndReadFalse(user);

        return new NotificationCountResponse(count);
    }

    @Override
    public void markAsRead(Long notificationId) {

        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification Not Found"));

        notification.setRead(true);

        notificationRepository.save(notification);
    }

	@Override
	public void createNotification(Long userId, String title, String message) {
		User user = userRepository.findById(userId)
	            .orElseThrow(() -> new RuntimeException("User Not Found"));

	    Notification notification = new Notification();

	    notification.setUser(user);
	    notification.setTitle(title);
	    notification.setMessage(message);
	    notification.setRead(false);

	    notificationRepository.save(notification);
		
	}

}
