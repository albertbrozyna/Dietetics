package org.app.springapp.config;

import lombok.RequiredArgsConstructor;
import org.app.springapp.model.*;
import org.app.springapp.service.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Map;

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


        dietService.clearAllDiets();
        userService.deleteAllPersons();
        recipeService.clearAllRecipes();


        if(userService.countRecords() == 0){
            User person1 = new User("Jakub","Bak", LocalDate.of(2002, 4, 30), 65.6, 183.2, "Male","bakjakub@gmail.com","Client",  passwordEncoder.encode("bb"));
            User person2 = new User("Albert","Brozyna", LocalDate.of(2005, 7, 30), 84, 192.3, "Male","brozynaalbert@gmail.com","Dietetic", passwordEncoder.encode("bb"));

            User person3 = new User("Rafal","Szkopik", LocalDate.of(2003, 4, 25), 75.5, 180, "Male","szkopikrafal@gmail.com","Client", passwordEncoder.encode("bb"));
            User person4 = new User("Zbysław","Ciszek", LocalDate.of(1999,12,12),45, 150.5,"Male","zb@gmail.com","Client", passwordEncoder.encode("bb"));


            User savedUser1 = userService.saveUser(person1);
            User savedUser2 = userService.saveUser(person2);
            User savedUser3 = userService.saveUser(person3);
            User savedUser4 =userService.saveUser(person4);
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

            Product banana = Product.builder()
                    .name("Banana")
                    .category("Fruit")
                    .kcalPerKg(890.0f)
                    .fatsPerKg(3.0f)
                    .carbsPerKg(228.0f)
                    .proteinsPerKg(11.0f)
                    .build();

            Product rice = Product.builder()
                    .name("White Rice")
                    .category("Grain")
                    .kcalPerKg(1300.0f)
                    .fatsPerKg(10.0f)
                    .carbsPerKg(280.0f)
                    .proteinsPerKg(26.0f)
                    .build();

            Product egg = Product.builder()
                    .name("Egg")
                    .category("Dairy")
                    .kcalPerKg(1430.0f)
                    .fatsPerKg(100.0f)
                    .carbsPerKg(10.0f)
                    .proteinsPerKg(130.0f)
                    .build();

            Product oatmeal = Product.builder()
                    .name("Oatmeal")
                    .category("Grain")
                    .kcalPerKg(1600f)
                    .fatsPerKg(70.0f)
                    .carbsPerKg(280.0f)
                    .proteinsPerKg(50.0f)
                    .build();

            Product yogurt = Product.builder()
                    .name("Greek Yogurt")
                    .category("Dairy")
                    .kcalPerKg(590f)
                    .fatsPerKg(30.0f)
                    .carbsPerKg(40.0f)
                    .proteinsPerKg(100.0f)
                    .build();

            productService.addProduct(productService.mapToDTO(oatmeal));
            productService.addProduct(productService.mapToDTO(yogurt));
            productService.addProduct(productService.mapToDTO(banana));
            productService.addProduct(productService.mapToDTO(rice));
            productService.addProduct(productService.mapToDTO(egg));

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

            Ingredient bananaIng = Ingredient.builder()
                    .product(banana)
                    .quantity(120f)
                    .unit(Unit.GRAM)
                    .build();

            Ingredient riceIng = Ingredient.builder()
                    .product(rice)
                    .quantity(180f)
                    .unit(Unit.GRAM)
                    .build();

            Ingredient eggIng = Ingredient.builder()
                    .product(egg)
                    .quantity(100f)
                    .unit(Unit.GRAM)
                    .build();

            Ingredient oatmealIng = Ingredient.builder()
                    .product(oatmeal)
                    .quantity(100f)
                    .unit(Unit.GRAM)
                    .build();

            Ingredient yogurtIng = Ingredient.builder()
                    .product(yogurt)
                    .quantity(150f)
                    .unit(Unit.GRAM)
                    .build();

            // --- Calculate Totals ---
            List<Ingredient> fruitIngredients = List.of(appleIng);
            List<Ingredient> chickenIngredients = List.of(chickenIng);
            List<Ingredient> smoothieIngredients = List.of(bananaIng);
            List<Ingredient> bowlIngredients = List.of(riceIng, eggIng);
            List<Ingredient> oatmealBowlIngredients = List.of(oatmealIng, bananaIng);
            List<Ingredient> yogurtParfaitIngredients = List.of(yogurtIng, appleIng);

            Recipe oatmealBowl = Recipe.builder()
                    .name("Oatmeal Bowl")
                    .mealType("Breakfast")
                    .ingredientList(oatmealBowlIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(oatmealBowlIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(oatmealBowlIngredients))
                    .totalFats(recipeService.calculateTotalFats(oatmealBowlIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(oatmealBowlIngredients))
                    .preparationSteps("1. Cook oatmeal\n2. Add banana slices\n3. Serve warm")
                    .imageUrl("/uploads/recipes/spring-berry-oatmeal-bowl.jpg")
                    .build();

            Recipe yogurtParfait = Recipe.builder()
                    .name("Yogurt Parfait")
                    .mealType("Snack")
                    .ingredientList(yogurtParfaitIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(yogurtParfaitIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(yogurtParfaitIngredients))
                    .totalFats(recipeService.calculateTotalFats(yogurtParfaitIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(yogurtParfaitIngredients))
                    .preparationSteps("1. Layer yogurt and apple slices\n2. Chill and serve")
                    .imageUrl("/uploads/recipes/yogurt-parfait.jpg")
                    .build();

            Recipe fruitRecipe = Recipe.builder()
                    .name("Fruit Snack")
                    .mealType("Snack")
                    .ingredientList(fruitIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(fruitIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(fruitIngredients))
                    .totalFats(recipeService.calculateTotalFats(fruitIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(fruitIngredients))
                    .preparationSteps("1. Wash all fruits thoroughly.\n"
                            + "2. Peel and cut the fruits into bite-sized pieces.\n"
                            + "3. Mix them in a bowl and chill before serving.")
                    .imageUrl("/uploads/recipes/Fruit-salad-recipe-3.jpg")
                    .build();

            Recipe chickenRecipe = Recipe.builder()
                    .name("Grilled Chicken")
                    .mealType("Lunch")
                    .ingredientList(chickenIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(chickenIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(chickenIngredients))
                    .totalFats(recipeService.calculateTotalFats(chickenIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(chickenIngredients))
                    .preparationSteps("1. Season the chicken with salt, pepper, and spices.\n"
                            + "2. Preheat the grill to medium-high heat.\n"
                            + "3. Grill the chicken for 6–8 minutes on each side or until fully cooked.")
                    .imageUrl("/uploads/recipes/Juicy-Baked-Chicken-3-cropped.jpg")
                    .build();

            Recipe bananaSmoothie = Recipe.builder()
                    .name("Banana Smoothie")
                    .mealType("Breakfast")
                    .ingredientList(smoothieIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(smoothieIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(smoothieIngredients))
                    .totalFats(recipeService.calculateTotalFats(smoothieIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(smoothieIngredients))
                    .preparationSteps("1. Peel banana\n2. Blend until smooth\n3. Serve chilled")
                    .imageUrl("/uploads/recipes/Simply-Recipes-Peanut-Butter-Banana-Smoothie-LEAD-4_RECIRC-af849a5c756143aa88c80b727a44cbaf.jpg")
                    .build();

            Recipe riceEggBowl = Recipe.builder()
                    .name("Rice & Egg Bowl")
                    .mealType("Dinner")
                    .ingredientList(bowlIngredients)
                    .totalKcal(recipeService.calculateTotalKcal(bowlIngredients))
                    .totalProtein(recipeService.calculateTotalProteins(bowlIngredients))
                    .totalFats(recipeService.calculateTotalFats(bowlIngredients))
                    .totalCarbs(recipeService.calculateTotalCarbs(bowlIngredients))
                    .preparationSteps("1. Cook rice\n2. Fry egg\n3. Combine in bowl\n4. Season to taste")
                    .imageUrl("/uploads/recipes/gyeran-bap-5.jpg")
                    .build();

            // Add diets

            Diet weightLossDiet = Diet.builder()
                    .privateDiet(false)
                    .name("Weight Loss Plan")
                    .description("A balanced, calorie-deficit diet focused on fat loss.")
                    .purpose("Includes high-protein meals.")
                    .dietitianId(savedUser4.getId())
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
                                    .build(),
                            DietDay.builder()
                                    .recipes(Map.of(
                                            "7:30", fruitRecipe,
                                            "18:40", chickenRecipe
                                    ))
                                    .build()
                    ))
                    .build();


            Diet massDiet = Diet.builder()
                    .privateDiet(false)
                    .name("Muscle Gain Plan")
                    .description("High-calorie meals aimed at muscle mass increase.")
                    .purpose("Includes calorie surplus and protein-rich recipes.")
                    .dietitianId(savedUser2.getId())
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
                    .name("Private Diet Plan")
                    .description("Custom diet tailored to individual health needs.")
                    .purpose("Includes high-protein meals.")
                    .dietitianId(savedUser2.getId())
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

            Diet balancedDiet = Diet.builder()
                    .privateDiet(false)
                    .name("Balanced Diet Plan")
                    .description("A well-rounded diet for general health and energy.")
                    .purpose("Supports energy levels and muscle maintenance.")
                    .dietitianId(savedUser2.getId())
                    .totalKcal(2200f)
                    .totalProtein(150f)
                    .totalFats(70f)
                    .totalCarbs(200f)
                    .days(List.of(
                            DietDay.builder()
                                    .recipes(Map.of(
                                            "08:00", bananaSmoothie,
                                            "19:00", riceEggBowl
                                    ))
                                    .build()
                    ))
                    .build();

            dietService.saveDiet(balancedDiet);

            Diet highProteinStart = Diet.builder()
                    .privateDiet(false)
                    .name("High Protein Start")
                    .description("Diet focused on increasing protein intake in the morning.")
                    .purpose("Great for training days.")
                    .dietitianId(savedUser2.getId())
                    .totalKcal(2000f)
                    .totalProtein(160f)
                    .totalFats(55f)
                    .totalCarbs(180f)
                    .days(List.of(
                            DietDay.builder()
                                    .recipes(Map.of(
                                            "07:30", oatmealBowl,
                                            "10:30", yogurtParfait
                                    ))
                                    .build(),
                            DietDay.builder()
                                    .recipes(Map.of(
                                            "05:30", oatmealBowl,
                                            "12:30", yogurtParfait
                                    ))
                                    .build()
                    ))
                    .build();

            dietService.saveDiet(highProteinStart);

            // --- Save Recipes ---
            recipeService.saveRecipe(fruitRecipe);
            recipeService.saveRecipe(chickenRecipe);
            recipeService.saveRecipe(bananaSmoothie);
            recipeService.saveRecipe(riceEggBowl);
            recipeService.saveRecipe(oatmealBowl);
            recipeService.saveRecipe(yogurtParfait);

            person2.assignClientToDietitian(person3.getId());

            userService.updateUser(person2);

            // Assign diet
            dietService.assignDietToClient(savedUser1.getId(),savedUser2.getId(),massDietSaved.getId(),LocalDate.now().toString());

            System.out.println("Sample data initialized.");
        }
    }
}
