package com.gym.gymwebsite.service;

import com.gym.gymwebsite.entity.Trainer;
import com.gym.gymwebsite.repository.TrainerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TrainerService {

    @Autowired
    private TrainerRepository trainerRepository;

    public Trainer addTrainer(Trainer trainer) {
        return trainerRepository.save(trainer);
    }

    public List<Trainer> getAllTrainers() {
        return trainerRepository.findAll();
    }
    public void deleteTrainer(Long id) {
        trainerRepository.deleteById(id);
    }

    public Trainer updateTrainer(Long id, Trainer trainerDetails) {
        Trainer trainer = trainerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Trainer not found with id: " + id));

        trainer.setName(trainerDetails.getName());
        // Corrected Field Names:
        trainer.setSpecialization(trainerDetails.getSpecialization());
        trainer.setContactNumber(trainerDetails.getContactNumber());
        trainer.setBio(trainerDetails.getBio());

        return trainerRepository.save(trainer);
    }
}