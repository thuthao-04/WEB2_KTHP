import API from "./api";

export const getOrderItems = async () => {
  const res = await API.get("/api/order-items");
  return res.data;
};

export const getOrderItemsByOrder = async (orderId) => {
  const res = await API.get(`/api/order/${orderId}/items`);
  return res.data;
};  

// Thêm item vào order
export const addItemToOrder = async (orderId, item) => {
  const res = await API.post(`/api/orders/${orderId}/items`, item);
  return res.data;
};

export const updateOrderItem = async (id, updatedItem) => {
  const res = await API.put(`/api/order-items/${id}`, updatedItem);
  return res.data;
};

export const removeOrderItem = async (id) => {
  const res = await API.delete(`/api/order-items/${id}`);
  return res.data;
};
