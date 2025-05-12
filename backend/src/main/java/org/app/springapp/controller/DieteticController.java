package org.app.springapp.controller;

import org.app.springapp.service.DieteticService;
import org.app.springapp.service.PersonService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/dietetic")
public class DieteticController {

    private final DieteticService dieteticService;

    public DieteticController(DieteticService dieteticService) {
        this.dieteticService = dieteticService;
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
}
