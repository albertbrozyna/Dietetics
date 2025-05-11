package org.app.springapp.service;

import org.app.springapp.model.Person;
import org.app.springapp.repository.PersonRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DieteticService {

    private final PersonRepository personRepository;

    public DieteticService(PersonRepository personRepository){
        this.personRepository = personRepository;
    }

    public String addClient(String dieteticID, String clientEmail) {
        Optional<Person> dietetic = personRepository.findById(dieteticID);


        // Check dietetic id
        if (dietetic.isEmpty()) {
            return "Dietetic id is not correct";
        }

        Optional<Person> client = personRepository.findByEmail(clientEmail);

        // Check if client exists
        if (client.isEmpty()) {
            return "Client not found";
        }

        // Check if dietetic and client are not the same
        if (dietetic.get().getEmail().equals(client.get().getEmail())) {
            return "Dietetic can not add yourself to list";
        }

        // Check if client is not a dietetic

        if (client.get().getRole().equals("Dietetic")) {
            return "Dietetic can not add another dietetic";
        }

        Person dieteticPerson = dietetic.get();
        List<String> clientIds = dieteticPerson.getClientIds();

        // Prevent adding the same client multiple times
        if (clientIds.contains(client.get().getId())) {
            return "Client already added";
        }

        // Add client and save the updated dietetic
        clientIds.add(client.get().getId());
        dieteticPerson.setClientIds(clientIds);
        personRepository.save(dieteticPerson);

        return "Client added successfully";
    }
}
