package com.bouquet.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;

/**
 * Bouquet Entity — represents a crochet bouquet product in the database.
 * 
 * @Entity tells JPA this class maps to a database table
 * @Table(name = "bouquets") names the table in PostgreSQL
 * @Data (Lombok) auto-generates getters, setters, equals, hashCode, toString
 */
@Entity
@Table(name = "bouquets")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Bouquet {

    // Primary key, auto-incremented by PostgreSQL
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Name of the bouquet (required, max 255 chars)
    @Column(nullable = false)
    private String name;

    // Longer description of the bouquet
    @Column(columnDefinition = "TEXT")
    private String description;

    // Price with decimal precision (e.g., 29.99)
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    // URL link to the bouquet image
    @Column(name = "image_url")
    private String imageUrl;

    // Whether this bouquet is available for ordering (default: true)
    @Column(nullable = false)
    private Boolean available = true;
}
