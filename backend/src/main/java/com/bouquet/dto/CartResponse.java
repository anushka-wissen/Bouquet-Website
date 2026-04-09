package com.bouquet.dto;

import com.bouquet.entity.Bouquet;
import com.bouquet.entity.CartItem;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CartResponse {
    private Long id;
    private Long userId;
    private Long bouquetId;
    private Integer quantity;
    
    // Additional bouquet details for the UI cart
    private String bouquetName;
    private BigDecimal bouquetPrice;
    private String bouquetImageUrl;

    public CartResponse(CartItem item, Bouquet bouquet) {
        this.id = item.getId();
        this.userId = item.getUserId();
        this.bouquetId = item.getBouquetId();
        this.quantity = item.getQuantity();

        if (bouquet != null) {
            this.bouquetName = bouquet.getName();
            this.bouquetPrice = bouquet.getPrice();
            this.bouquetImageUrl = bouquet.getImageUrl();
        }
    }
}
