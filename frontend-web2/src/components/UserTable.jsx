import React, { useState } from "react";
import { Button, Spinner, Table, Badge } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import UserFormModal from "./UserFormModal";
import MyPagination from "./Pagination"; 
import "../assets/styles/UserTable.css";

export default function UserTable({ users, loading, error, onEdit, onDelete, onAdd }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    id: null,
    fullName: "",
    email: "",
    password: "",
    role: "USER",
  });
  const [pageData, setPageData] = useState([]);

  const handleOpen = (user = null) => {
    if (user) setForm(user);
    else setForm({ id: null, fullName: "", email: "", password: "", role: "USER" });
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (form.id) onEdit(form);
    else onAdd(form);
    setShowModal(false);
  };

  if (loading)
    return (
      <div className="text-center py-3">
        <Spinner animation="border" />
      </div>
    );

  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="user-table-container p-4 shadow-sm rounded bg-white">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="fw-semibold">Số người dùng</h5>
          <span className="text-muted small">Tổng số: {users.length}</span>
        </div>
        <Button
          style={{ backgroundColor: "#c48253", borderColor: "#c48253", color: "#fff" }}
          onClick={() => handleOpen()}>
          + Thêm người dùng
        </Button>
      </div>

      <Table hover responsive className="modern-table align-middle">
        <thead>
          <tr>
            <th>Người dùng</th>
            <th>Vai trò</th>
            <th>Email</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {pageData.map((u) => (
            <tr key={u.id}>
              <td className="d-flex align-items-center gap-2">
                <FaUserCircle size={32} color="#6c757d" />
                <div>
                  <div className="fw-semibold">{u.fullName}</div>
                  <small className="text-muted">ID: {u.id}</small>
                </div>
              </td>
              <td>
                <Badge
                  bg={u.role === "ADMIN" ? "primary" : u.role === "ROOT" ? "danger" : "secondary"}>
                  {u.role}
                </Badge>
              </td>
              <td>{u.email}</td>
              <td>
                <Button size="sm" variant="outline-warning" className="me-2" onClick={() => handleOpen(u)}>
                  Sửa
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => onDelete(u.id)}>
                  Xoá
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {users.length === 0 && (
        <div className="text-center py-4 text-muted">Chưa có người dùng nào.</div>
      )}

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-3">
        <MyPagination
          data={users}
          itemsPerPage={10} // 10 người dùng / trang
          onPageDataChange={setPageData}
        />
      </div>

      <UserFormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
