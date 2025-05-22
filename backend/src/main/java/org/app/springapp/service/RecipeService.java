package org.app.springapp.service;

import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.ingredient.IngredientDTO;
import org.app.springapp.dto.recipe.RecipeDTO;
import org.app.springapp.model.Ingredient;
import org.app.springapp.model.Recipe;
import org.app.springapp.repository.RecipeRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class RecipeService {

    private final RecipeRepository userRepository;
    private final RecipeRepository recipeRepository;

    public Recipe convertDtoToRecipe(RecipeDTO dto) {
        if(dto == null) throw new NullPointerException("Passed argument is null");

        float totalKcal = 0f;
        float totalProteins = 0f;
        float totalFats = 0f;
        float totalCarbs = 0f;

        for (IngredientDTO ingredient : dto.ingredientDTOList()) {
            totalKcal += ingredient.product().getKcalPerKg() * ingredient.quantity();
            totalProteins += ingredient.product().getProteinsPerKg() * ingredient.quantity();
            totalFats += ingredient.product().getFatsPerKg() * ingredient.quantity();
            totalCarbs += ingredient.product().getCarbsPerKg() * ingredient.quantity();
        }



        return Recipe.builder()
                .name(dto.name())
                .mealType(dto.mealType())
                .ingredientList(dto.ingredientDTOList())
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

    public Float calculateKcal(Ingredient ingredient){
       return ingredient.getProduct().getKcalPerKg() * ingredient.getQuantity();
    }

    public Float calculateProteins(Ingredient ingredient){
        return ingredient.getProduct().getKcalPerKg() * ingredient.getQuantity();
    }

    public Float calculateFats(Ingredient ingredient){
        return ingredient.getProduct().getKcalPerKg() * ingredient.getQuantity();
    }

    public Float calculateCarbs(Ingredient ingredient){
        return ingredient.getProduct().getKcalPerKg() * ingredient.getQuantity();
    }
}
