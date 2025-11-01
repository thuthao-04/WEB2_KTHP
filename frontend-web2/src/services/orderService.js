import API from "./api";

export const getOrders = async () => {
  const res = await API.get("/api/orders");
  return res.data;
};

export const getOrderById = async (id) => {
  const res = await API.get(`/api/orders/${id}`);
  return res.data;
};

export const createOrder = async (order) => {
  const res = await API.post("/api/orders", order);
  return res.data;
};


export const updateOrder = async (id, order) => {
  const res = await API.put(`/api/orders/${id}`, order);
  return res.data;
};

export const deleteOrder = async (id) => {
  const res = await API.delete(`/api/orders/${id}`);
  return res.data;
};

// Lấy tat ca order theo bàn
export const getOrdersByTable = async (tableId) => {
  const res = await API.get(`/api/orders/table/${tableId}`);
  return res.data;
};

// Cập nhật trạng thái order
export const updateOrderStatus = async (id, status) => {
  const res = await API.put(`/api/orders/${id}/status`, { status: status });
  return res.data;
};


// Chuyển order sang bàn khác
export const moveOrderToAnotherTable = async (orderId, fromTableId, toTableId) => {
  const res = await API.put(`/api/orders/${orderId}/move-table`, {
    fromTableId,
    toTableId,
  });
  return res.data;
};


