package com.gym.gymwebsite.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "gym_classes")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
public class GymClass {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String className; // e.g., "Morning Yoga"

    private String scheduleTime; // e.g., "Monday 07:00 AM"

    private Integer capacity; // Total seats available (e.g., 20)

    @ManyToOne
    @JoinColumn(name = "trainer_id")
    private Trainer trainer; // The trainer leading this class
}