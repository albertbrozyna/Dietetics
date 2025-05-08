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
    List<String> clientIds;

    public Person(String lastName, String email, String firstName,String password) {
        this.lastName = lastName;
        this.email = email;
        this.firstName = firstName;
        this.password = password;
    }




}
