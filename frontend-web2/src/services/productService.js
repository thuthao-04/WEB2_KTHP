import API from "./api";

export const getProducts = async () => {
  const res = await API.get("/api/products");
  return res.data;
};

export const getProductById = async (id) => {
  const res = await API.get(`/api/products/${id}`);
  return res.data;
};

export const createProduct = async (product) => {
  const res = await API.post("/api/products", product);
  return res.data;
};

export const updateProduct = async (id, product) => {
  const res = await API.put(`/api/products/${id}`, product);
  return res.data;
};

export const deleteProduct = async (id) => {
  const res = await API.delete(`/api/products/${id}`);
  return res.data;
};
