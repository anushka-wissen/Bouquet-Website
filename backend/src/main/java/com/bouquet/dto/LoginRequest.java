package com.bouquet.dto;

import lombok.Data;

/**
 * LoginRequest — the data we expect when someone tries to log in as admin.
 * 
 * DTO = Data Transfer Object
 * It's a simple class used to receive data from the frontend.
 */
@Data
public class LoginRequest {
    // Admin username (e.g., "admin")
    private String username;
    
    // Customer email (e.g., "john@example.com")
    private String email;

    // Password for both admin or customer
    private String password;
}
