import { Link, useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import "../assets/styles/header.css";
import { useState } from "react";

function Header() {
  const { user, isLoggedIn, logout } = useAuth();
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const trimmed = keyword.trim();
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/products"); // nếu không nhập gì, hiển thị tất cả
    }
  };

  return (
    <header className="header">
      <div className="logo">☕ Memory Cafe</div>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/products">Menu</Link>
        <Link to="/book-table">Đặt bàn</Link>
      </nav>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Tìm kiếm món, đồ uống..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button className="search-btn" onClick={handleSearch}>
          <FaSearch />
        </button>
      </div>

      <div className="auth-section">
        {!isLoggedIn ? (
          <>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
          </>
        ) : (
          <>
            <span>Xin chào, {user.fullName}</span>
            <button onClick={logout} className="logout-btn">
              Đăng xuất
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
