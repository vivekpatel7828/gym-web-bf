package com.gym.gymwebsite.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "trainers")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
public class Trainer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String specialization; // e.g., Yoga, CrossFit, Zumba

    private String contactNumber;

    private String bio; // A short description of the trainer
}