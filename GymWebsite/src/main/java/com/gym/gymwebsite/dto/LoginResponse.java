//package com.gym.gymwebsite.dto;
//import lombok.Data;
//
//@Data
//public class LoginResponse {
//    private Long id;
//    private String firstName;
//    private String role;
//    private String email;
//}

package com.gym.gymwebsite.dto;

import com.gym.gymwebsite.entity.MembershipPlan; // Import zaroori hai
import lombok.Data;

@Data
public class LoginResponse {
    private Long id;
    private String firstName;
    private String role;
    private String email;

    // YEH DO LINES ADD KARO TAAKI RED ERROR HAT JAYE 🚀
    private String membershipStatus;
    private MembershipPlan membershipPlan;

    // LoginResponse.java mein ye line add karo
    private java.time.LocalDate expiryDate;
}