package com.gym.gymwebsite.dto;

import lombok.Data;

@Data
public class GymClassResponseDTO {
    private Long id;
    private String className;
    private String scheduleTime;
    private Integer capacity;
    private String trainerName; // Direct naam jayega
}