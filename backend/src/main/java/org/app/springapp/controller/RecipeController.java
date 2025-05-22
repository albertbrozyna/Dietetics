package org.app.springapp.controller;


import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.recipe.RecipeDTO;
import org.app.springapp.service.RecipeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/recipe")
@RequiredArgsConstructor
public class RecipeController {

    private final RecipeService recipeService;

    @GetMapping("/get")
    public ResponseEntity<List<RecipeDTO>> getRecipes(){
        return ResponseEntity.status(HttpStatus.OK).body(recipeService.getAllRecipes());
    }

    @GetMapping(/details)
    public ResponseEntity<RecipeDTO>getDetails(RecipeID){

    }


}
