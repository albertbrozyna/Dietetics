package org.app.springapp.dto.dietitian;

public record DietitianUserResponse(
        String id,
        String firstName,
        String lastName,
        int age,
        int height,
        int weight
) { }
