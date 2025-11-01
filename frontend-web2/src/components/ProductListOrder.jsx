import React, { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { Button } from "react-bootstrap";
import "../assets/styles/ProductListOrder.css";

export default function ProductListOrder({ products: propProducts = [], onAdd }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (propProducts.length > 0) {
      setProducts(propProducts);
      setLoading(false);
    } else {
      loadProducts();
    }
  }, [propProducts]);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error("Lỗi tải sản phẩm:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center text-muted">Đang tải sản phẩm...</p>;

  return (
    <div className="p-3">
      {products.length === 0 ? (
        <p className="text-center text-muted">Không có sản phẩm nào.</p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {products.map((p) => (
            <div className="card shadow-sm p-3" key={p.id}>
              <div className="d-flex align-items-center product-card-layout">
                <img
                  src={`http://localhost:8080/${p.imageUrl.replace(/^\/+/, "")}`}
                  alt={p.productName}
                  className="product-img me-3"
                />
                <div className="product-name flex-grow-1">{p.productName}</div>
                <div className="product-price">{p.price.toLocaleString()} ₫</div>
                <div className={`product-status ${p.status ? "in-stock" : "out-stock"}`}>
                  {p.status ? "Còn hàng" : "Hết hàng"}
                </div>
                <div className="product-action">
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => onAdd(p)}
                    disabled={!p.status}
                  >
                    Thêm vào giỏ
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
