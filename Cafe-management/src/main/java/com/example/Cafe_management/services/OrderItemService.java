package com.example.Cafe_management.services;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.Cafe_management.models.Order;
import com.example.Cafe_management.models.OrderItem;
import com.example.Cafe_management.models.Product;
import com.example.Cafe_management.repositories.OrderItemRepository;
import com.example.Cafe_management.repositories.OrderRepository;
import com.example.Cafe_management.repositories.ProductRepository;

@Service
public class OrderItemService {

    private final OrderItemRepository itemRepository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderItemService(OrderItemRepository itemRepository,
                            OrderRepository orderRepository,
                            ProductRepository productRepository) {
        this.itemRepository = itemRepository;
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    public List<OrderItem> getAllItems() {
        return itemRepository.findAll();
    }

    public List<OrderItem> getItemsByOrder(Long orderId) {
        return itemRepository.findByOrderId(orderId);
    }
    // Lấy tất cả món user đã order
    public List<OrderItem> getItemsByUser(Long userId) {
        return itemRepository.findAllByUserId(userId);
    }

    @Transactional
    public OrderItem addItemToOrder(Long orderId, Long productId, Integer quantity) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        OrderItem item = new OrderItem();
        item.setOrder(order);
        item.setProduct(product);
        item.setQuantity(quantity);
        item.setPrice(product.getPrice()); // BigDecimal

        OrderItem saved = itemRepository.save(item);

        // Cập nhật tổng đơn hàng
        order.addOrderItem(saved); // note: addOrderItem tính lại tổng
        orderRepository.save(order);

        return saved;
    }

    @Transactional
    public OrderItem updateItem(Long itemId, Long newProductId, Integer newQuantity) {
        OrderItem item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("OrderItem not found"));

        boolean changed = false;

        if (newProductId != null && (item.getProduct() == null || !item.getProduct().getId().equals(newProductId))) {
            Product newProduct = productRepository.findById(newProductId)
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            item.setProduct(newProduct);
            // update price to current product price
            item.setPrice(newProduct.getPrice());
            changed = true;
        }

        if (newQuantity != null && !newQuantity.equals(item.getQuantity())) {
            item.setQuantity(newQuantity);
            changed = true;
        }

        if (changed) {
            item = itemRepository.save(item);
            // cập nhật tổng của order
            Order order = item.getOrder();
            if (order != null) {
                order.calculateTotalAmount();
                orderRepository.save(order);
            }
        }

        return item;
    }

    @Transactional
    public void removeItem(Long id) {
        OrderItem item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("OrderItem not found"));
        Order order = item.getOrder();

        if (order != null) {
            order.getOrderItems().remove(item); 
        }

        itemRepository.delete(item); // Xóa bản ghi khỏi DB

        if (order != null) {
            order.calculateTotalAmount();
            orderRepository.save(order);
        }
    }

}
