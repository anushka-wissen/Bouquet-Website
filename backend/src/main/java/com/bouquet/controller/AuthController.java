package com.bouquet.controller;

import com.bouquet.dto.LoginRequest;
import com.bouquet.dto.SignupRequest;
import com.bouquet.entity.User;
import com.bouquet.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * AuthController — handles admin login.
 * 
 * This is a simple credential check.
 * If credentials match, we return a token that Angular uses for future requests.
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class AuthController {
    
    private final UserRepository userRepository;

    // Read values from application.properties
    @Value("${admin.username}")
    private String adminUsername;

    @Value("${admin.password}")
    private String adminPassword;

    @Value("${admin.token}")
    private String adminToken;

    /**
     * POST /api/auth/login
     * Accepts username + password, returns a token if correct.
     * 
     * Example request body:
     * { "username": "admin", "password": "admin123" }
     * 
     * Example success response:
     * { "token": "bouquet-admin-secret-token-2024" }
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        
        // Use email if provided, otherwise fallback to username (for backward compatibility)
        String requestIdentifier = loginRequest.getEmail() != null ? loginRequest.getEmail() : loginRequest.getUsername();
        
        // 1. Admin Fallback (from properties)
        if (adminUsername.equals(requestIdentifier) && adminPassword.equals(loginRequest.getPassword())) {
            return ResponseEntity.ok(Map.of(
                "token", adminToken,
                "role", "admin",
                "message", "Login successful"
            ));
        }

        // 2. Admin direct match (from prompt requirements)
        if ("admin@wissen.com".equals(requestIdentifier) && "admin123".equals(loginRequest.getPassword())) {
            return ResponseEntity.ok(Map.of(
                "token", adminToken,
                "role", "admin",
                "message", "Login successful"
            ));
        }

        // 3. Customer Check
        User user = userRepository.findByEmail(requestIdentifier).orElse(null);
        if (user != null && user.getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.ok(Map.of(
                "role", "customer",
                "userId", user.getId(),
                "name", user.getName(),
                "message", "Login successful"
            ));
        }

        // Credentials don't match — return 401 Unauthorized
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body(Map.of("error", "Invalid email or password"));
    }

    /**
     * POST /api/auth/signup
     * Creates a new customer account
     */
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", "Email is already registered"));
        }

        User newUser = new User();
        newUser.setName(request.getName());
        newUser.setEmail(request.getEmail());
        newUser.setPassword(request.getPassword()); // Storing plain text as requested

        userRepository.save(newUser);

        return ResponseEntity.ok(Map.of(
            "message", "Account created successfully"
        ));
    }
}
