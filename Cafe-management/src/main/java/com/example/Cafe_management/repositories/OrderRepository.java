package com.example.Cafe_management.repositories;


import com.example.Cafe_management.models.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByTable_Id(Long tableId);

    @Query("SELECT DATE(o.orderTime) as date, COUNT(o.id) as totalOrders, SUM(o.totalAmount) as totalRevenue " +
            "FROM Order o " +
            "WHERE o.statusOrder = 'PAID' " +
            "GROUP BY DATE(o.orderTime) " +
            "ORDER BY DATE(o.orderTime)")
    List<Object[]> getDailyRevenueReport();

    @Query("SELECT DATE(o.orderTime) as date, COUNT(o.id) as totalGuests " +
            "FROM Order o " +
            "WHERE o.statusOrder = 'PAID' " +
            "GROUP BY DATE(o.orderTime) " +
            "ORDER BY DATE(o.orderTime)")
    List<Object[]> getDailyGuestCount();

}
