package com.bouquet.service;

import com.bouquet.dto.OrderRequest;
import com.bouquet.entity.Bouquet;
import com.bouquet.entity.Order;
import com.bouquet.repository.BouquetRepository;
import com.bouquet.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * OrderService — handles the business logic for orders.
 * Validates the request, looks up the bouquet, and saves the order.
 */
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final BouquetRepository bouquetRepository;

    /**
     * Place a new order from a customer.
     * 
     * @param orderRequest — contains customer details and chosen bouquet ID
     * @return the saved Order object
     */
    public Order placeOrder(OrderRequest orderRequest) {
        // Step 1: Look up the bouquet the customer chose
        Bouquet bouquet = bouquetRepository.findById(orderRequest.getBouquetId())
            .orElseThrow(() -> new RuntimeException(
                "Bouquet not found with ID: " + orderRequest.getBouquetId()
            ));

        // Step 2: Check if the bouquet is still available
        if (!bouquet.getAvailable()) {
            throw new RuntimeException("This bouquet is currently not available.");
        }

        // Step 3: Build the Order object
        Order order = new Order();
        order.setCustomerName(orderRequest.getCustomerName());
        order.setPhone(orderRequest.getPhone());
        order.setAddress(orderRequest.getAddress());
        order.setQuantity(orderRequest.getQuantity());
        order.setBouquet(bouquet);
        // status and createdAt are set automatically in @PrePersist

        // Step 4: Save and return the order
        return orderRepository.save(order);
    }

    /**
     * Get all orders — sorted newest first (for admin panel)
     */
    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    /**
     * Update order status (admin can mark as CONFIRMED, COMPLETED, etc.)
     */
    public Order updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Order not found with ID: " + id));
        order.setStatus(status);
        return orderRepository.save(order);
    }
}
