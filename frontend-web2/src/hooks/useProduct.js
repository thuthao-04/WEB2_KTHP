import { useEffect, useState } from "react";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";

function normalizeString(str = "") {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d");
}

export default function useProduct() {
  const [allProducts, setAllProducts] = useState([]); // giữ tất cả sản phẩm gốc
  const [products, setProducts] = useState([]);       // sản phẩm đã lọc
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setAllProducts(data);      // lưu gốc
      setProducts(data);         // ban đầu hiển thị tất cả
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const searchProducts = (keyword = "", category = "All") => {
    let filtered = [...allProducts]; // lọc từ allProducts

    const normalizedKeyword = normalizeString(keyword.trim());

    if (normalizedKeyword) {
      filtered = filtered.filter((p) =>
        normalizeString(p.productName).includes(normalizedKeyword)
      );
    }

    if (category !== "All") {
      filtered = filtered.filter(
        (p) => normalizeString(p.category) === normalizeString(category)
      );
    }

    setProducts(filtered);
  };

  const addProduct = async (newProduct) => {
    try {
      const data = await createProduct(newProduct);
      setAllProducts((prev) => [...prev, data]);
      setProducts((prev) => [...prev, data]);
    } catch (err) {
      setError(err);
    }
  };

  const editProduct = async (id, updatedProduct) => {
    try {
      const data = await updateProduct(id, updatedProduct);
      setAllProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
      setProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const removeProduct = async (id) => {
    try {
      await deleteProduct(id);
      setAllProducts((prev) => prev.filter((p) => p.id !== id));
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err);
    }
  };

  const fetchProductById = async (id) => {
    try {
      return await getProductById(id);
    } catch (err) {
      setError(err);
      return null;
    }
  };

  return {
    products,
    allProducts,
    loading,
    error,
    fetchProducts,
    searchProducts,
    fetchProductById,
    addProduct,
    editProduct,
    removeProduct,
  };
}
