import React, { useState, useEffect } from "react";
import { Modal, Form, Button, Alert, Row, Col } from "react-bootstrap";
import { FaChair } from "react-icons/fa";
import "../assets/styles/ProductFormModal.css";

export default function AdminTableFormModal({ show, onHide, form, setForm, onSubmit }) {
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.tableName.trim()) {
      setError("Vui lòng nhập tên bàn.");
      return;
    }
    if (!form.capacity || isNaN(form.capacity) || Number(form.capacity) <= 0) {
      setError("Sức chứa phải là số lớn hơn 0.");
      return;
    }

    setError("");
    onSubmit(); 
  };

  useEffect(() => {
    if (show) setError("");
  }, [show]);

  return (
    <Modal show={show} onHide={onHide} centered size="md" className="product-form-modal">
      <Modal.Header closeButton>
        <Modal.Title className="fw-semibold d-flex align-items-center gap-2">
          <FaChair size={18} />
          {form?.id ? "Chỉnh sửa bàn" : "Thêm bàn mới"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        {error && <Alert variant="danger">{error}</Alert>}
        <Row className="g-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Tên bàn</Form.Label>
              <Form.Control
                type="text"
                value={form.tableName}
                onChange={(e) => setForm({ ...form, tableName: e.target.value })}
                placeholder="B05"
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Sức chứa</Form.Label>
              <Form.Control
                type="number"
                value={form.capacity}
                onChange={(e) =>
                  setForm({ ...form, capacity: Number(e.target.value) })
                }
                placeholder="4"
              />
            </Form.Group>
          </Col>
        </Row>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline-secondary" className="rounded-3 px-4" onClick={onHide}>
          Hủy
        </Button>
        <Button
          style={{ backgroundColor: "#c48253", borderColor: "#c48253" }}
          className="rounded-3 px-4 text-white"
          onClick={handleSubmit}
        >
          {form?.id ? "Lưu thay đổi" : "Thêm mới"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
