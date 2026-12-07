package com.jagograhak.cms.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;
import java.util.Set;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class JwtTokenProvider {

    @Value("${app.jwt.secret:}")
    private String secret;

    private Key key;

    private final long validity = 3600000; // 1 hour
    private final long refreshValidity = 86400000; // 1 day

    @PostConstruct
    void init() {
        if (secret != null && secret.getBytes(StandardCharsets.UTF_8).length >= 32) {
            key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        } else {
            // Fallback for local development when no secret is configured.
            key = Keys.secretKeyFor(SignatureAlgorithm.HS256);
        }
    }

    public String generateToken(String username, Set<String> roles) {
        return buildToken(username, roles, validity);
    }

    public String generateRefreshToken(String username, Set<String> roles) {
        return buildToken(username, roles, refreshValidity);
    }

    private String buildToken(String username, Set<String> roles, long ttl) {
        return Jwts.builder()
                .setSubject(username)
                .claim("roles", roles)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + ttl))
                .signWith(key)
                .compact();
    }

    public String getUsername(String token) {
        return parseClaims(token).getSubject();
    }

    public Set<String> getRoles(String token) {
        Claims claims = parseClaims(token);
        return Set.copyOf((java.util.List<String>) claims.get("roles"));
    }

    public boolean validate(String token) {
        try {
            parseClaims(token);
            return true;
        } catch (Exception ex) {
            return false;
        }
    }

    private Claims parseClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}


