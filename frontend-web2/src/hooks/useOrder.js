import { useState, useEffect } from "react";
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
  getOrdersByTable,
  updateOrderStatus,
  moveOrderToAnotherTable,
} from "../services/orderService";

export default function useOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  // Lấy tất cả orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data || "Lỗi khi tải danh sách order");
    } finally {
      setLoading(false);
    }
  };

  //  Tạo order mới
  const addOrder = async (newOrder) => {
    try {
      const data = await createOrder(newOrder);
      setOrders((prev) => [...prev, data]);
      return data;
    } catch (err) {
      setError(err.response?.data || "Lỗi khi tạo order");
    }
  };

  // Cập nhật order
  const editOrder = async (id, updatedOrder) => {
    try {
      const data = await updateOrder(id, updatedOrder);
      setOrders((prev) => prev.map((o) => (o.id === id ? data : o)));
      return data;
    } catch (err) {
      setError(err.response?.data || "Lỗi khi cập nhật order");
    }
  };

  //  Xóa order
  const removeOrder = async (id) => {
    try {
      await deleteOrder(id);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (err) {
      setError(err.response?.data || "Lỗi khi xóa order");
    }
  };

  //  Lấy order theo ID
  const fetchOrderById = async (id) => {
    try {
      return await getOrderById(id);
    } catch (err) {
      setError(err.response?.data || "Không thể lấy order theo ID");
      return null;
    }
  };

  //  Lấy tat ca order theo bàn
  const fetchOrdersByTable = async (tableId) => {
    try {
      const data = await getOrdersByTable(tableId);
      return data;
    } catch (err) {
      setError(err.response?.data || "Không thể lấy order theo bàn");
      return [];
    }
  };

  //  Cập nhật trạng thái order
  const changeOrderStatus = async (id, status) => {
    setError(null);
    try {
      const updated = await updateOrderStatus(id, status);
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
      return updated;
    } catch (err) {
      setError(err.response?.data || "Lỗi khi cập nhật trạng thái order");
      return null;
    }
  };
  // Chuyển order sang bàn khác
  const moveOrder = async (orderId, fromTableId, toTableId) => {
  console.log(" Move order:", { orderId, fromTableId, toTableId });

  if (!orderId || !toTableId) {
    console.error(" Thiếu orderId hoặc toTableId khi chuyển bàn!");
    return null;
  }

  try {
    const res = await moveOrderToAnotherTable(orderId, fromTableId, toTableId);
    await fetchOrders(); // refresh lại danh sách
    return res;
  } catch (err) {
    console.error(" Move order error:", err.response?.data || err.message);
    setError(err.response?.data || err.message);
    return null;
  }
};



  return {
    orders,
    loading,
    error,
    fetchOrders,
    fetchOrderById,
    fetchOrdersByTable,
    addOrder,
    editOrder,
    removeOrder,
    changeOrderStatus,
    moveOrder,
  };
}
