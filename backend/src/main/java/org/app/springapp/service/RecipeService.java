package org.app.springapp.service;

import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.recipe.RecipeDTO;
import org.app.springapp.model.Ingredient;
import org.app.springapp.model.Recipe;
import org.app.springapp.model.Unit;
import org.app.springapp.repository.RecipeRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class RecipeService {

    private final RecipeRepository recipeRepository;

    public Recipe convertDtoToRecipe(RecipeDTO dto) {
        if(dto == null) throw new NullPointerException("Passed argument is null");

        float totalKcal = 0f;
        float totalProteins = 0f;
        float totalFats = 0f;
        float totalCarbs = 0f;

        for (Ingredient ingredient : dto.ingredientList()) {
            totalKcal += ingredient.getProduct().getKcalPerKg() * ingredient.getQuantity();
            totalProteins += ingredient.getProduct().getProteinsPerKg() * ingredient.getQuantity();
            totalFats += ingredient.getProduct().getFatsPerKg() * ingredient.getQuantity();
            totalCarbs += ingredient.getProduct().getCarbsPerKg() * ingredient.getQuantity();
        }


        return Recipe.builder()
                .name(dto.name())
                .mealType(dto.mealType())
                .ingredientList(dto.ingredientList())
                .totalKcal(totalKcal)
                .totalProtein(totalProteins)
                .totalFats(totalFats)
                .totalCarbs(totalCarbs)
                .build();
    }

    public Recipe saveRecipe(Recipe recipe){
        return recipeRepository.save(recipe);
    }

    // Method to get all recipes
    public List<RecipeDTO> getAllRecipes(){
        List<Recipe> recipes = recipeRepository.findAll();
        List<RecipeDTO> recipesDtoList = new ArrayList<>();
        for(Recipe r : recipes){
            recipesDtoList.add(mapToDTO(r));
        }

        return recipesDtoList;
    }

    public RecipeDTO getRecipeByName(String recipeName) {
        Optional<Recipe> optionalRecipe = recipeRepository.findRecipeByName(recipeName);

        Recipe recipe = optionalRecipe.orElseThrow(() ->
                new RuntimeException("Recipe not found with name: " + recipeName)
        );

        return mapToDTO(recipe);
    }

    private RecipeDTO mapToDTO(Recipe recipe) {
        return new RecipeDTO(
                recipe.getName(),
                recipe.getMealType(),
                recipe.getTotalKcal(),
                recipe.getTotalProtein(),
                recipe.getTotalFats(),
                recipe.getTotalCarbs(),
                recipe.getIngredientList()
        );
    }

    public float calculateKcal(Ingredient ingredient){
        float multiplier = 1;

        if(ingredient.getUnit().equals(Unit.GRAM) || ingredient.getUnit().equals(Unit.MILLILITERS)){
            multiplier = 0.001f;
        }

       return ingredient.getProduct().getKcalPerKg() * multiplier * ingredient.getQuantity();
    }

    public float calculateProteins(Ingredient ingredient){
        float multiplier = 1;

        if(ingredient.getUnit().equals(Unit.GRAM) || ingredient.getUnit().equals(Unit.MILLILITERS)){
            multiplier = 0.001f;
        }

        return ingredient.getProduct().getKcalPerKg()  * multiplier *ingredient.getQuantity();
    }

    public float calculateFats(Ingredient ingredient){
        float multiplier = 1;

        if(ingredient.getUnit().equals(Unit.GRAM) || ingredient.getUnit().equals(Unit.MILLILITERS)){
            multiplier = 0.001f;
        }

        return ingredient.getProduct().getFatsPerKg()  * multiplier * ingredient.getQuantity();
    }

    public float calculateCarbs(Ingredient ingredient){
        float multiplier = 1;

        if(ingredient.getUnit().equals(Unit.GRAM) || ingredient.getUnit().equals(Unit.MILLILITERS)){
            multiplier = 0.001f;
        }

        return ingredient.getProduct().getCarbsPerKg() * multiplier * ingredient.getQuantity();
    }


    public float calculateTotalKcal(List<Ingredient> ingredients){
        float sumKcal = 0;

        for(Ingredient in : ingredients){
            sumKcal += calculateKcal(in);
        }

        return sumKcal;
    }

    public float calculateTotalProteins(List<Ingredient> ingredients){
        float sumProtein = 0;

        for(Ingredient in : ingredients){
            sumProtein += calculateProteins(in);
        }

        return sumProtein;
    }

    public float calculateTotalFats(List<Ingredient> ingredients){
        float sumFats = 0;

        for(Ingredient in : ingredients){
            sumFats += calculateFats(in);
        }

        return sumFats;
    }

    public float calculateTotalCarbs(List<Ingredient> ingredients){
        float sumCarbs = 0;

        for(Ingredient in : ingredients){
            sumCarbs += calculateCarbs(in);
        }

        return sumCarbs;
    }
}
