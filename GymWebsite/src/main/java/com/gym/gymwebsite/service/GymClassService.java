////package com.gym.gymwebsite.service;
////
////import com.gym.gymwebsite.dto.GymClassDTO;
////import com.gym.gymwebsite.entity.GymClass;
////import com.gym.gymwebsite.entity.Trainer;
////import com.gym.gymwebsite.repository.GymClassRepository;
////import com.gym.gymwebsite.repository.TrainerRepository;
////import org.springframework.beans.factory.annotation.Autowired;
////import org.springframework.stereotype.Service;
////
////import java.util.List;
////
////@Service
////public class GymClassService {
////
////    @Autowired
////    private GymClassRepository gymClassRepository;
////
////    @Autowired
////    private TrainerRepository trainerRepository;
////
////    public GymClass createClass(GymClassDTO dto) {
////        Trainer trainer = trainerRepository.findById(dto.getTrainerId())
////                .orElseThrow(() -> new RuntimeException("Trainer not found!"));
////
////        GymClass gymClass = new GymClass();
////        gymClass.setClassName(dto.getClassName());
////        gymClass.setScheduleTime(dto.getScheduleTime());
////        gymClass.setCapacity(dto.getCapacity());
////        gymClass.setTrainer(trainer);
////
////        return gymClassRepository.save(gymClass);
////    }
////
////    public List<GymClass> getAllClasses() {
////        return gymClassRepository.findAll();
////    }
////}
//
//
//package com.gym.gymwebsite.service;
//
//import com.gym.gymwebsite.dto.GymClassDTO;
//import com.gym.gymwebsite.dto.GymClassResponseDTO;
//import com.gym.gymwebsite.entity.GymClass;
//import com.gym.gymwebsite.entity.Trainer;
//import com.gym.gymwebsite.repository.GymClassRepository;
//import com.gym.gymwebsite.repository.TrainerRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//import java.util.stream.Collectors;
//
//@Service
//public class GymClassService {
//
//    @Autowired
//    private GymClassRepository gymClassRepository;
//
//    @Autowired
//    private TrainerRepository trainerRepository;
//
//    public GymClass createClass(GymClassDTO dto) {
//        Trainer trainer = trainerRepository.findById(dto.getTrainerId())
//                .orElseThrow(() -> new RuntimeException("Trainer not found!"));
//
//        GymClass gymClass = new GymClass();
//        gymClass.setClassName(dto.getClassName());
//        gymClass.setScheduleTime(dto.getScheduleTime());
//        gymClass.setCapacity(dto.getCapacity());
//        gymClass.setTrainer(trainer);
//
//        return gymClassRepository.save(gymClass);
//    }
//
//    // UPDATE: Ab ye list of DTO return karega taaki Frontend ko trainerName mile
//    public List<GymClassResponseDTO> getAllClasses() {
//        List<GymClass> allGymClasses = gymClassRepository.findAll();
//
//        return allGymClasses.stream().map(cls -> {
//            GymClassResponseDTO response = new GymClassResponseDTO();
//            response.setId(cls.getId());
//            response.setClassName(cls.getClassName());
//            response.setScheduleTime(cls.getScheduleTime());
//            response.setCapacity(cls.getCapacity());
//
//            // Yahan se Trainer ka naam nikal kar set kar rahe hain
//            if (cls.getTrainer() != null) {
//                response.setTrainerName(cls.getTrainer().getName());
//            } else {
//                response.setTrainerName("General Coach");
//            }
//            return response;
//        }).collect(Collectors.toList());
//    }
//}


package com.gym.gymwebsite.service;

import com.gym.gymwebsite.dto.GymClassDTO;
import com.gym.gymwebsite.dto.GymClassResponseDTO;
import com.gym.gymwebsite.entity.GymClass;
import com.gym.gymwebsite.entity.Notification; // Naya Entity import
import com.gym.gymwebsite.entity.Trainer;
import com.gym.gymwebsite.repository.GymClassRepository;
import com.gym.gymwebsite.repository.NotificationRepository; // Naya Repository import
import com.gym.gymwebsite.repository.TrainerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GymClassService {

    @Autowired
    private GymClassRepository gymClassRepository;

    @Autowired
    private TrainerRepository trainerRepository;

    @Autowired
    private NotificationRepository notificationRepository; // 1. Notification Repo Inject kiya

    public GymClass createClass(GymClassDTO dto) {
        Trainer trainer = trainerRepository.findById(dto.getTrainerId())
                .orElseThrow(() -> new RuntimeException("Trainer not found!"));

        GymClass gymClass = new GymClass();
        gymClass.setClassName(dto.getClassName());
        gymClass.setScheduleTime(dto.getScheduleTime());
        gymClass.setCapacity(dto.getCapacity());
        gymClass.setTrainer(trainer);

        // Class save karo
        GymClass savedClass = gymClassRepository.save(gymClass);

        // 2. Notification Logic: Class save hote hi ek alert create karo
        try {
            Notification notification = new Notification();
            notification.setMessage("📢 New Session Alert: " + savedClass.getClassName() +
                    " at " + savedClass.getScheduleTime() +
                    " with " + trainer.getName());
            notification.setCreatedAt(LocalDateTime.now());
            notificationRepository.save(notification);
        } catch (Exception e) {
            // Agar notification fail bhi ho jaye, toh class create honi chahiye
            System.err.println("Notification error: " + e.getMessage());
        }

        return savedClass;
    }

    public List<GymClassResponseDTO> getAllClasses() {
        List<GymClass> allGymClasses = gymClassRepository.findAll();

        return allGymClasses.stream().map(cls -> {
            GymClassResponseDTO response = new GymClassResponseDTO();
            response.setId(cls.getId());
            response.setClassName(cls.getClassName());
            response.setScheduleTime(cls.getScheduleTime());
            response.setCapacity(cls.getCapacity());

            if (cls.getTrainer() != null) {
                response.setTrainerName(cls.getTrainer().getName());
            } else {
                response.setTrainerName("General Coach");
            }
            return response;
        }).collect(Collectors.toList());
    }

    public void deleteClass(Long id) {
        gymClassRepository.deleteById(id);
    }

    public GymClass updateClass(Long id, GymClassDTO dto) {
        GymClass gymClass = gymClassRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found with id: " + id));

        gymClass.setClassName(dto.getClassName());
        gymClass.setScheduleTime(dto.getScheduleTime());
        gymClass.setCapacity(dto.getCapacity());

        // Agar trainer bhi update karna hai:
        if (dto.getTrainerId() != null) {
            Trainer trainer = trainerRepository.findById(dto.getTrainerId()).orElse(null);
            gymClass.setTrainer(trainer);
        }

        return gymClassRepository.save(gymClass);
    }
}