package org.app.springapp.repository;

import org.app.springapp.model.Person;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface PersonRepository extends MongoRepository<Person, String> {


    // Find person by id
    Person findPersonById(String id);

    // Find persons by first name
    List<Person> findByFirstName(String firstName);

    // Find persons by last name
    List<Person> findByLastName(String lastName);


    // Find by first name and last name
    List<Person> findByFirstNameAndLastName(String firstName, String lastName);

    // Find person by email
    Optional<Person> findByEmail(String email);
}