package com.bouquet.config;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

/**
 * SecurityConfig — defines which API endpoints are public and which require admin login.
 * 
 * Security Rules:
 * - PUBLIC: GET /api/bouquets (list bouquets), GET /api/bouquets/{id} (view one), POST /api/orders (place order), POST /api/auth/login
 * - ADMIN ONLY: POST /api/bouquets (add), DELETE /api/bouquets/{id} (delete), GET /api/orders (view all)
 */
@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    // The admin token from application.properties
    @Value("${admin.token}")
    private String adminToken;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            // Disable CSRF (not needed for REST APIs — Angular handles this differently)
            .csrf(csrf -> csrf.disable())

            // Don't use HTTP sessions — each request must authenticate itself with the token
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            // Define which requests need authentication
            .authorizeHttpRequests(auth -> auth
                // Anyone can view bouquets
                .requestMatchers(HttpMethod.GET, "/api/bouquets/**").permitAll()

                // Anyone can place an order
                .requestMatchers(HttpMethod.POST, "/api/orders").permitAll()

                // Customer order endpoints
                .requestMatchers(HttpMethod.GET, "/api/orders/user/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/orders/{id}").permitAll()
                .requestMatchers(HttpMethod.PATCH, "/api/orders/{id}/cancel").permitAll()

                // Customer profile endpoints
                .requestMatchers("/api/users/**").permitAll()

                // Anyone can try to log in
                .requestMatchers("/api/auth/**").permitAll()

                // Customer Cart APIs
                .requestMatchers("/api/cart/**").permitAll()

                // Everything else requires being authenticated (admin only)
                .anyRequest().authenticated()
            )

            // Add our custom token filter before Spring's default auth filter
            .addFilterBefore(
                new TokenAuthFilter(adminToken),
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}
