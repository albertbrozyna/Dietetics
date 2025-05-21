package org.app.springapp.controller;


import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.recipe.RecipeDTO;
import org.app.springapp.service.RecipeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recipe")
@RequiredArgsConstructor
public class RecipeController {

    private final RecipeService recipeService;

    @GetMapping("/getrecipes")
    public ResponseEntity<List<RecipeDTO>>


}
