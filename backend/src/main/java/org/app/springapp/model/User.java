package org.app.springapp.model;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;

import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Map;

@Document(collection = "persons")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User implements UserDetails {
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
    private List<ClientReport>clientReports;

    private int weight;
    private int height;
    private List<Product> allergies;
    private String additionalInfo;
    Map<LocalDate,DietDay>diet;

    public User(String firstName, String lastName, LocalDate dateOfBirth, String gender, String email, String roleString, String password) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.dateOfBirth = dateOfBirth;
        this.gender = gender;
        this.email = email;
        this.password = password;

        allergies = new ArrayList<>();

        this.role = roleString.equalsIgnoreCase("Dietetic") ? Role.DIETETIC : Role.CLIENT;

        if (this.role == Role.DIETETIC) {
            this.clientIds = new ArrayList<>();
        }
    }

    public void assignClientToDietitian(String clientId) {
        this.clientIds.add(clientId);
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }

    @Override
    public String getPassword() {
        return password;
    }
}
