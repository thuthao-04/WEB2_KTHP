import React from "react";
import { Table, Button, Spinner, Alert, Badge, Card } from "react-bootstrap";
import "../assets/styles/AdminOrderItemTable.css"; 

export default function AdminOrderItemTable({ items, loading, error, onAdd, onEdit, onRemove }) {
  const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <div className="order-item-section p-3">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
            <div>
              <h5 className="fw-semibold mb-1 text-dark">Chi tiết món trong Order</h5>
              <Badge bg="secondary" className="me-2">Số món: {items.length}</Badge>
              <Badge bg="success">
                Tổng tiền: {totalAmount.toLocaleString()} đ
              </Badge>
            </div>
            <Button
              variant="primary"
              className="btn-add-item"
              onClick={onAdd}
            >
              + Thêm món
            </Button>
          </div>

          {loading && (
            <div className="text-center py-2">
              <Spinner animation="border" />
            </div>
          )}
          {error && (
            <Alert variant="danger" className="mt-2">
              {error.message}
            </Alert>
          )}

          <Table hover responsive className="align-middle order-item-table mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Tên món</th>
                <th>Số lượng</th>
                <th>Giá</th>
                <th>Tổng tiền</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-3">
                    Chưa có món nào trong order này.
                  </td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold text-dark">{item.product.productName}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price.toLocaleString()} đ</td>
                    <td className="text-grey">
                      {(item.quantity * item.price).toLocaleString()} đ
                    </td>
                    <td>
                      <Button
                        size="sm"
                        variant="outline-warning"
                        className="me-2"
                        onClick={() => onEdit(item)}
                      >
                        Sửa
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => onRemove(item.id)}
                      >
                        Xóa
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
    </div>
  );
}
