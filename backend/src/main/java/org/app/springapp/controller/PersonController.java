package org.app.springapp.controller;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.catalina.User;
import org.app.springapp.dto.ApiResponse;
import org.app.springapp.dto.UserResponse;
import org.app.springapp.model.Person;
import org.app.springapp.security.JwtTokenProvider;
import org.app.springapp.service.PersonService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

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
    public ResponseEntity<UserResponse> registerPerson(@RequestBody Person person) {
        try {
            personService.savePerson(person);
            return ResponseEntity.ok(UserResponse.builder()
                    .name(person.getFirstName())
                    .lastName(person.getLastName())
                    .id(person.getId())
                    .message("Person registered successfully!")
                    .build());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                    UserResponse.builder()
                            .message(e.getMessage())
                            .build()
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Person person, HttpServletResponse response) {
        List<Person> persons = personService.getAllPersons();

        for (Person p : persons) {
            if (p.getEmail().equals(person.getEmail()) && p.getPassword().equals(person.getPassword())) {
                System.out.println("Generating token for: " + p.getEmail());
                String token = jwtTokenProvider.generateToken(p.getEmail());
                System.out.println("Generated token: " + token);

                Cookie cookie = new Cookie("jwt", token);
                cookie.setHttpOnly(true);
                cookie.setPath("/");
                cookie.setMaxAge(86400); // 1 dzień
                response.addCookie(cookie);

                return ResponseEntity.ok(p);
            }
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid credentials");
    }

}
