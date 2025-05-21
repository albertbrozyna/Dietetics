package org.app.springapp.dto.dietitian;

public record DietitianUserResponse(
        String firstName,
        String lastName,
        int age,
        int height,
        int weight
) { }
