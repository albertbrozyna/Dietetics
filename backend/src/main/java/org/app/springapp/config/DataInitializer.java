package org.app.springapp.config;

import lombok.RequiredArgsConstructor;
import org.app.springapp.model.*;
import org.app.springapp.service.ProductService;
import org.app.springapp.service.RecipeService;
import org.app.springapp.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
public class  DataInitializer implements CommandLineRunner {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final RecipeService recipeService;
    private final ProductService productService;

    @Override
    public void run(String... args) throws Exception {

        //TODO Delete if needed
        userService.deleteAllPersons();

        if(userService.countRecords() == 0){
            User person1 = new User("Jakub","Bak", LocalDate.of(2002, 4, 30),"Female","bakjakub@gmail.com","Client",  passwordEncoder.encode("bb"));
            User person2 = new User("Albert","Brozyna", LocalDate.of(2005, 7, 30),"Male","brozynaalbert@gmail.com","Dietetic", passwordEncoder.encode("bb"));
            User person3 = new User("Rafal","Szkopik", LocalDate.now(),"Male","szkopikrafal@gmail.com","Client", passwordEncoder.encode("bb"));
            User person4 = new User("Zbyszek","Ciszek", LocalDate.now(),"Male","zb@gmail.com","Client", passwordEncoder.encode("bb"));

            userService.saveUser(person1);
            userService.saveUser(person2);
            userService.saveUser(person3);
            userService.saveUser(person4);
            person2.assignClientToDietitian(person1.getId());

            userService.updateUser(person2);

            // Saving recipes

            // --- Products ---
            Product apple = Product.builder()
                    .productID("P001")
                    .name("Apple")
                    .Category("Fruit")
                    .kcalPerKg(520.0f)
                    .fatsPerKg(0.2f)
                    .carbsPerKg(140.0f)
                    .proteinsPerKg(2.0f)
                    .build();

            productService.addProduct(productService.mapToDTO(apple));
            Product chicken = Product.builder()
                    .productID("P002")
                    .name("Chicken Breast")
                    .Category("Meat")
                    .kcalPerKg(1100.0f)
                    .fatsPerKg(30.0f)
                    .carbsPerKg(0.0f)
                    .proteinsPerKg(230.0f)
                    .build();

            productService.addProduct(productService.mapToDTO(chicken));

            // --- Ingredients ---
            Ingredient appleIng = Ingredient.builder()
                    .product(apple)
                    .quantity(150f) // in grams
                    .unit(Unit.GRAM)
                    .build();

            Ingredient chickenIng = Ingredient.builder()
                    .product(chicken)
                    .quantity(200f)
                    .unit(Unit.GRAM)
                    .build();

            // --- Calculate Totals ---
            List<Ingredient> fruitIngredients = List.of(appleIng);
            List<Ingredient> chickenIngredients = List.of(chickenIng);

            Recipe fruitRecipe = Recipe.builder()
                    .name("Fruit Snack")
                    .mealType("Snack")
                    .ingredientList(fruitIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(fruitIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(fruitIngredients))
                    .totalFats(recipeService.calculateTotalFats(fruitIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(fruitIngredients))
                    .preparationSteps("bvbfdfdfdsf\ndsfdsfds1\fgfdfsdfdsfdf")
                    .build();

            Recipe chickenRecipe = Recipe.builder()
                    .name("Grilled Chicken")
                    .mealType("Lunch")
                    .ingredientList(chickenIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(chickenIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(chickenIngredients))
                    .totalFats(recipeService.calculateTotalFats(chickenIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(chickenIngredients))
                    .preparationSteps("abbb")
                    .build();

            // --- Save Recipes ---
            recipeService.saveRecipe(fruitRecipe);
            recipeService.saveRecipe(chickenRecipe);

            person2.assignClientToDietitian(person3.getId());

            userService.updateUser(person2);

            System.out.println("Sample data initialized.");
        }
    }
}
