package com.gym.gymwebsite.repository;

import com.gym.gymwebsite.entity.GymClass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GymClassRepository extends JpaRepository<GymClass, Long> {
    // Agar future mein kisi specific trainer ki classes chahiye ho:
    // List<GymClass> findByTrainerId(Long trainerId);
}