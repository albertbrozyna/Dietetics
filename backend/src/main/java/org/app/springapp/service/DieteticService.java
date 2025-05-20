package org.app.springapp.service;

import lombok.RequiredArgsConstructor;
import org.app.springapp.model.User;

import org.app.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class DieteticService {

    private final UserRepository userRepository;

    public String addClient(String dieteticID, String clientEmail) {
        Optional<User> dietetic = userRepository.findById(dieteticID);

        // Check dietetic id
        if (dietetic.isEmpty()) {
            return "Dietetic id is not correct";
        }

        Optional<User> client = userRepository.findByEmail(clientEmail);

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

        User dieteticUser = dietetic.get();
        List<String> clientIds = dieteticUser.getClientIds();

        // Prevent adding the same client multiple times
        if (clientIds.contains(client.get().getId())) {
            return "Client already added";
        }

        // Add client and save the updated dietetic
        clientIds.add(client.get().getId());
        dieteticUser.setClientIds(clientIds);
        userRepository.save(dieteticUser);

        return "Client added successfully";
    }
}
