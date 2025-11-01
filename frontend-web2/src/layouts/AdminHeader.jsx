import React from "react";
import { FaUserCircle, FaSignOutAlt, FaBars } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import "../assets/styles/AdminHeader.css";

export default function AdminHeader({ onToggleSidebar }) {
  const { user, isLoggedIn, logout } = useAuth();

  return (
    <header className="admin-header">
      <div className="header-left">
        <FaBars className="menu-icon" onClick={onToggleSidebar} />
        <h4 className="header-title">☕ Cafe Quản Trị</h4>
      </div>

      <div className="header-right">
        {isLoggedIn && (
          <>
            <div className="user-info">
              <FaUserCircle className="user-icon" />
              <span className="user-name">
                Xin chào, {user?.fullName || "Admin"}
              </span>
            </div>

            <button onClick={logout} className="logout-btn">
              <FaSignOutAlt /> Đăng xuất
            </button>
          </>
        )}
      </div>
    </header>
  );
}
