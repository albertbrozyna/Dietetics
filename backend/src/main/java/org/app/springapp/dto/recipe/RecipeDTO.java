package org.app.springapp.dto.recipe;

import jakarta.validation.constraints.NotBlank;
import org.app.springapp.dto.ingredient.IngredientDTO;

import java.util.List;

public record RecipeDTO(
        @NotBlank
        String name,
        @NotBlank
        String mealType,
        float totalKcal,
        float totalProtein,
        float totalFats,
        float totalCarbs,
        List<IngredientDTO> ingredientDTOList
) {
}
