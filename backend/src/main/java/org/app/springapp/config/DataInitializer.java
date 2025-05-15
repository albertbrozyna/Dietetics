package org.app.springapp.config;

import org.app.springapp.model.Person;
import org.app.springapp.service.PersonService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class  DataInitializer implements CommandLineRunner {
    private final PersonService personService;

    DataInitializer(PersonService personService){
        this.personService = personService;
    }

    @Override
    public void run(String... args) throws Exception {

        if(personService.countRecords() == 0){
            Person person1 = Person.fromRegistrationData("Jakub","Bak", LocalDate.now(),"Female","bakjakub@gmail.com","Client","bb");
            Person person2 = Person.fromRegistrationData("Albert","Brozyna", LocalDate.now(),"Male","brozynaalbert@gmail.com","Dietetic","bb");
            Person person3 = Person.fromRegistrationData("Rafal","Szkopik", LocalDate.now(),"Male","szkopikrafal@gmail.com","Client","bb");

            personService.savePerson(person1);
            personService.savePerson(person2);
            personService.savePerson(person3);

            System.out.println("Sample data initialized.");
        }
    }
}
