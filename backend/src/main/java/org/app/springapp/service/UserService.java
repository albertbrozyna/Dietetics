package org.app.springapp.service;

import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.user.UserLoginRequest;
import org.app.springapp.dto.user.UserLoginResponse;
import org.app.springapp.dto.user.UserRegisterRequest;
import org.app.springapp.dto.user.UserRegisterResponse;
import org.app.springapp.exception.PersonAlreadyExistsException;
import org.app.springapp.exception.UserNotExists;
import org.app.springapp.exception.UserNotFoundException;
import org.app.springapp.model.User;
import org.app.springapp.repository.UserRepository;
import org.app.springapp.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationProvider authenticationProvider;
    private final PasswordEncoder passwordEncoder;

    public Optional<User> getUserById(String id) {
        return userRepository.findById(id);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<User> getClientsByDietitianId(String dietitianId) {
        Optional<User> dietitian = userRepository.findById(dietitianId);

        if (dietitian.isEmpty() || dietitian.get().getClientIds() == null) {
            return List.of();
        }

        return userRepository.findAllById(dietitian.get().getClientIds());
    }

    public List<User> getUsersByFirstName(String firstName) {
        return userRepository.findByFirstName(firstName);
    }

    public List<User> getUsersByLastName(String lastName) {
        return userRepository.findByLastName(lastName);
    }

    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public long countRecords() {
        return userRepository.count();
    }

    // Method to get user by id
    public User getUser(String  id){
        User user = userRepository.findPersonById(id);

        if(user == null){
            throw new UserNotExists("User with this id not exists");
        }
        return user;
    }


    public User saveUser(User user) {
        Optional<User> existingPerson = getUserByEmail(user.getEmail());

        if (existingPerson.isPresent()) {
            throw new PersonAlreadyExistsException("This email is already registered.");
        }

        return userRepository.save(user);
    }

    public void updateUser(User user) {
        userRepository.save(user);
    }

    public void deleteUser(String id) {
        Optional<User> user = userRepository.findById(id);
        if (user.isPresent()) {
            userRepository.deleteById(id);
        } else {
            throw new IllegalArgumentException("Person with id " + id + " does not exist");
        }
    }

    // Method used to log in user
    public UserLoginResponse checkUserCredentials(UserLoginRequest userLoginRequest) {
        Authentication authentication = authenticationProvider.authenticate(
                new UsernamePasswordAuthenticationToken(
                        userLoginRequest.email(),
                        userLoginRequest.password()
                )
        );

        User user = userRepository.findByEmail(userLoginRequest.email())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        String token = jwtTokenProvider.generateToken(user.getEmail());

        return new UserLoginResponse(
                "Login successful",
                token,
                user.getFirstName(),
                user.getEmail()
        );
    }
    
    // Method to register a user
    public UserRegisterResponse registerUser(UserRegisterRequest registerRequest){
        User person = new User(
                registerRequest.firstName(),
                registerRequest.lastName(),
                registerRequest.dateOfBirth(),
                registerRequest.gender(),
                registerRequest.email(),
                registerRequest.role(),
                passwordEncoder.encode(registerRequest.password()) // Saving encrypted password here
        );

        this.saveUser(person);

        UserRegisterResponse response = new UserRegisterResponse(
                person.getFirstName(),
                person.getLastName(),
                person.getEmail(),
                "Person registered successfully!"
        );

        return response;
    }

    public void deleteAllPersons() {
        userRepository.deleteAll();
    }
}
