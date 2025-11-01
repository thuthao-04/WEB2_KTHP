import React from "react";
import "../assets/styles/CafeTableCard.css";    

const translateStatus = (status) => {
  const map = {
    AVAILABLE: "Trống",
    OCCUPIED: "Đang phục vụ",
    RESERVED: "Đã đặt trước",
    PAID: "Đã thanh toán",
    CANCELED: "Đã hủy",
  };
  return map[status?.toUpperCase()] || "Không xác định";
};

export default function CafeTableCard({ table, onSelect }) {
  const statusKey = table?.status?.toLowerCase() || "unknown";
  const statusVi = translateStatus(table?.status);

  return (
    <div
      className={`cafe-table-card ${statusKey}`}
      onClick={() => onSelect(table)}
    >
      <div className="cafe-table-status">{statusVi}</div>

      <div className="cafe-table-name">{table?.tableName || "Bàn ?"}</div>

      <div className="cafe-table-capacity">
        Số lượng : {table?.capacity ?? "?"} người
      </div>
    </div>
  );
}
