package com.gym.gymwebsite.service;

import com.gym.gymwebsite.entity.Notification;
import com.gym.gymwebsite.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    public void markAsReadForUser() {
        // Saare notifications ko read mark karne ke liye
        List<Notification> unread = notificationRepository.findByIsRead(false);
        unread.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(unread);
    }
}