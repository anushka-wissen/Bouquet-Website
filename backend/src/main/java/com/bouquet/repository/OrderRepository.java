package com.bouquet.repository;

import com.bouquet.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * OrderRepository — handles all database operations for Order.
 * 
 * Spring auto-generates all standard CRUD operations.
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // Get orders sorted by most recent first
    List<Order> findAllByOrderByCreatedAtDesc();

    // Find orders by status (e.g., "PENDING")
    List<Order> findByStatus(String status);
}
