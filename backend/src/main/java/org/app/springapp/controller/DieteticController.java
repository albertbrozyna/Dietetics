package org.app.springapp.controller;

import ch.qos.logback.core.net.server.Client;
import lombok.RequiredArgsConstructor;
import org.app.springapp.dto.client.ClientInfo;
import org.app.springapp.dto.dietitian.DietitianUserResponse;
import org.app.springapp.dto.dietitian.DietitianUserResponse;
import org.app.springapp.model.User;
import org.app.springapp.service.DieteticService;
import org.app.springapp.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dietetic")
@RequiredArgsConstructor
public class DieteticController {
    private final DieteticService dieteticService;
    private final UserService userService;

    @GetMapping("/clients")
    public ResponseEntity<List<DietitianUserResponse>> getClients(@RequestParam String dietitianId) {
        List<DietitianUserResponse> clients = dieteticService.getClientsByDietitianId(dietitianId);
        return ResponseEntity.status(HttpStatus.OK).body(clients);
    }

    @GetMapping("/users")
    public List<User> getAllPersons() {
        return userService.getAllUsers();
    }

    @PostMapping("/deleteall")
    public ResponseEntity<String> deleteAll() {
        userService.deleteAllPersons();
        return ResponseEntity.status(HttpStatus.OK).body("All persons deleted successfully");
    }

    @PostMapping("/addclient")
    public ResponseEntity<String>addClient(@RequestParam String dieteticId,@RequestParam String clientEmail){
        String result = dieteticService.addClient(dieteticId,clientEmail);


        return switch (result) {
            case "Client added successfully" -> ResponseEntity.status(HttpStatus.CREATED).body(result);
            case "Client already added" -> ResponseEntity.status(HttpStatus.CONFLICT).body(result);
            case "Dietetic id is not correct", "Client not found", "Dietetic can not add yourself to list","Dietetic can not add another dietetic" ->
                    ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
            default -> ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Unexpected error");
        };
    }

    @GetMapping("/clientinfo")
    public ResponseEntity<ClientInfo> getClientInfo(@RequestParam String dieteticId, @RequestParam String clientId){
        return ResponseEntity.status(HttpStatus.OK).body(dieteticService.getClientInfo(dieteticId,clientId));
    }

    @DeleteMapping("/delete")
    public ResponseEntity<List<DietitianUserResponse>> deleteClient(@RequestParam String dietitianId, @RequestParam String clientId){
        System.out.println("Endpont hitted");
        return ResponseEntity.status(HttpStatus.OK).body(dieteticService.deleteClientById(dietitianId,clientId));
    }
}
