import { useState, useEffect } from "react";
import {
  getCafeTables,
  getCafeTableById,
  createCafeTable,
  updateCafeTable,
  deleteCafeTable,
} from "../services/cafeTableService";

export default function useCafeTable() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTables();
  }, []);

  // Lấy tất cả bàn
  const fetchTables = async () => {
    try {
      setLoading(true);
      const data = await getCafeTables();
      setTables(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const addTable = async (newTable) => {
    try {
      const data = await createCafeTable(newTable);
      setTables((prev) => [...prev, data]);
    } catch (err) {
      setError(err);
    }
  };

  const editTable = async (id, updatedTable) => {
    try {
      const data = await updateCafeTable(id, updatedTable);
      setTables((prev) => prev.map((t) => (t.id === id ? data : t)));
    } catch (err) {
      setError(err);
    }
  };

  const removeTable = async (id) => {
    try {
      await deleteCafeTable(id);
      setTables((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err);
    }
  };

  // Lấy bàn theo ID
  const fetchTableById = async (id) => {
    try {
      return await getCafeTableById(id);
    } catch (err) {
      setError(err);
      return null;
    }
  };



  return {
    tables,
    loading,
    error,
    fetchTables,
    fetchTableById,
    addTable,
    editTable,
    removeTable,
  };
}
