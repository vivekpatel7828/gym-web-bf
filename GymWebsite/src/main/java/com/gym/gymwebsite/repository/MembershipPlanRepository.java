package com.gym.gymwebsite.repository;

import com.gym.gymwebsite.entity.MembershipPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface MembershipPlanRepository extends JpaRepository<MembershipPlan, Long> {

    // YE LINE ADD KARO: Spring apne aap query bana lega
    Optional<MembershipPlan> findByPlanName(String planName);
}