package com.example.Cafe_management.dto;

import com.example.Cafe_management.models.CafeTable;

public class TableStatusRequest {
        private CafeTable.TableStatus status;
        public CafeTable.TableStatus getStatus() { return status; }
        public void setStatus(CafeTable.TableStatus status) { this.status = status; }
    }

