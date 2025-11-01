import React from "react";
import { FaUser, FaCoffee, FaTable, FaReceipt, FaChartLine } from "react-icons/fa";
import "../assets/styles/AdminSidebar.css";

export default function AdminSidebar({ activeTab, setActiveTab, isCollapsed }) {
  return (
    <div className={`admin-sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="admin-logo">
        <FaCoffee style={{ marginRight: "8px" }} />
        <span>Cafe Admin</span>
      </div>

      <ul>
         <li
          className={activeTab === "revenue" ? "active" : ""}
          onClick={() => setActiveTab("revenue")}
        >
          <FaChartLine /> Thống kê doanh thu
        </li>
        <li
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          <FaUser /> Quản lý người dùng
        </li>
        <li
          className={activeTab === "products" ? "active" : ""}
          onClick={() => setActiveTab("products")}
        >
          <FaCoffee /> Quản lý sản phẩm
        </li>
        <li
          className={activeTab === "tables" ? "active" : ""}
          onClick={() => setActiveTab("tables")}
        >
          <FaTable /> Quản lý bàn 
        </li>
        <li
          className={activeTab === "orders" ? "active" : ""}
          onClick={() => setActiveTab("orders")}
        >
          <FaReceipt /> Quản lý Order
        </li>
      </ul>
    </div>
  );
}
