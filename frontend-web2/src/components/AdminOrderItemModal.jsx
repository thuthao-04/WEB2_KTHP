import React, { useState, useEffect } from "react";
import { Modal, Form, Button } from "react-bootstrap";

export default function AdminOrderItemModal({ show, onHide, editingItem, onSubmit, products }) {
  const [form, setForm] = useState({ productId: "", quantity: 1 });

  useEffect(() => {
    if (editingItem) {
      setForm({
        productId: editingItem.product?.id || "",
        quantity: editingItem.quantity,
      });
    } else {
      setForm({ productId: "", quantity: 1 });
    }
  }, [editingItem]);

  const handleSubmit = () => {
    if (!form.productId) {
      alert("Vui lòng chọn món!");
      return;
    }
    onSubmit({
      productId: form.productId,
      quantity: form.quantity,
    });
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>
          {editingItem ? "Sửa số lượng món" : "Thêm món mới"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          {editingItem ? (
            <Form.Group className="mb-2">
              <Form.Label>Tên món</Form.Label>
              <Form.Control
                type="text"
                value={editingItem.product?.productName || ""}
                readOnly
                plaintext
              />
            </Form.Group>
          ) : (
            <Form.Group className="mb-2">
              <Form.Label>Chọn món</Form.Label>
              <Form.Select
                value={form.productId}
                onChange={(e) =>
                  setForm({ ...form, productId: Number(e.target.value) })
                }
              >
                <option value="">-- Chọn món --</option>
                {products?.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.productName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          )}

          <Form.Group className="mb-2">
            <Form.Label>Số lượng</Form.Label>
            <Form.Control
              type="number"
              min="1"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: Number(e.target.value) })
              }
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Hủy
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Lưu
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
