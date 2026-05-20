//

package com.gym.gymwebsite.controller;

import com.gym.gymwebsite.entity.Notification;
import com.gym.gymwebsite.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "http://localhost:3000")
public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    // 1. Saare notifications laane ke liye
    @GetMapping("/all")
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    @PutMapping("/mark-all-read")
    public ResponseEntity<?> markAllRead() {
        List<Notification> unread = notificationRepository.findAll();
        for (Notification n : unread) {
            n.setRead(true); // Ya n.setIsRead(true); depend karta hai Lombok par
        }
        notificationRepository.saveAll(unread);
        return ResponseEntity.ok("Success");
    }
}