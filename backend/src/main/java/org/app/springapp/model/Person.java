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
    private String role;

    @NotBlank
    private String password;

    private List<String> clientIds = new ArrayList<>();



    public Person(String firstName, String lastName,LocalDate dateOfBirth,String gender, String email,String role, String password) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.dateOfBirth = dateOfBirth;
        this.gender = gender;
        this.email = email;
        this.role = role;
        this.password = password;

        if(role.equalsIgnoreCase("Dietetic")){
            clientIds = new ArrayList<>();
        }
    }




}
