//package com.gym.gymwebsite.controller;
//
//import com.gym.gymwebsite.dto.GymClassDTO;
//import com.gym.gymwebsite.dto.GymClassResponseDTO;
//import com.gym.gymwebsite.entity.GymClass;
//import com.gym.gymwebsite.repository.GymClassRepository;
//import com.gym.gymwebsite.service.GymClassService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/classes")
//public class GymClassController {
//
//    @Autowired
//    private GymClassService gymClassService;
//
//    @Autowired
//    private GymClassRepository gymClassRepository;
//
//
//    @PostMapping("/create")
//    public ResponseEntity<GymClass> createClass(@RequestBody GymClassDTO dto) {
//        return ResponseEntity.ok(gymClassService.createClass(dto));
//    }
//
//
//    // GymClassController.java
//    @GetMapping("/all")
//    public ResponseEntity<List<GymClass>> getAllClasses() {
//        return ResponseEntity.ok(gymClassRepository.findAll());
//
//    }
//    @DeleteMapping("/delete/{id}")
//    public ResponseEntity<String> deleteClass(@PathVariable Long id) {
//        gymClassService.deleteClass(id);
//        return ResponseEntity.ok("Class deleted successfully");
//    }
//
//    @PutMapping("/update/{id}")
//    public ResponseEntity<GymClass> updateClass(@PathVariable Long id, @RequestBody GymClassDTO dto) {
//        return ResponseEntity.ok(gymClassService.updateClass(id, dto));
//    }
//}


package com.gym.gymwebsite.controller;

import com.gym.gymwebsite.dto.GymClassDTO;
import com.gym.gymwebsite.entity.GymClass;
import com.gym.gymwebsite.entity.Notification; // Naya Import
import com.gym.gymwebsite.repository.GymClassRepository;
import com.gym.gymwebsite.repository.NotificationRepository; // Naya Import
import com.gym.gymwebsite.service.GymClassService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/classes")
public class GymClassController {

    @Autowired
    private GymClassService gymClassService;

    @Autowired
    private GymClassRepository gymClassRepository;

    @Autowired
    private NotificationRepository notificationRepository; // 1. Notification Repo yahan inject ki


//    @PostMapping("/create")
//    public ResponseEntity<GymClass> createClass(@RequestBody GymClassDTO dto) {
//        // 2. Pehle class ko save karo
//        GymClass savedClass = gymClassService.createClass(dto);
//
//        // 3. Notification Object banao aur save karo
//        try {
//            Notification notif = new Notification();
//            notif.setMessage("📢 New Class Added: " + savedClass.getClassName() + " at " + savedClass.getScheduleTime());
//            notif.setRead(false); // Naya notif hamesha unread rahega
//            notif.setCreatedAt(LocalDateTime.now());
//
//            notificationRepository.save(notif); // Ye line database mein notification bhej degi
//        } catch (Exception e) {
//            // Agar notification fail bhi ho jaye toh class creation crash nahi honi chahiye
//            System.out.println("Notification Error: " + e.getMessage());
//        }
//
//        return ResponseEntity.ok(savedClass);
//    }

    @PostMapping("/create")
    public ResponseEntity<GymClass> createClass(@RequestBody GymClassDTO dto) {
        // 1. Class save karo
        GymClass savedClass = gymClassService.createClass(dto);

        // 2. Sath hi sath Notification save karo
        Notification notif = new Notification();
        notif.setMessage("📢 New Class: " + savedClass.getClassName() + " added!");
        notif.setRead(false); // Naya hamesha unread
        notif.setCreatedAt(LocalDateTime.now());

        notificationRepository.save(notif); // Ye line missing thi

        return ResponseEntity.ok(savedClass);
    }


    @GetMapping("/all")
    public ResponseEntity<List<GymClass>> getAllClasses() {
        return ResponseEntity.ok(gymClassRepository.findAll());
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteClass(@PathVariable Long id) {
        gymClassService.deleteClass(id);
        return ResponseEntity.ok("Class deleted successfully");
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<GymClass> updateClass(@PathVariable Long id, @RequestBody GymClassDTO dto) {
        return ResponseEntity.ok(gymClassService.updateClass(id, dto));
    }
}