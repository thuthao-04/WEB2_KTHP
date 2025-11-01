import React, { useState } from "react";
import { Modal, Form, Button, Alert, Row, Col } from "react-bootstrap";
import "../assets/styles/UserFormModal.css";
import { FaUser } from "react-icons/fa";
export default function UserFormModal({ show, onHide, form, setForm, onSubmit }) {
  const roles = ["ROOT", "ADMIN", "USER"];
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.fullName || !form.email) {
      setError("Vui lòng nhập đầy đủ họ tên và email.");
      return;
    }

    if (!form.id) {
      if (!form.password) {
        setError("Vui lòng nhập mật khẩu.");
        return;
      }
      if (form.password !== confirmPassword) {
        setError("Mật khẩu xác nhận không khớp.");
        return;
      }
    }

    setError("");
    onSubmit();
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="md"
      className="user-form-modal"
    >
       <Modal.Header closeButton>
        <Modal.Title className="fw-semibold d-flex align-items-center gap-2">
          <FaUser size={18} />
          {form.id ? "Chỉnh sửa người dùng" : "Thêm người dùng mới"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        {error && <Alert variant="danger">{error}</Alert>}

        <Row className="g-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label"> Nhập họ và tên</Form.Label>
              <Form.Control
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Le Thu Thao"
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Nhap dia chi email</Form.Label>
              <Form.Control
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="thuthao@gmail.com"
              />
            </Form.Group>
          </Col>

          {!form.id && (
            <>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="form-label">Nhập mật khẩu</Form.Label>
                  <Form.Control
                    type="password"
                    value={form.password || ""}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="*******"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="form-label">Xác nhận mật khẩu</Form.Label>
                  <Form.Control
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="*******"
                  />
                </Form.Group>
              </Col>
            </>
          )}

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Vai trò</Form.Label>
              <Form.Select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                {roles.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline-secondary" className="rounded-3 px-4" onClick={onHide}>
          Hủy
        </Button>
        <Button variant="primary" className="rounded-3 px-4" onClick={handleSubmit}>
          {form.id ? "Lưu thay đổi" : "Thêm mới"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
