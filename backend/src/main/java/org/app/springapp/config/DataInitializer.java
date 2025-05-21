package org.app.springapp.config;

import lombok.RequiredArgsConstructor;
import org.app.springapp.model.User;
import org.app.springapp.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class  DataInitializer implements CommandLineRunner {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {

        //TODO Delete if needed
        userService.deleteAllPersons();

        if(userService.countRecords() == 0){
            User person1 = new User("Jakub","Bak", LocalDate.of(2002, 4, 30),"Female","bakjakub@gmail.com","Client",  passwordEncoder.encode("bb"));
            User person2 = new User("Albert","Brozyna", LocalDate.of(2005, 7, 30),"Male","brozynaalbert@gmail.com","Dietetic", passwordEncoder.encode("bb"));
            User person3 = new User("Rafal","Szkopik", LocalDate.now(),"Male","szkopikrafal@gmail.com","Client", passwordEncoder.encode("bb"));
            User person4 = new User("Zbyszek","Ciszek", LocalDate.now(),"Male","zb@gmail.com","Client", passwordEncoder.encode("bb"));

            userService.saveUser(person1);
            userService.saveUser(person2);
            userService.saveUser(person3);
            userService.saveUser(person4);
            person2.assignClientToDietitian(person1.getId());

            userService.updateUser(person2);

            person2.assignClientToDietitian(person3.getId());

            userService.updateUser(person2);

            System.out.println("Sample data initialized.");
        }
    }
}
