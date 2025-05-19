package org.app.springapp.dto.user;


public record UserLoginResponse (
     String message,
     String token,
     String name,
     String email
){ }
