package com.bouquet.controller;

import com.bouquet.dto.CartRequest;
import com.bouquet.dto.CartResponse;
import com.bouquet.entity.Bouquet;
import com.bouquet.entity.CartItem;
import com.bouquet.repository.BouquetRepository;
import com.bouquet.repository.CartItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class CartController {

    private final CartItemRepository cartItemRepository;
    private final BouquetRepository bouquetRepository;

    @GetMapping
    public ResponseEntity<List<CartResponse>> getCartItems(@RequestParam Long userId) {
        List<CartItem> items = cartItemRepository.findByUserId(userId);
        
        List<CartResponse> response = items.stream().map(item -> {
            Bouquet bouquet = bouquetRepository.findById(item.getBouquetId()).orElse(null);
            return new CartResponse(item, bouquet);
        }).collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody CartRequest request) {
        CartItem item = cartItemRepository.findByUserIdAndBouquetId(request.getUserId(), request.getBouquetId())
            .orElse(new CartItem());
        
        if (item.getId() == null) {
            item.setUserId(request.getUserId());
            item.setBouquetId(request.getBouquetId());
            item.setQuantity(request.getQuantity() != null ? request.getQuantity() : 1);
        } else {
            item.setQuantity(item.getQuantity() + (request.getQuantity() != null ? request.getQuantity() : 1));
        }

        cartItemRepository.save(item);
        return ResponseEntity.ok(Map.of("message", "Item added to cart"));
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateCartItem(@RequestBody CartRequest request) {
        CartItem item = cartItemRepository.findByUserIdAndBouquetId(request.getUserId(), request.getBouquetId())
            .orElse(null);
        
        if (item == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Item not found in cart"));
        }

        if (request.getQuantity() != null && request.getQuantity() > 0) {
            item.setQuantity(request.getQuantity());
            cartItemRepository.save(item);
        } else {
            cartItemRepository.delete(item);
        }

        return ResponseEntity.ok(Map.of("message", "Cart updated"));
    }

    @DeleteMapping("/remove")
    @Transactional
    public ResponseEntity<?> removeCartItem(@RequestParam Long userId, @RequestParam Long bouquetId) {
        cartItemRepository.deleteByUserIdAndBouquetId(userId, bouquetId);
        return ResponseEntity.ok(Map.of("message", "Item removed from cart"));
    }
}
