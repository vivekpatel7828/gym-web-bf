//package com.gym.gymwebsite.controller;
//
//import com.gym.gymwebsite.entity.MembershipPlan;
//import com.gym.gymwebsite.service.MembershipService;
//import com.gym.gymwebsite.service.MembershipService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/gymplans")
//public class MembershipController {
//
//    @Autowired
//    private MembershipService planService;
//
//    // Create a new Plan: POST http://localhost:8080/gymplans
//    @PostMapping
//    public ResponseEntity<MembershipPlan> addPlan(@RequestBody MembershipPlan plan) {
//        return new ResponseEntity<>(planService.createPlan(plan), HttpStatus.CREATED);
//    }
//    // User ko plan assign karne ke liye: POST http://localhost:8081/gymplans/subscribe/{userId}/{planId}
//    @PostMapping("/subscribe/{userId}/{planId}")
//    public ResponseEntity<?> subscribeToPlan(@PathVariable Long userId, @PathVariable Long planId) {
//        try {
//            // Hum service ko bolenge ki user ko ACTIVE karo aur plan assign karo
//            return ResponseEntity.ok(planService.assignPlanToUser(userId, planId));
//        } catch (Exception e) {
//            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Subscription fail: " + e.getMessage());
//        }
//    }
//
//
//
//    // Get all Plans: GET http://localhost:8080/gymplans
//    @GetMapping
//    public ResponseEntity<List<MembershipPlan>> getAllPlans() {
//        return ResponseEntity.ok(planService.getAllPlans());
//    }
//}

package com.gym.gymwebsite.controller;

import com.gym.gymwebsite.entity.MembershipPlan;
import com.gym.gymwebsite.entity.User; // <--- 1. IMPORT FIX: Apni Entity import karo
import com.gym.gymwebsite.service.MembershipService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/gymplans")
public class MembershipController {

    @Autowired
    private MembershipService planService;

    // Create a new Plan
    @PostMapping
    public ResponseEntity<MembershipPlan> addPlan(@RequestBody MembershipPlan plan) {
        return new ResponseEntity<>(planService.createPlan(plan), HttpStatus.CREATED);
    }

    /**
     * FIX: Maine dono subscribe methods ko ek kar diya hai.
     * Ab koi conflict nahi hoga aur 'ok' wala error chala jayega.
     */
    @PostMapping("/subscribe/{userId}/{planId}")
    public ResponseEntity<?> subscribeToPlan(@PathVariable Long userId, @PathVariable Long planId) {
        try {
            User updatedUser = planService.assignPlanToUser(userId, planId);
            return ResponseEntity.ok(updatedUser);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Subscription failed: " + e.getMessage());
        }
    }

    // Get all Plans
    @GetMapping
    public ResponseEntity<List<MembershipPlan>> getAllPlans() {
        return ResponseEntity.ok(planService.getAllPlans());
    }
}