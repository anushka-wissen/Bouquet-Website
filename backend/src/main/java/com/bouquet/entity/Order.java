package com.bouquet.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

/**
 * Order Entity — represents a customer's bouquet order.
 * 
 * Note: "Order" is a reserved word in SQL, so we name the table "orders"
 */
@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    // Primary key, auto-incremented
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Customer's full name
    @Column(name = "customer_name", nullable = false)
    private String customerName;

    // Customer's phone number
    @Column(nullable = false)
    private String phone;

    // Full delivery address
    @Column(nullable = false, columnDefinition = "TEXT")
    private String address;

    // How many bouquets they want
    @Column(nullable = false)
    private Integer quantity;

    // Status of the order: PENDING, CONFIRMED, COMPLETED, CANCELLED
    @Column(nullable = false)
    private String status;

    // The bouquet being ordered (Many orders can be for one bouquet)
    // EAGER means load the bouquet data immediately with the order
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "bouquet_id", nullable = false)
    private Bouquet bouquet;

    // When the order was placed
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    /**
     * @PrePersist runs automatically BEFORE the order is saved to the database.
     * It sets the created timestamp and default status.
     */
    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        if (this.status == null) {
            this.status = "PENDING";
        }
    }
}
