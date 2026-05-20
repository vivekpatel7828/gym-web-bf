package com.gym.gymwebsite.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "membership_plans")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
public class MembershipPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String planName; // e.g., "Gold Plan"

    @Column(nullable = false)
    private Double price;

    private Integer durationInMonths;

    private String description;
}