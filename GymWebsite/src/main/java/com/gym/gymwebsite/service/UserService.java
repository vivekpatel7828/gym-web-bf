package com.gym.gymwebsite.service;

import com.gym.gymwebsite.dto.ChangePasswordRequest;
import com.gym.gymwebsite.dto.LoginRequest;
import com.gym.gymwebsite.dto.LoginResponse;
import com.gym.gymwebsite.dto.UserDTO;
import com.gym.gymwebsite.entity.MembershipPlan;
import com.gym.gymwebsite.entity.User;
import com.gym.gymwebsite.repository.UserRepository;
import com.gym.gymwebsite.repository.MembershipPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder; // Import add karein
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MembershipPlanRepository planRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder; // BCrypt inject kiya

    @Transactional
    public User registerUser(UserDTO userDTO) {
        // 1. Check if email exists
        if (userRepository.findByEmail(userDTO.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered!");
        }

        // 2. Fetch the chosen Membership Plan
        MembershipPlan plan = planRepository.findById(userDTO.getPlanId())
                .orElseThrow(() -> new RuntimeException("Selected Membership Plan not found!"));

        // 3. Mapping DTO to Entity
        User user = new User();
        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setEmail(userDTO.getEmail());
        user.setRole(userDTO.getRole());

        // UPDATE: Password ko encrypt karke save kar rahe hain
        user.setPassword(passwordEncoder.encode(userDTO.getPassword()));

        // 4. Set the relationship
        user.setMembershipPlan(plan);

        return userRepository.save(user);
    }
//    public LoginResponse loginUser(LoginRequest loginRequest) {
//        // 1. Email se user dhundo
//        User user = userRepository.findByEmail(loginRequest.getEmail())
//                .orElseThrow(() -> new RuntimeException("User not found!"));
//
//        // 2. Password match karo (Encrypted vs Plain)
//        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
//            throw new RuntimeException("Invalid Password!");
//        }
//
//        // 3. Agar sahi hai toh details bhejo
//        LoginResponse response = new LoginResponse();
//        response.setId(user.getId());
//        response.setFirstName(user.getFirstName());
//        response.setRole(user.getRole());
//        response.setEmail(user.getEmail());
//
//        return response;
//    }


    public LoginResponse loginUser(LoginRequest loginRequest) {
        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid Password!");
        }

        LoginResponse response = new LoginResponse();
        response.setId(user.getId());
        response.setFirstName(user.getFirstName());
        response.setRole(user.getRole());
        response.setEmail(user.getEmail());

        // YEH DO LINES ADD KARO TAAKI LOGIN KE WAQT STATUS BHI JAYE
        response.setMembershipStatus(user.getMembershipStatus());
        response.setMembershipPlan(user.getMembershipPlan());
        response.setExpiryDate(user.getExpiryDate());
        return response;
    }

    @Transactional
    public User buyPlan(Long userId, String planName) {
        // 1. User ko dhundo
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2. Database se wo Plan dhundo jiska naam "Silver/Gold/Platinum" hai
        MembershipPlan plan = planRepository.findByPlanName(planName)
                .orElseThrow(() -> new RuntimeException("Plan not found in database: " + planName));

        // 3. User par Plan set karo (Ab ye Object set karega, String nahi)
        user.setMembershipPlan(plan);
        user.setMembershipStatus("ACTIVE");

        // 4. Expiry set karo
        if (planName.equalsIgnoreCase("Silver")) user.setExpiryDate(LocalDate.now().plusMonths(1));
        else if (planName.equalsIgnoreCase("Gold")) user.setExpiryDate(LocalDate.now().plusMonths(6));
        else if (planName.equalsIgnoreCase("Platinum")) user.setExpiryDate(LocalDate.now().plusYears(1));

        return userRepository.save(user);
    }

    public long getActiveMemberCount() {
        return userRepository.countActiveMembers();
    }

    public Double getTotalRevenue() {
        Double revenue = userRepository.calculateTotalRevenue();
        return (revenue != null) ? revenue : 0.0; // Agar koi member na ho toh 0 bhejega
    }

    // UserService.java ke andar add karein

    @Transactional
    public void changePassword(ChangePasswordRequest request) {
        // 1. User ko dhundo
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User nahi mila!"));

        // 2. Check karo purana password sahi hai ya nahi
        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
            throw new RuntimeException("Purana password galat hai!");
        }

        // 3. Naya password encrypt karo aur save karo
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }
}