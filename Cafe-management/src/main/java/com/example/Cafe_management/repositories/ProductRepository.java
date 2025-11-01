package com.example.Cafe_management.repositories;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Cafe_management.models.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
}
