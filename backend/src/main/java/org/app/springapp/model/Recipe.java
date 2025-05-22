package org.app.springapp.model;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.app.springapp.dto.ingredient.IngredientDTO;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "recipes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Recipe {
    @Id
    String recipeId;
    @NotBlank
    String name;
    String mealType;
    float totalKcal;
    float totalProtein;
    float totalFats;
    float totalCarbs;
    List<Ingredient> ingredientList;
    private byte[] imageData;   // Image
    String preparationSteps;
}
