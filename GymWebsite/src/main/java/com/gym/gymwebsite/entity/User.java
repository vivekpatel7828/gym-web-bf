package com.gym.gymwebsite.entity;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Table(name = "users")
public class User {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
@Column(nullable = false)
    private String firstName;
    private String lastName;
@Column(nullable = false,unique = true)
    private String email;
@Column(nullable = false)
    private  String password;
    private String role;// member or admin or trainer

    // User.java mein ye fields add karo

    private String membershipStatus; // ACTIVE, EXPIRED, INACTIVE
    private LocalDate expiryDate;

    // Inside User.java
    @ManyToOne
    @JoinColumn(name = "plan_id")
    private MembershipPlan membershipPlan;
}
