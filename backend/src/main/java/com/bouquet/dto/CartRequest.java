package com.bouquet.dto;

import lombok.Data;

@Data
public class CartRequest {
    private Long userId;
    private Long bouquetId;
    private Integer quantity; // Use for update, or adding increment
}
