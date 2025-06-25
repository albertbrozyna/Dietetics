package org.app.springapp.config;

import lombok.RequiredArgsConstructor;
import org.app.springapp.model.*;
import org.app.springapp.service.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

@Component
@RequiredArgsConstructor
public class  DataInitializer implements CommandLineRunner {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final RecipeService recipeService;
    private final ProductService productService;
    private final ClientReportService clientReportService;
    private final DietService dietService;

    @Override
    public void run(String... args) throws Exception {

        if(userService.countRecords() == 0 || dietService.countRecords() == 0 || recipeService.countRecords() == 0){
            dietService.clearAllDiets();
            userService.deleteAllPersons();
            recipeService.clearAllRecipes();
        }


        if(userService.countRecords() == 0){
            User person1 = new User("Jakub","Bak", LocalDate.of(2002, 4, 30),"Female","bakjakub@gmail.com","Client",  passwordEncoder.encode("bb"));
            User person2 = new User("Albert","Brozyna", LocalDate.of(2005, 7, 30),"Male","brozynaalbert@gmail.com","Dietetic", passwordEncoder.encode("bb"));
            User person3 = new User("Rafal","Szkopik", LocalDate.now(),"Male","szkopikrafal@gmail.com","Client", passwordEncoder.encode("bb"));
            User person4 = new User("Zbyszek","Ciszek", LocalDate.now(),"Male","zb@gmail.com","Client", passwordEncoder.encode("bb"));

            User savedUser1 = userService.saveUser(person1);
            User savedUser2 = userService.saveUser(person2);
            userService.saveUser(person3);
            userService.saveUser(person4);
            person2.assignClientToDietitian(person1.getId());

            userService.updateUser(person2);

            ClientReport report1 = ClientReport.builder()
                    .clientId(savedUser1.getId())
                    .date(LocalDateTime.of(2023, 10, 15, 12, 23))
                    .weightKg(85.5)
                    .waistCm(92.0)
                    .hipsCm(105.0)
                    .thighCm(58.0)
                    .armCm(32.5)
                    .bellyCm(95.0)
                    .dietMood("Feeling energetic but craving sweets in the evenings")
                    .photoUrls(Collections.emptyList())
                    .build();

            ClientReport report2 = ClientReport.builder()
                    .clientId(savedUser1.getId())
                    .date(LocalDateTime.of(2024, 10, 11, 12, 23))
                    .weightKg(85.5)
                    .waistCm(92.0)
                    .hipsCm(106.0)
                    .thighCm(58.0)
                    .armCm(32.5)
                    .bellyCm(95.0)
                    .dietMood("Feeling energetic but craving sweets in the evenings")
                    .photoUrls(Collections.emptyList())
                    .build();

            clientReportService.deleteAll();

            ClientReport report = clientReportService.saveReport(report1);
            clientReportService.saveReport(report2);
            System.out.println("report id: " + report.getId());

            // Saving recipes

            // --- Products ---
            Product apple = Product.builder()
                    .name("Apple")
                    .category("Fruit")
                    .kcalPerKg(520.0f)
                    .fatsPerKg(0.2f)
                    .carbsPerKg(140.0f)
                    .proteinsPerKg(2.0f)
                    .build();

            productService.addProduct(productService.mapToDTO(apple));
            Product chicken = Product.builder()
                    .name("Chicken Breast")
                    .category("Meat")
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

            // Add diets

            Diet weightLossDiet = Diet.builder()
                    .privateDiet(false)
                    .name("Weight Loss Plan")
                    .description("A balanced, calorie-deficit diet focused on fat loss.")
                    .purpose("Includes high-protein meals.")
                    .dietitianId(savedUser2.getId())
                    .startDate(LocalDate.now())
                    .endDate(LocalDate.now().plusDays(7))
                    .totalKcal(1800f)
                    .totalProtein(130f)
                    .totalFats(60f)
                    .totalCarbs(160f)
                    .days(List.of(
                            DietDay.builder()
                                    .recipes(Map.of(
                                            "4:30", fruitRecipe,
                                            "12:40", chickenRecipe
                                    ))
                                    .build()
                    ))
                    .build();


            Diet massDiet = Diet.builder()
                    .privateDiet(false)
                    .name("fdffdfdn")
                    .description("A balanced, calorie-deficit diet focused on fat loss.")
                    .purpose("Includes high-protein meals.")
                    .dietitianId(savedUser2.getId())
                    .startDate(LocalDate.now())
                    .endDate(LocalDate.now().plusDays(7))
                    .totalKcal(1800f)
                    .totalProtein(130f)
                    .totalFats(60f)
                    .totalCarbs(160f)
                    .days(List.of(
                            DietDay.builder()
                                    .recipes(Map.of(
                                            "4:30", fruitRecipe,
                                            "12:40", chickenRecipe
                                    ))
                                    .build()
                    ))
                    .build();

            Diet nextD = Diet.builder()
                    .privateDiet(true)
                    .name("fdffdfdn")
                    .description("A balanced, calorie-deficit diet focused on fat loss.")
                    .purpose("Includes high-protein meals.")
                    .dietitianId(savedUser2.getId())
                    .startDate(LocalDate.now())
                    .endDate(LocalDate.now().plusDays(7))
                    .totalKcal(1800f)
                    .totalProtein(130f)
                    .totalFats(60f)
                    .totalCarbs(160f)
                    .days(List.of(
                            DietDay.builder()
                                    .recipes(Map.of(
                                           "4:30", fruitRecipe,
                                            "12:40", chickenRecipe
                                    ))
                                    .build()
                    ))
                    .build();

            dietService.saveDiet(weightLossDiet);
            Diet massDietSaved = dietService.saveDiet(massDiet);
            dietService.saveDiet(nextD);

            // --- Save Recipes ---
            recipeService.saveRecipe(fruitRecipe);
            recipeService.saveRecipe(chickenRecipe);

            person2.assignClientToDietitian(person3.getId());

            userService.updateUser(person2);

            // Assign diet
            dietService.assignDietToClient(savedUser1.getId(),savedUser2.getId(),massDietSaved.getId(),LocalDate.now().toString());

            System.out.println("Sample data initialized.");
        }
    }
}
