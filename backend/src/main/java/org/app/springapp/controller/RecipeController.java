package org.app.springapp.controller;


import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.dietitian.DietitianResponse;
import org.app.springapp.dto.recipe.ProductDTO;
import org.app.springapp.dto.recipe.RecipeDTO;
import org.app.springapp.service.RecipeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipe")
@RequiredArgsConstructor
public class RecipeController {

    private final RecipeService recipeService;

    @GetMapping("/get/all")
    public ResponseEntity<List<RecipeDTO>> getRecipes(){
        return ResponseEntity.status(HttpStatus.OK).body(recipeService.getAllRecipes());
    }

    @GetMapping("/details")
    public ResponseEntity<RecipeDTO>getDetails(@RequestParam String recipeID){
        return ResponseEntity.status(HttpStatus.OK).body(recipeService.getRecipeById(recipeID));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<DietitianResponse> deleteRecipe(@RequestParam String recipeID) {
        return ResponseEntity.status(HttpStatus.OK).body( recipeService.deleteRecipe(recipeID));
    }

    @PutMapping("/update")
    public ResponseEntity<RecipeDTO> updateRecipe(@RequestBody RecipeDTO updatedRecipe) {
        return ResponseEntity.status(HttpStatus.OK).body(recipeService.modifyRecipe(updatedRecipe));
    }

    @GetMapping("/products")
    public ResponseEntity<ProductDTO> getProducts(){
        return ResponseEntity.status(HttpStatus.OK).body(recipeService.)
    }

}
