package com.bouquet;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the Crochet Bouquet Backend Application.
 * 
 * @SpringBootApplication combines three annotations:
 * - @Configuration: marks this as a config class
 * - @EnableAutoConfiguration: Spring Boot auto-configures everything for you
 * - @ComponentScan: scans this package for beans/components
 */
@SpringBootApplication
public class BouquetApplication {

    public static void main(String[] args) {
        // This line starts the entire Spring Boot application
        SpringApplication.run(BouquetApplication.class, args);
        System.out.println("✅ Bouquet Backend is running at http://localhost:8080");
    }
}
