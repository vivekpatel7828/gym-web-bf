package com.gym.gymwebsite.controller;


import com.gym.gymwebsite.dto.ChangePasswordRequest;
import com.gym.gymwebsite.dto.LoginRequest;
import com.gym.gymwebsite.dto.LoginResponse;
import com.gym.gymwebsite.dto.UserDTO;
import com.gym.gymwebsite.entity.User;
import com.gym.gymwebsite.repository.UserRepository;
import com.gym.gymwebsite.service.BookingService;
import com.gym.gymwebsite.service.GymClassService;
import com.gym.gymwebsite.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/users")
public class UserController {
    @Autowired
    private UserService userService;
    @Autowired
    private GymClassService gymClassService;

    @Autowired
    private BookingService bookingService;
    @Autowired
    private UserRepository userRepository;
    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody UserDTO userDTO){
        User savedUser=userService.registerUser(userDTO);
        return new ResponseEntity<>(savedUser, HttpStatus.CREATED);

    }
    // Endpoint: POST http://localhost:8081/users/login
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        return ResponseEntity.ok(userService.loginUser(loginRequest));
    }

    @PutMapping("/{userId}/buy-plan")
    public ResponseEntity<User> buyPlan(@PathVariable Long userId, @RequestParam String planName) {
        // Saara logic service ke andar move ho gaya hai
        User updatedUser = userService.buyPlan(userId, planName);
        return ResponseEntity.ok(updatedUser);
    }


    @GetMapping("/admin/stats")
    public ResponseEntity<java.util.Map<String, Object>> getAdminStats() {
        java.util.Map<String, Object> stats = new java.util.HashMap<>();

        stats.put("activeMembers", userService.getActiveMemberCount());
        stats.put("totalRevenue", userService.getTotalRevenue());
        stats.put("totalClasses", gymClassService.getAllClasses().size());
        stats.put("totalBookings", bookingService.getAllBookings().size());

        return ResponseEntity.ok(stats);
    }

    // UserController.java
    @GetMapping("/admin/all-users")
    public ResponseEntity<List<User>> getAllUsers() {
        // Agar userService mein list ka method nahi hai toh repository se direct bula lo
        return ResponseEntity.ok(userRepository.findAll());
    }


    // 1. Delete User
    @DeleteMapping("/admin/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok("User removed");
    }

    // 2. Update Status (Toggle Active/Inactive)
    @PutMapping("/admin/update-status/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        User user = userRepository.findById(id).orElseThrow();
        user.setMembershipStatus(statusUpdate.get("status"));
        userRepository.save(user);
        return ResponseEntity.ok("Status updated");
    }

    // UserController.java mein add karein

    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordRequest request) {
        try {
            userService.changePassword(request);
            return ResponseEntity.ok(Map.of("message", "Password successfully badal gaya hai! ✅"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", e.getMessage()));
        }
    }
}
