import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import useProduct from "../hooks/useProduct";
import ProductCard from "../components/ProductCard";
import Header from "../layouts/header";
import Footer from "../layouts/footer";
import Sidebar from "../components/Sidebar";

function Product() {
  const { products, allProducts, loading, error, searchProducts } = useProduct();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") || "";

  useEffect(() => {
    searchProducts(searchTerm, selectedCategory);
  }, [searchTerm, selectedCategory]);

  if (loading) return <h1 align="center">Đang tải sản phẩm...</h1>;
  if (error) return <p align="center">Lỗi: {error.message}</p>;

  // Lấy categories từ allProducts để luôn hiển thị đầy đủ
  const categories = [ ...new Set(allProducts.map((p) => p.category))];

  return (
    <div>
      <Header />
      <div className="p-6" style={{ display: "flex", paddingBottom: "60px" }}>
        <Sidebar
          items={categories}
          selectedItem={selectedCategory}
          onSelectItem={setSelectedCategory}
        />

        <div style={{ flex: 1, paddingLeft: "20px" }}>
          <h2
            className="text-4xl font-extrabold text-center mt-10 mb-8 px-4 py-4 inline-block rounded-lg bg-amber-100 shadow-md"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#4b2e05",
              letterSpacing: "1px",
            }}
          >
            {searchTerm
              ? `Kết quả tìm kiếm cho: "${searchTerm}"`
              : "Danh sách sản phẩm"}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "24px",
            }}
          >
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p>Không tìm thấy sản phẩm phù hợp.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Product;

