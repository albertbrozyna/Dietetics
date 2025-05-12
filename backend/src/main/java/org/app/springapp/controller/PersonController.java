package org.app.springapp.controller;

import org.app.springapp.dto.ApiResponse;
import org.app.springapp.dto.UserResponse;
import org.app.springapp.model.Person;
import org.app.springapp.service.PersonService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("person")
public class PersonController {

    private PersonService personService;

    public PersonController(PersonService personService) {
        this.personService = personService;
    }

    @GetMapping("/persons")
    public List<Person> getAllPersons() {
        return personService.getAllPersons();
    }

    @PostMapping("/deleteall")
    public ResponseEntity<String> deleteAll() {
        personService.deleteAllPersons();
        return ResponseEntity.status(HttpStatus.OK).body("All persons deleted successfully");
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> registerPerson(@RequestBody Person person) {
        try {
            Person saved = personService.savePerson(person);
            return ResponseEntity.ok(new UserResponse(person.getFirstName(), person.getLastName(), person.getId()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Person> loginUser(@RequestBody Person person) {
        List<Person> persons = personService.getAllPersons();

        for (Person p : persons) {
            if (p.getEmail().equals(person.getEmail()) && p.getPassword().equals(person.getPassword())) {
                p.setPassword(null);
                return new ResponseEntity<>(p, HttpStatus.OK);
            }
        }
        return new ResponseEntity<>(null, HttpStatus.BAD_REQUEST);
    }
}
