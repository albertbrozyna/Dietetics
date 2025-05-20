package org.app.springapp.controller;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.app.springapp.dto.user.UserLoginResponse;
import org.app.springapp.dto.user.UserLoginRequest;
import org.app.springapp.dto.user.UserRegisterRequest;
import org.app.springapp.dto.user.UserRegisterResponse;
import org.app.springapp.model.Person;
import org.app.springapp.security.JwtTokenProvider;
import org.app.springapp.service.PersonService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// TODO(CHECK IF THATS GOOD APPROACH)
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("person")
public class PersonController {

    private final PersonService personService;
    private final JwtTokenProvider jwtTokenProvider;

    public PersonController(PersonService personService, JwtTokenProvider jwtTokenProvider) {
        this.personService = personService;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @GetMapping("/persons")
    public List<Person> getAllPersons() {
        return personService.getAllPersons();
    }

    @GetMapping("/clients")
    public ResponseEntity<List<Person>> getClients(@RequestParam String dietitianId) {
        List<Person> clients = personService.getClientsByDietitianId(dietitianId);
        return ResponseEntity.ok(clients);
    }

    @PostMapping("/deleteall")
    public ResponseEntity<String> deleteAll() {
        personService.deleteAllPersons();
        return ResponseEntity.status(HttpStatus.OK).body("All persons deleted successfully");
    }

    @PostMapping("/register")
    public ResponseEntity<UserRegisterResponse> registerPerson(@Valid @RequestBody UserRegisterRequest registerRequest) {
        try {
            Person person = new Person(
                    registerRequest.firstName(),
                    registerRequest.lastName(),
                    registerRequest.dateOfBirth(),
                    registerRequest.gender(),
                    registerRequest.email(),
                    registerRequest.role(),
                    registerRequest.password()
            );

            personService.savePerson(person);

            UserRegisterResponse response = new UserRegisterResponse(
                    person.getFirstName(),
                    person.getLastName(),
                    person.getEmail(),
                    "Person registered successfully!"
            );

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                    new UserRegisterResponse(
                            null,
                            null,
                            null,
                            "Registration failed: " + e.getMessage()
                    )
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<UserLoginResponse> loginUser(
            @Valid @RequestBody UserLoginRequest loginRequest,
            HttpServletResponse response
    ) {
        Person person = personService.checkUserCredentials(loginRequest.email(), loginRequest.password());

        if (person != null) {
            String token = jwtTokenProvider.generateToken(person.getEmail());

            Cookie cookie = new Cookie("jwt", token);
            cookie.setHttpOnly(true);
            cookie.setPath("/");
            cookie.setMaxAge(86400);
            response.addCookie(cookie);

            UserLoginResponse loginResponse = new UserLoginResponse(
                    "Login successful",
                    token,
                    person.getFirstName(),
                    person.getEmail()
            );

            return ResponseEntity.ok(loginResponse);
        }

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new UserLoginResponse("Invalid credentials", null, null, null));
    }
}
