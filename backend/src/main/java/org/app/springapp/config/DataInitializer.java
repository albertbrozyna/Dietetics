package org.app.springapp.config;

import org.app.springapp.model.Person;
import org.app.springapp.service.PersonService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;

@Component
public class  DataInitializer implements CommandLineRunner {
    private final PersonService personService;

    DataInitializer(PersonService personService){
        this.personService = personService;
    }

    @Override
    public void run(String... args) throws Exception {

        //TODO Delete if needed
        personService.deleteAllPersons();

        if(personService.countRecords() == 0){
            Person person1 = new Person("Jakub","Bak", LocalDate.of(2002, 4, 30),"Female","bakjakub@gmail.com","Client","bb");
            Person person2 = new Person("Albert","Brozyna", LocalDate.now(),"Male","brozynaalbert@gmail.com","Dietetic","bb");
            Person person3 = new Person("Rafal","Szkopik", LocalDate.now(),"Male","szkopikrafal@gmail.com","Client","bb");

            personService.savePerson(person1);
            personService.savePerson(person2);
            personService.savePerson(person3);

            person2.assignClientToDietician(person1.getId());

            personService.updatePerson(person2);

            System.out.println("Sample data initialized.");
        }
    }
}
