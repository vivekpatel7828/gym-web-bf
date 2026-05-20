package com.gym.gymwebsite.repository;
import com.gym.gymwebsite.entity.Notification; // Notification Entity import karo
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByIsRead(boolean isRead);
}