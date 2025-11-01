import React from "react";
import { Modal, Button, Table, Image } from "react-bootstrap";

export default function CartModal({
  show,
  onClose,
  cartItems,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
}) {
  const totalAmount = cartItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <Modal show={show} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton className="bg-info text-white">
        <Modal.Title className="fw-bold">
          <i className="bi bi-cart3 me-2"></i>Sản phẩm của bạn
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="bg-light">
        {cartItems.length === 0 ? (
          <div className="text-center py-5 text-muted fs-5">
            <i className="bi bi-bag-dash fs-1 mb-3 d-block"></i>
            Giỏ hàng trống
          </div>
        ) : (
          <div className="table-responsive">
            <Table
              hover
              bordered
              className="align-middle bg-white rounded shadow-sm"
            >
              <thead className="table-primary">
                <tr>
                  <th style={{ width: "40%" }}>Sản phẩm</th>
                  <th style={{ width: "15%" }}>Giá</th>
                  <th style={{ width: "20%" }}>Số lượng</th>
                  <th style={{ width: "15%" }}>Thành tiền</th>
                  <th style={{ width: "10%" }}></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td className="d-flex align-items-center gap-2">
                      {item.image && (
                        <Image
                          src={`http://localhost:8080/${item.image.replace(
                            /^\/+/,
                            ""
                          )}`}
                          alt={item.productName}
                          rounded
                          style={{ width: 50, height: 50, objectFit: "cover" }}
                        />
                      )}
                      <span className="fw-semibold">{item.productName}</span>
                    </td>
                    <td>{item.price.toLocaleString()} vnd</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          onUpdateQty(item.id, parseInt(e.target.value))
                        }
                        className="form-control text-center mx-auto"
                        style={{ width: 70 }}
                      />
                    </td>
                    <td className="fw-bold text-success">
                      {(item.price * item.quantity).toLocaleString()} ₫
                    </td>
                    <td className="text-center">
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => onRemove(item.id)}
                      >
                        <i className="bi bi-trash"> Xoá</i>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Modal.Body>

      {cartItems.length > 0 && (
        <Modal.Footer className="bg-white d-flex justify-content-between align-items-center border-top">
          <div className="fs-5 fw-bold text-danger">
            Tổng cộng: {totalAmount.toLocaleString()} ₫
          </div>
          <div>
            <Button
              variant="outline-secondary"
              onClick={onClose}
              className="me-2"
            >
              <i className="bi bi-x-circle me-1"></i>Hủy
            </Button>
            <Button variant="success" onClick={onPlaceOrder}>
              <i className="bi bi-check-circle me-1"></i>Đặt bàn
            </Button>
          </div>
        </Modal.Footer>
      )}
    </Modal>
  );
}
