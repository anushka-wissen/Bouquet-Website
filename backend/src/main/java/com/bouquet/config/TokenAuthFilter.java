package com.bouquet.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

/**
 * TokenAuthFilter — checks if a request has a valid admin token.
 * 
 * This filter runs for EVERY request (OncePerRequestFilter).
 * If the request has a valid "Authorization: Bearer <token>" header,
 * it marks the user as authenticated so they can access admin endpoints.
 */
public class TokenAuthFilter extends OncePerRequestFilter {

    // The valid admin token (loaded from application.properties)
    private final String adminToken;

    public TokenAuthFilter(String adminToken) {
        this.adminToken = adminToken;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        // Get the Authorization header from the incoming request
        String authHeader = request.getHeader("Authorization");

        // Check if it starts with "Bearer "
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7); // Remove "Bearer " prefix

            // Check if the token matches our secret admin token
            if (token.equals(adminToken)) {
                // Mark this request as authenticated with ADMIN role
                UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                        "admin",
                        null,
                        List.of(new SimpleGrantedAuthority("ROLE_ADMIN"))
                    );

                // Tell Spring Security this request is authenticated
                SecurityContextHolder.getContext().setAuthentication(authentication);
            }
        }

        // Continue to the next filter / controller
        filterChain.doFilter(request, response);
    }
}
