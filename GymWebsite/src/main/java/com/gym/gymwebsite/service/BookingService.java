package com.gym.gymwebsite.service;

import com.gym.gymwebsite.dto.BookingResponseDTO;
import com.gym.gymwebsite.entity.Booking;
import com.gym.gymwebsite.entity.GymClass;
import com.gym.gymwebsite.entity.User;
import com.gym.gymwebsite.repository.BookingRepository;
import com.gym.gymwebsite.repository.GymClassRepository;
import com.gym.gymwebsite.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private GymClassRepository gymClassRepository;

    public List<BookingResponseDTO> getAllBookings() {
        return bookingRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public List<BookingResponseDTO> getBookingsByUser(Long userId) {
        if (!userRepository.existsById(userId)) throw new RuntimeException("User not found!");
        return bookingRepository.findByUserId(userId).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Transactional
    public BookingResponseDTO bookClass(Long userId, Long classId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        GymClass gymClass = gymClassRepository.findById(classId).orElseThrow(() -> new RuntimeException("Class not found"));

        // 1. Double Booking Check
        boolean alreadyBooked = bookingRepository.findAll().stream()
                .anyMatch(b -> b.getUser().getId().equals(userId) && b.getGymClass().getId().equals(classId));

        if (alreadyBooked) {
            throw new RuntimeException("Bhai, ye class tumne pehle hi book kar rakhi hai!");
        }

        // 2. Capacity Check
        if (gymClass.getCapacity() <= 0) {
            throw new RuntimeException("Housefull! Seats khatam ho gayi hain.");
        }

        // 3. Update & Save
        gymClass.setCapacity(gymClass.getCapacity() - 1);
        gymClassRepository.save(gymClass);

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setGymClass(gymClass);
        booking.setBookingTime(LocalDateTime.now());
        booking.setStatus("CONFIRMED");

        return mapToDTO(bookingRepository.save(booking));
    }

    @Transactional
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found!"));
        GymClass gymClass = booking.getGymClass();
        gymClass.setCapacity(gymClass.getCapacity() + 1);
        gymClassRepository.save(gymClass);
        bookingRepository.delete(booking);
    }

    private BookingResponseDTO mapToDTO(Booking booking) {
        BookingResponseDTO dto = new BookingResponseDTO();
        dto.setBookingId(booking.getId());
        dto.setUserName(booking.getUser().getFirstName() + " " + booking.getUser().getLastName());
        dto.setClassName(booking.getGymClass().getClassName());
        dto.setTrainerName(booking.getGymClass().getTrainer() != null ? booking.getGymClass().getTrainer().getName() : "N/A");
        dto.setScheduleTime(booking.getGymClass().getScheduleTime());
        dto.setStatus(booking.getStatus());
        dto.setBookingTime(booking.getBookingTime());
        return dto;
    }
}