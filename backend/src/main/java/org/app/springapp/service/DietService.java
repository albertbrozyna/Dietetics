package org.app.springapp.service;

import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.diet.DietDTO;
import org.app.springapp.dto.diet.DietResponse;
import org.app.springapp.exception.diet.DietException;
import org.app.springapp.model.Diet;
import org.app.springapp.repository.DietRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class DietService {
    private final DietRepository dietRepository;


    public DietDTO mapDietToDto(Diet diet){
        return new DietDTO(
                diet.getId(),
                diet.getPrivateDiet(),
                diet.getName(),
                diet.getDescription(),
                diet.getDietitianId(),
                diet.getStartDate(),
                diet.getEndDate(),
                diet.getTotalKcal(),
                diet.getTotalProtein(),
                diet.getTotalFats(),
                diet.getTotalCarbs(),
                diet.getDays(),
                diet.getNotes()
        );
    }

    public List<DietDTO> getPublicDiets(){
        List<Diet> publicDiets = dietRepository.findByIsPublicTrue();


        List<DietDTO> dietDTOS = new ArrayList<>();

        for(Diet diet : publicDiets) {
            dietDTOS.add(mapDietToDto(diet));
        }

        return dietDTOS;
    }

    public List<DietDTO>getDietsByDietitian(String dietitianID){
        List<Diet> publicDiets = dietRepository.findByDietitianId(dietitianID);

        List<DietDTO> dietDTOS = new ArrayList<>();

        for(Diet diet : publicDiets) {
            dietDTOS.add(mapDietToDto(diet));
        }

        return dietDTOS;
    }

    public Diet saveDiet(Diet diet){
        return  dietRepository.save(diet);
    }


    // Method to add diet
    public DietResponse addDiet(DietDTO diet) {
        Diet newDiet = Diet.builder().
                privateDiet(diet.privateDiet()).
                name(diet.name()).
                dietitianId(diet.dietitianId()).
                startDate(diet.startDate()).
                endDate(diet.endDate()).
                totalFats(diet.totalFats()).
                totalProtein(diet.totalProtein()).
                totalCarbs(diet.totalCarbs()).
                totalKcal(diet.totalKcal()).
                days(diet.days()).
                notes(diet.notes()).
                build();

                saveDiet(newDiet);

                return new DietResponse("Diet added successfully");
    }


    public DietResponse deleteDiet(String id){
        Optional<Diet> diet = dietRepository.findById(id);

        if(diet.isEmpty()){
            throw new DietException("Diet with this id doesn't exists");
        }

        dietRepository.delete(diet.get());

        return new DietResponse("Dieted deleted successfully");
    }

    public DietDTO updateDiet(DietDTO updatedDiet){
        Optional<Diet> dietOpt = dietRepository.findById(updatedDiet.id());

        if(dietOpt.isEmpty()){
            throw new DietException("Diet with this id doesn't exist");
        }

        Diet existingDiet = dietOpt.get();

        // Update fields
        existingDiet.setPrivateDiet(updatedDiet.privateDiet());
        existingDiet.setName(updatedDiet.name());
        existingDiet.setDietitianId(updatedDiet.dietitianId());
        existingDiet.setDescription(updatedDiet.description());
        existingDiet.setStartDate(updatedDiet.startDate());
        existingDiet.setEndDate(updatedDiet.endDate());
        existingDiet.setTotalKcal(updatedDiet.totalKcal());
        existingDiet.setTotalProtein(updatedDiet.totalProtein());
        existingDiet.setTotalFats(updatedDiet.totalFats());
        existingDiet.setTotalCarbs(updatedDiet.totalCarbs());
        existingDiet.setDays(updatedDiet.days());
        existingDiet.setNotes(updatedDiet.notes());

        // Save updated diet
        Diet saved = dietRepository.save(existingDiet);

        // Return mapped DTO
        return mapDietToDto(saved);
    }

    public DietDTO getByID(String dietID) {
        Diet existingDiet = dietRepository.findById(dietID)
                .orElseThrow(() -> new DietException("Diet with this id doesn't exist"));

        return mapDietToDto(existingDiet);
    }
}
