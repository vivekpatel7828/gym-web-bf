package com.gym.gymwebsite.controller;

import com.gym.gymwebsite.dto.BookingResponseDTO;
import com.gym.gymwebsite.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings") // Note: Port 8081 par check karna
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // UPDATE: ResponseEntity<Booking> ko <BookingResponseDTO> kar diya hai
    @PostMapping("/{userId}/{classId}")
    public ResponseEntity<BookingResponseDTO> bookClass(@PathVariable Long userId, @PathVariable Long classId) {
        // Service ab DTO return kar raha hai, toh controller bhi wahi karega
        return ResponseEntity.ok(bookingService.bookClass(userId, classId));
    }

    // UPDATE: Service mein method ka naam 'getBookingsByUser' hai
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<BookingResponseDTO>> getUserBookings(@PathVariable Long userId) {
        return ResponseEntity.ok(bookingService.getBookingsByUser(userId));
    }

    @DeleteMapping("/cancel/{bookingId}")
    public ResponseEntity<String> cancelBooking(@PathVariable Long bookingId) {
        bookingService.cancelBooking(bookingId);
        return ResponseEntity.ok("Booking cancelled successfully and slot freed!");
    }

    // Admin ke liye saari bookings dekhne ka rasta
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')") // Sirf Admin dekh paye
    public ResponseEntity<List<BookingResponseDTO>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }
}