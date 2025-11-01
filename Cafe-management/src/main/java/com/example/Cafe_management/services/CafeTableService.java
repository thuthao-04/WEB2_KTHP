package com.example.Cafe_management.services;

import com.example.Cafe_management.models.CafeTable;
import com.example.Cafe_management.repositories.CafeTableRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CafeTableService {

    private final CafeTableRepository tableRepository;

    public CafeTableService(CafeTableRepository tableRepository) {
        this.tableRepository = tableRepository;
    }

    public List<CafeTable> getAllTables() {
        return tableRepository.findAll();
    }

    public Optional<CafeTable> getTableById(Long id) {
        return tableRepository.findById(id);
    }

    public CafeTable createTable(CafeTable table) {
        return tableRepository.save(table);
    }

    public CafeTable updateTable(Long id, CafeTable newTable) {
        return tableRepository.findById(id)
                .map(t -> {
                    t.setTableName(newTable.getTableName());
                    t.setCapacity(newTable.getCapacity());
                    t.setReservedAt(newTable.getReservedAt());
                    return tableRepository.save(t);
                })
                .orElseThrow(() -> new RuntimeException("Table not found"));
    }

    public void deleteTable(Long id) {
        tableRepository.deleteById(id);
    }


}
