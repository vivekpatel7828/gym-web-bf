//package com.gym.gymwebsite.service;
//
//import com.gym.gymwebsite.entity.MembershipPlan;
//import com.gym.gymwebsite.repository.MembershipPlanRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.security.core.userdetails.User;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//
//@Service
//public class MembershipService {
//
//    @Autowired
//    private MembershipPlanRepository planRepository;
//
//    // Save a new plan
//    public MembershipPlan createPlan(MembershipPlan plan) {
//        return planRepository.save(plan);
//    }
//
//    // Get all available plans
//    public List<MembershipPlan> getAllPlans() {
//        return planRepository.findAll();
//    }
//
//    // Get a single plan by ID
//    public MembershipPlan getPlanById(Long id) {
//        return planRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Plan not found with id: " + id));
//    }
//}

package com.gym.gymwebsite.service;

import com.gym.gymwebsite.entity.MembershipPlan;
import com.gym.gymwebsite.entity.User; // <--- IMPORTANT: Apni User Entity import ho rahi hai
import com.gym.gymwebsite.repository.MembershipPlanRepository;
import com.gym.gymwebsite.repository.UserRepository; // <--- UserRepository zaroori hai
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class MembershipService {

    @Autowired
    private MembershipPlanRepository planRepository;

    @Autowired
    private UserRepository userRepository; // User ko find aur save karne ke liye

    // 1. Naya Plan Save Karo
    public MembershipPlan createPlan(MembershipPlan plan) {
        return planRepository.save(plan);
    }

    // 2. Saare Plans Get Karo
    public List<MembershipPlan> getAllPlans() {
        return planRepository.findAll();
    }

    // 3. ID se Plan Find Karo
    public MembershipPlan getPlanById(Long id) {
        return planRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan not found with id: " + id));
    }

    /**
     * MAIN METHOD: User ko membership assign karne ke liye
     * Isse status permanent DATABASE mein 'ACTIVE' ho jayega
     */
    public User assignPlanToUser(Long userId, Long planId) {
        // Database se User ko fetch karo
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        // Database se Plan ko fetch karo
        MembershipPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found with id: " + planId));

        // --- DATA UPDATE ---
        user.setMembershipPlan(plan);          // Plan link karo
        user.setMembershipStatus("ACTIVE");     // Status update karo
        user.setExpiryDate(LocalDate.now().plusMonths(1)); // 1 Mahine ki validity (Optional)

        // --- DATABASE SAVE ---
        // Save karne se hi status permanent database mein store hoga
        return userRepository.save(user);
    }
}