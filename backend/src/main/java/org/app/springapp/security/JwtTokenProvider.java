package org.app.springapp.security;

import io.jsonwebtoken.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.Date;

@Component
public class JwtTokenProvider {

    // Klucz sekretu JWT (najlepiej przechowywany w pliku konfiguracyjnym lub zmiennej środowiskowej)
    @Value("${app.jwt.secret}")
    private String jwtSecret;

    // Czas ważności tokenu w milisekundach
    @Value("${app.jwt.expirationMs}")
    private int jwtExpirationInMs;

    // Generowanie tokenu JWT
    public String generateToken(String email) {
        return Jwts.builder()
                .setSubject(email) // Zapisanie adresu e-mail w subjekcie
                .setIssuedAt(new Date()) // Data wystawienia tokenu
                .setExpiration(new Date((new Date()).getTime() + jwtExpirationInMs)) // Ustalenie daty wygaśnięcia
                .signWith(SignatureAlgorithm.HS512, jwtSecret) // Podpisanie tokenu
                .compact();
    }

    // Walidacja tokenu JWT
    public boolean validateToken(String token) {
        try {
            Jwts.parser()
                    .setSigningKey(jwtSecret) // Ustawienie sekretu
                    .parseClaimsJws(token); // Próba rozkodowania tokenu
            return true;
        } catch (SignatureException ex) {
            System.out.println("Invalid JWT signature");
        } catch (MalformedJwtException ex) {
            System.out.println("Invalid JWT token");
        } catch (ExpiredJwtException ex) {
            System.out.println("Expired JWT token");
        } catch (UnsupportedJwtException ex) {
            System.out.println("Unsupported JWT token");
        } catch (IllegalArgumentException ex) {
            System.out.println("JWT claims string is empty");
        }
        return false;
    }

    // Pobieranie adresu e-mail z tokenu
    public String getEmailFromToken(String token) {
        Claims claims = Jwts.parser()
                .setSigningKey(jwtSecret)
                .parseClaimsJws(token)
                .getBody();
        return claims.getSubject();
    }
}
