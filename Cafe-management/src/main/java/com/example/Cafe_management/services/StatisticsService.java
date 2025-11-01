    package com.example.Cafe_management.services;

    import java.math.BigDecimal;
    import java.time.LocalDate;
    import java.util.ArrayList;
    import java.util.Comparator;
    import java.util.List;
    import java.util.Map;
    import java.util.stream.Collectors;

    import org.springframework.stereotype.Service;

import com.example.Cafe_management.dto.DailyStatsDTO;
import com.example.Cafe_management.models.Order;
import com.example.Cafe_management.repositories.OrderRepository;

    @Service
    public class StatisticsService {

        private final OrderRepository orderRepository;

        public StatisticsService(OrderRepository orderRepository) {
            this.orderRepository = orderRepository;
        }

        public List<DailyStatsDTO> getDailyStats() {
            List<Order> orders = orderRepository.findAll();

            // Nhóm order theo ngày
            Map<LocalDate, List<Order>> ordersByDate = orders.stream()
                    .collect(Collectors.groupingBy(o -> o.getOrderTime().toLocalDate()));

            List<DailyStatsDTO> stats = new ArrayList<>();

            for (Map.Entry<LocalDate, List<Order>> entry : ordersByDate.entrySet()) {
                LocalDate date = entry.getKey();
                List<Order> dailyOrders = entry.getValue();

                // Tính tổng doanh thu
                BigDecimal totalRevenue = dailyOrders.stream()
                        .map(Order::getTotalAmount)
                        .reduce(BigDecimal.ZERO, BigDecimal::add);

                // Tính tổng số khách
                int totalCustomers = dailyOrders.size();
                stats.add(new DailyStatsDTO(date, totalCustomers, totalRevenue));
            }
            stats.sort(Comparator.comparing(DailyStatsDTO::getDate));
            return stats;
        }
    }
