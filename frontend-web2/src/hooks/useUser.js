// src/hooks/useUser.js
import { useState, useEffect } from "react";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../services/userService";

export default function useUser() {
  const [users, setUsers] = useState([]);        // danh sách user
  const [selectedUser, setSelectedUser] = useState(null); // user đang chọn
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 Lấy tất cả user
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Không thể tải danh sách người dùng");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Lấy user theo ID
  const fetchUserById = async (id) => {
    setLoading(true);
    try {
      const data = await getUserById(id);
      setSelectedUser(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(`Không thể tải thông tin người dùng ID = ${id}`);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Thêm user mới
  const addUser = async (user) => {
    setLoading(true);
    try {
      const newUser = await createUser(user);
      setUsers((prev) => [...prev, newUser]);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Không thể thêm người dùng");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Cập nhật user
  const editUser = async (id, user) => {
    setLoading(true);
    try {
      const updated = await updateUser(id, user);
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? updated : u))
      );
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Không thể cập nhật người dùng");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Xóa user
  const removeUser = async (id) => {
    setLoading(true);
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Không thể xóa người dùng");
    } finally {
      setLoading(false);
    }
  };

  // Tự động tải danh sách khi hook được mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    selectedUser,
    loading,
    error,
    fetchUsers,
    fetchUserById,
    addUser,
    editUser,
    removeUser,
  };
}
