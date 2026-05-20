package com.gym.gymwebsite.dto;

import lombok.Data;

@Data
public class GymClassDTO {
    private String className;
    private String scheduleTime;
    private Integer capacity;
    private Long trainerId;
}