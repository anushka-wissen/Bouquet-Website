package com.bouquet.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.List;

/**
 * CorsConfig — enables Cross-Origin Resource Sharing (CORS).
 * 
 * WHY WE NEED THIS:
 * The browser blocks requests from one website (Angular at localhost:4200)
 * to a different website (Spring Boot at localhost:8080) unless the server
 * explicitly allows it. This config tells the browser it's OK.
 */
@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration corsConfiguration = new CorsConfiguration();

        // Allow requests from the Angular frontend
        corsConfiguration.setAllowedOrigins(List.of("http://localhost:4200"));

        // Allow standard HTTP methods
        corsConfiguration.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));

        // Allow all headers (including our Authorization header)
        corsConfiguration.setAllowedHeaders(List.of("*"));

        // Allow cookies/credentials to be sent
        corsConfiguration.setAllowCredentials(true);

        // Apply this CORS config to ALL endpoints (/*)
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfiguration);

        return new CorsFilter(source);
    }
}
