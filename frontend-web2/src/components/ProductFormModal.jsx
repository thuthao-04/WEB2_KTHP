import React, { useState, useEffect } from "react";
import { Modal, Form, Button, Alert, Row, Col } from "react-bootstrap";
import { FaBox } from "react-icons/fa";
import "../assets/styles/ProductFormModal.css";

export default function ProductFormModal({ show, onHide, form, setForm, onSubmit }) {
  const [error, setError] = useState("");

  useEffect(() => {
    if (show) setError("");
  }, [show]);

  const handleSubmit = () => {
    if (!form.productName || !form.price) {
      setError("Vui lòng nhập tên sản phẩm và giá.");
      return;
    }
    if (isNaN(form.price) || Number(form.price) <= 0) {
      setError("Giá sản phẩm phải là số lớn hơn 0.");
      return;
    }

    setError("");
    onSubmit(form);
  };

  return (
    <Modal show={show} onHide={onHide} centered size="md" className="product-form-modal">
      <Modal.Header closeButton>
        <Modal.Title className="fw-semibold d-flex align-items-center gap-2">
          <FaBox size={18} />
          {form?.id ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        {error && <Alert variant="danger">{error}</Alert>}

        <Row className="g-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Tên sản phẩm</Form.Label>
              <Form.Control
                type="text"
                value={form?.productName || ""}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
                placeholder="Cà phê sữa"
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Giá</Form.Label>
              <Form.Control
                type="number"
                value={form?.price || ""}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                placeholder="50000"
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Mô tả</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={form?.description || ""}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Mô tả sản phẩm..."
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">URL hình ảnh</Form.Label>
              <Form.Control
                type="text"
                value={form?.imageUrl || ""}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Select
                  value={form?.category || ""}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                  <option value="Cà phê">Cà phê</option>
                  <option value="Trà sữa">Trà sữa</option>
                  <option value="Trà ">Trà </option>
                  <option value="Bánh ngọt">Bánh ngọt</option>
                  <option value="Đồ ăn nhẹ">Đồ ăn nhẹ</option>
                  <option value="Nước ép">Nước ép</option>
                  <option value="Sinh tố">Sinh tố</option>
                  <option value="Đồ uống khác">Đồ uống khác</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="form-label">Trạng thái</Form.Label>
              <Form.Select
                value={form?.status ? "Còn hàng" : "Hết hàng"}
                onChange={(e) => setForm({ ...form, status: e.target.value === "Còn hàng" })}
              >
                <option value="Còn hàng">Còn hàng</option>
                <option value="Hết hàng">Hết hàng</option>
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
          {form?.id ? "Lưu thay đổi" : "Thêm mới"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
