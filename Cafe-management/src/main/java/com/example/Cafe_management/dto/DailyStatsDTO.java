package com.example.Cafe_management.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class DailyStatsDTO {

    private LocalDate date;
    private int totalCustomers;
    private BigDecimal totalRevenue;

  
    public DailyStatsDTO(LocalDate date, int totalCustomers, BigDecimal totalRevenue) {
        this.date = date;
        this.totalCustomers = totalCustomers;
        this.totalRevenue = totalRevenue;
    }

    // Getters và Setters
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public int getTotalCustomers() { return totalCustomers; }
    public void setTotalCustomers(int totalCustomers) { this.totalCustomers = totalCustomers; }

    public BigDecimal getTotalRevenue() { return totalRevenue; }
    public void setTotalRevenue(BigDecimal totalRevenue) { this.totalRevenue = totalRevenue; }
}
