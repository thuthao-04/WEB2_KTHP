import React from "react";
import "../assets/styles/productCard.css";
export default function ProductCard({ product }) {
  if (!product) return null; 

  const { productName, price, category, imageUrl, description, status } = product;

  return (
    <div className="product-card">
      <div className="image-wrapper">
        {imageUrl && (
        <img
          src={`http://localhost:8080/${imageUrl.replace(/^\/+/, "")}`}
          alt={productName || "Sản phẩm"}
        />

        )}
        {category && <span className="badge-right">{category}</span>}
      </div>

      <div className="content">
        <div>
          <h3 className="title">{productName || "Tên sản phẩm"}</h3>
          <p className="desc">{description || "Không có mô tả"}</p>
        </div>

        <div className="footer-product-card">
          <span className="price">
            {price ? `${price.toLocaleString("vi-VN")} ₫` : "0 ₫"}
          </span>
          <span className={`status ${status ? "in-stock" : "out-stock"}`}>
            {status ? "Còn hàng" : "Hết hàng"}
          </span>
        </div>
      </div>
    </div>
  );
}
