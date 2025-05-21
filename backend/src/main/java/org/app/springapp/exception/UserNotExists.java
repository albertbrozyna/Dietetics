package org.app.springapp.exception;

public class UserNotExists extends RuntimeException {
    public UserNotExists(String message) {
        super(message);
    }
}
