package com.example.Cafe_management.services;

import com.example.Cafe_management.models.CafeTable;
import com.example.Cafe_management.models.Order;
import com.example.Cafe_management.repositories.CafeTableRepository;
import com.example.Cafe_management.repositories.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CafeTableRepository tableRepository;

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public List<Order> getOrdersByTable(Long tableId) {
        return orderRepository.findByTable_Id(tableId);
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }

    @Transactional
    public Order createOrder(Order order) {
        if (order.getOrderTime() == null) {
            order.setOrderTime(LocalDateTime.now());
        }

        // Đồng bộ trạng thái bàn theo trạng thái order
        updateTableStatusByOrder(order.getTable(), order.getStatusOrder());

        return orderRepository.save(order);
    }
    // Cap nhat order
    @Transactional
    public Order updateOrder(Long id, Order orderDetails) {
        Order existingOrder = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id " + id));

        if (orderDetails.getTable() != null)
            existingOrder.setTable(orderDetails.getTable());

        if (orderDetails.getTotalAmount() != null)
            existingOrder.setTotalAmount(orderDetails.getTotalAmount());

        if (orderDetails.getStatusOrder() != null)
            existingOrder.setStatusOrder(orderDetails.getStatusOrder());

        if (orderDetails.getOrderTime() != null)
            existingOrder.setOrderTime(orderDetails.getOrderTime());

        // Đồng bộ trạng thái bàn theo trạng thái order
        updateTableStatusByOrder(existingOrder.getTable(), existingOrder.getStatusOrder());

        return orderRepository.save(existingOrder);
    }


    @Transactional
    public Order updateOrderStatus(Long orderId, Order.StatusOrder newStatus) {
        Order existingOrder = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        existingOrder.setStatusOrder(newStatus);
        if (newStatus == Order.StatusOrder.PAID) {
            existingOrder.setPaidAt(LocalDateTime.now());
        }

        // Đồng bộ trạng thái bàn theo trạng thái order
        updateTableStatusByOrder(existingOrder.getTable(), newStatus);

        return orderRepository.save(existingOrder);
    }

    private void updateTableStatusByOrder(CafeTable table, Order.StatusOrder orderStatus) {
        if (table == null) return;

        switch (orderStatus) {
            case PENDING:
                table.setStatus(CafeTable.TableStatus.RESERVED);
                table.setReservedAt(LocalDateTime.now());
                break;
            case SERVED:
                table.setStatus(CafeTable.TableStatus.OCCUPIED);
                break;
            case PAID:
            case CANCELED:
                table.setStatus(CafeTable.TableStatus.AVAILABLE);
                table.setReservedAt(null);
                break;
        }

        tableRepository.save(table);
    }
    // Di chuyen order sang ban khac
    @Transactional
    public Order moveOrderToAnotherTable(Long orderId, Long toTableId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id " + orderId));

        CafeTable currentTable = order.getTable();
        CafeTable newTable = tableRepository.findById(toTableId)
                .orElseThrow(() -> new RuntimeException("Target table not found with id " + toTableId));

        if (newTable.getStatus() != CafeTable.TableStatus.AVAILABLE) {
            throw new RuntimeException("Target table is not available for transfer");
        }

        currentTable.setStatus(CafeTable.TableStatus.AVAILABLE);
        currentTable.setReservedAt(null);
        tableRepository.save(currentTable);

        order.setTable(newTable);
        orderRepository.save(order);
        updateTableStatusByOrder(newTable, order.getStatusOrder());

        return order;
    }



}





