import { useState, useEffect } from "react";
import {
  getOrderItems,
  getOrderItemsByOrder,
  addItemToOrder,
  updateOrderItem,
  removeOrderItem,
} from "../services/orderItemService";

export default function useOrderItem() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await getOrderItems();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchItemsByOrder = async (orderId) => {
    try {
      const data = await getOrderItemsByOrder(orderId);
      setItems(Array.isArray(data) ? data : []);
      return data;
    } catch (err) {
      setError(err);
      return [];
    }
  };


  const addItem = async (orderId, newItem) => {
    try {
      const data = await addItemToOrder(orderId, newItem);
      setItems((prev) => [...prev, data]);
      return data;
    } catch (err) {
      setError(err);
      return null;
    }
  };

  const editItem = async (itemId, updatedItem) => {
    try {
      const data = await updateOrderItem(itemId, updatedItem);
      setItems((prev) => prev.map((i) => (i.id === itemId ? data : i)));
      return data;
    } catch (err) {
      setError(err);
      return null;
    }
  };

  const removeItem = async (itemId) => {
    try {
      await removeOrderItem(itemId);
      setItems((prev) => prev.filter((i) => i.id !== itemId));
    } catch (err) {
      setError(err);
    }
  };

  return {
    items,
    loading,
    error,
    fetchItems,
    fetchItemsByOrder,
    addItem,
    editItem,
    removeItem,
  };
}
