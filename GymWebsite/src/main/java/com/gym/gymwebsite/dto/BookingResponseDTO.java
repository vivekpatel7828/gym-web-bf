package com.gym.gymwebsite.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class BookingResponseDTO {
    private Long bookingId;
    private String userName;      // Sirf naam, password nahi!
    private String className;     // Gym class ka naam
    private String trainerName;   // Trainer ka naam
    private String scheduleTime;  // Kab hai class
    private String status;
    private LocalDateTime bookingTime;
}