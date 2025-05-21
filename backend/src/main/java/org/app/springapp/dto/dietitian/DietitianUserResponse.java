package org.app.springapp.dto.dietitian;

public record DietitianUserResponse(
        String firstName,
        String LastName,
        int age,
        int height,
        int weight
) { }
