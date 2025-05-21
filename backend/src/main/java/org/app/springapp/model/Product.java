package org.app.springapp.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    String productID;
    String name;
    String Category;
    String kcalPerKg;
    String fatPerKg;
    String carbPerKg;
    String proteinPerKg;

    public Product(String proteinPerKg, String name, String category, String kcalPerKg, String fatPerKg, String carbPerKg) {
        this.proteinPerKg = proteinPerKg;
        this.name = name;
        Category = category;
        this.kcalPerKg = kcalPerKg;
        this.fatPerKg = fatPerKg;
        this.carbPerKg = carbPerKg;
    }
}
