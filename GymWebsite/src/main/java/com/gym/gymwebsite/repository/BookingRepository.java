//package com.gym.gymwebsite.repository;
//
//import com.gym.gymwebsite.entity.Booking;
//import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.stereotype.Repository;
//
//@Repository
//public interface BookingRepository extends JpaRepository<Booking, Long> {
//}

package com.gym.gymwebsite.repository;

import com.gym.gymwebsite.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Spring Data JPA khud hi SQL bana dega:
    // SELECT * FROM bookings WHERE user_id = ?
    List<Booking> findByUserId(Long userId);
}