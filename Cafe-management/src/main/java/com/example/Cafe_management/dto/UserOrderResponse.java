package com.example.Cafe_management.dto;

import java.util.List;

public class UserOrderResponse {
    private Long orderId;
    private String tableName;
    private String statusOrder;
    private List<OrderItemRequest> items;

    public UserOrderResponse(Long orderId, String tableName, String statusOrder, List<OrderItemRequest> items) {
        this.orderId = orderId;
        this.tableName = tableName;
        this.statusOrder = statusOrder;
        this.items = items;
    }

    // Getters và Setters
    public Long getOrderId() { return orderId; }
    public void setOrderId(Long orderId) { this.orderId = orderId; }

    public String getTableName() { return tableName; }
    public void setTableName(String tableName) { this.tableName = tableName; }

    public String getStatusOrder() { return statusOrder; }
    public void setStatusOrder(String statusOrder) { this.statusOrder = statusOrder; }

    public List<OrderItemRequest> getItems() { return items; }
    public void setItems(List<OrderItemRequest> items) { this.items = items; }
}
