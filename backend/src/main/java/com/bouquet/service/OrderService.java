package com.bouquet.service;

import com.bouquet.dto.CheckoutRequest;
import com.bouquet.entity.Bouquet;
import com.bouquet.entity.Order;
import com.bouquet.entity.OrderItem;
import com.bouquet.repository.BouquetRepository;
import com.bouquet.repository.CartItemRepository;
import com.bouquet.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final BouquetRepository bouquetRepository;
    private final CartItemRepository cartItemRepository;

    @Transactional
    public Order placeOrder(CheckoutRequest request) {
        Order order = new Order();
        order.setUserId(request.getUserId());
        order.setCustomerName(request.getCustomerName());
        order.setEmail(request.getEmail());
        order.setPhone(request.getPhone());
        order.setAddress(request.getAddress());

        List<OrderItem> orderItems = new ArrayList<>();
        for (CheckoutRequest.OrderItemRequest itemReq : request.getItems()) {
            Bouquet bouquet = bouquetRepository.findById(itemReq.getBouquetId())
                .orElseThrow(() -> new RuntimeException(
                    "Bouquet not found with ID: " + itemReq.getBouquetId()
                ));

            if (!bouquet.getAvailable()) {
                throw new RuntimeException("Bouquet '" + bouquet.getName() + "' is currently not available.");
            }

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setBouquet(bouquet);
            orderItem.setQuantity(itemReq.getQuantity());
            orderItems.add(orderItem);
        }

        order.setOrderItems(orderItems);
        Order savedOrder = orderRepository.save(order);

        // Clear the user's cart after successful order
        if (request.getUserId() != null) {
            cartItemRepository.deleteByUserId(request.getUserId());
        }

        return savedOrder;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Order not found with ID: " + id));
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    private static final java.util.Set<String> VALID_STATUSES =
        java.util.Set.of("PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED");

    public Order updateOrderStatus(Long id, String status) {
        if (!VALID_STATUSES.contains(status)) {
            throw new RuntimeException("Invalid status: " + status);
        }
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Order not found with ID: " + id));

        String current = order.getStatus();
        if ("DELIVERED".equals(current) || "CANCELLED".equals(current)) {
            throw new RuntimeException("Cannot change status of a " + current.toLowerCase() + " order.");
        }

        order.setStatus(status);
        return orderRepository.save(order);
    }

    public Order cancelOrder(Long id) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Order not found with ID: " + id));
        if (!"PROCESSING".equals(order.getStatus())) {
            throw new RuntimeException("Orders can only be cancelled while processing.");
        }
        order.setStatus("CANCELLED");
        return orderRepository.save(order);
    }
}
