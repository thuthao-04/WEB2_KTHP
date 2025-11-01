package com.example.Cafe_management.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class OrderRequest {
    private Long tableId;
    private Long userId;
    private BigDecimal totalAmount;
    private String StatusOrder;
}
