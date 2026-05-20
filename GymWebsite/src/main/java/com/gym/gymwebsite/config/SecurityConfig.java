package com.gym.gymwebsite.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod; // Zaroori hai OPTIONS ke liye
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.Customizer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

import static org.springframework.security.config.Customizer.withDefaults;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .cors(withDefaults()) // Frontend (CORS) connection allow karo
                .csrf(csrf -> csrf.disable()) // API testing aur browser delete ke liye disable
                .authorizeHttpRequests(auth -> auth
                        // 1. Pre-flight requests (OPTIONS) ko bina login ke allow karo
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // 2. PUBLIC ENDPOINTS: Sab dekh sakte hain
                        .requestMatchers("/users/register", "/users/login").permitAll()
                        .requestMatchers("/classes/all", "/trainers/all", "/gymplans").permitAll()

                        // 3. ADMIN ONLY: Sirf Admin hi Trainer/Class bana sakta hai
                        .requestMatchers("/trainers/add").hasRole("ADMIN")
                        .requestMatchers("/classes/create").hasRole("ADMIN")
                        .requestMatchers("/gymplans/**").hasRole("ADMIN")

                        // 4. BOOKINGS: Member aur Admin dono Cancel/Book kar sakte hain
                        .requestMatchers("/bookings/**").hasAnyRole("MEMBER", "ADMIN")

                        // 5. Baaki sab ke liye Authentication zaroori hai
                        .anyRequest().authenticated()
                )
                .httpBasic(withDefaults()); // Basic Auth (Username/Password) use kar rahe hain

        return http.build();
    }
}