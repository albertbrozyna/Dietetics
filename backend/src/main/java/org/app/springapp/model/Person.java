package org.app.springapp.model;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;

import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "persons")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Person {
    @Id
    private String id;
    @NotBlank
    private String firstName;
    @NotBlank
    private String lastName;
    private LocalDate dateOfBirth;
    private String gender;
    @Email
    @NotBlank
    private String email;
    private Role role;

    @NotBlank
    private String password;

    private List<String> clientIds;

    private String additionalInfo;


    public static Person fromRegistrationData(
            String firstName,
            String lastName,
            LocalDate dateOfBirth,
            String gender,
            String email,
            String role,
            String password
    ) {
        Role parsedRole = role.equalsIgnoreCase("Dietetic") ? Role.DIETETIC : Role.CLIENT;

        return Person.builder()
                .firstName(firstName)
                .lastName(lastName)
                .dateOfBirth(dateOfBirth)
                .gender(gender)
                .email(email)
                .role(parsedRole)
                .password(password)
                .clientIds(parsedRole == Role.DIETETIC ? new ArrayList<>() : null)
                .build();
    }

    public void assignClientToDietician(String clientId) {
        this.clientIds.add(clientId);
    }

}
