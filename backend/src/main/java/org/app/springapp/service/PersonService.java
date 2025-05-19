package org.app.springapp.service;

import org.app.springapp.exception.PersonAlreadyExistsException;
import org.app.springapp.model.Person;
import org.app.springapp.repository.PersonRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PersonService {

    private final PersonRepository personRepository;

    public PersonService(PersonRepository personRepository) {
        this.personRepository = personRepository;
    }

    public Optional<Person> getPersonById(String id) {
        return personRepository.findById(id);
    }

    public List<Person> getAllPersons() {
        return personRepository.findAll();
    }

    public List<Person> getClientsByDietitianId(String dietitianId) {
        Optional<Person> dietitian = personRepository.findById(dietitianId);

        if (dietitian.isEmpty() || dietitian.get().getClientIds() == null) {
            return List.of();
        }

        return personRepository.findAllById(dietitian.get().getClientIds());
    }

    public List<Person> getPersonsByFirstName(String firstName) {
        return personRepository.findByFirstName(firstName);
    }

    public List<Person> getPersonsByLastName(String lastName) {
        return personRepository.findByLastName(lastName);
    }

    public Optional<Person> getPersonByEmail(String email) {
        return personRepository.findByEmail(email);
    }

    public long countRecords() {
        return personRepository.count();
    }

    public Person savePerson(Person person) {
        Optional<Person> existingPerson = getPersonByEmail(person.getEmail());

        if (existingPerson.isPresent()) {
            throw new PersonAlreadyExistsException("This email is already registered.");
        }

        return personRepository.save(person);
    }

    public void updatePerson(Person person) {
        personRepository.save(person);
    }

    public void deletePerson(String id) {
        Optional<Person> person = personRepository.findById(id);
        if (person.isPresent()) {
            personRepository.deleteById(id);
        } else {
            throw new IllegalArgumentException("Person with id " + id + " does not exist");
        }
    }

    public Person checkUserCredentials(String email,String password){
        return getAllPersons()
                .stream()
                .filter(p -> p.getEmail().equalsIgnoreCase(email) && p.getPassword().equals(password))
                .findFirst()
                .orElse(null);
    }


    public void deleteAllPersons() {
        personRepository.deleteAll();
    }

}
