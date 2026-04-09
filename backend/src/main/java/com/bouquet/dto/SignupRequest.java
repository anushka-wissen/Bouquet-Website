package com.bouquet.dto;

import lombok.Data;

/**
 * SignupRequest - Payload required to create a new customer account
 */
@Data
public class SignupRequest {
    private String name;
    private String email;
    private String password;
}
