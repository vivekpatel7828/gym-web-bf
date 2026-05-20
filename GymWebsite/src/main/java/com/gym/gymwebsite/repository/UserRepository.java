package com.gym.gymwebsite.repository;

import com.gym.gymwebsite.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    // 1. Kitne users ACTIVE hain
    @Query("SELECT COUNT(u) FROM User u WHERE u.membershipStatus = 'ACTIVE'")
    long countActiveMembers();

    // UserRepository.java
    @Query("SELECT COALESCE(SUM(p.price), 0.0) FROM User u JOIN u.membershipPlan p WHERE u.membershipStatus = 'ACTIVE'")
    Double calculateTotalRevenue();
}
