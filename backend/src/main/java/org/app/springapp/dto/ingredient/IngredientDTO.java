package org.app.springapp.dto.ingredient;

import jakarta.validation.constraints.NotNull;
import org.app.springapp.model.Product;

public record IngredientDTO(
        @NotNull
        Product product,

        @NotNull
        Float quantity,

        @NotNull
        Unit unit
) {
}
