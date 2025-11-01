package com.example.Cafe_management.repositories;

import com.example.Cafe_management.models.CafeTable;
import jakarta.persistence.criteria.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CafeTableRepository extends JpaRepository<CafeTable, Long> {

}
