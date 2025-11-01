import React, { useEffect, useState } from "react";
import useProduct from "../hooks/useProduct";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom"; 

function ProductSeller() {
  const { fetchProductById } = useProduct();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const ids = [1, 2, 3, 4, 5, 6, 7, 8];
        const results = await Promise.all(ids.map(id => fetchProductById(id)));
        setProducts(results.filter(p => p));
      } catch (err) {
        console.error("Lỗi khi lấy sản phẩm:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) return <h2 align="center">Đang tải sản phẩm...</h2>;

  return (
    <div className="p-4 " > 
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 mt-4">
            <h2 className="h4 fw-bold text-dark mb-2 mb-md-0" style={{ fontFamily: "'Playfair Display', serif" }}>
                Best Sellers Product
            </h2>
           <button
                onClick={() => navigate("/products")}
                className="btn btn-sm text-white"
                style={{
                    backgroundColor: "#6f4e37", 
                    marginRight: "30px",         
                    borderRadius: "0.5rem",      
                    transition: "transform 0.2s, box-shadow 0.2s" 
                }}>
                Xem tất cả sản phẩm →
                </button>
            </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "40px",
                }}
              >
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              
            </div>
  );
}

export default ProductSeller;
