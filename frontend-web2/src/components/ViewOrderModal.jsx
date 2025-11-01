import React, { useEffect, useState } from "react";
import { Modal, Button, Table, Spinner, Alert } from "react-bootstrap";
import useOrder from "../hooks/useOrder";
import useOrderItem from "../hooks/useOrderItem";

export default function ViewOrderModal({ show, onClose, table }) {
  const { fetchOrdersByTable } = useOrder();
  const { fetchItemsByOrder, items, loading, error } = useOrderItem();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (table && show) loadOrderData();
  }, [table, show]);

  const loadOrderData = async () => {
    const orders = await fetchOrdersByTable(table.id);
    if (orders && orders.length > 0) {
      const currentOrder = orders[0]; 
      setOrder(currentOrder);
      await fetchItemsByOrder(currentOrder.id);
    } else {
      setOrder(null);
    }
  };

  return (
    <Modal show={show} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Chi tiết Order của bàn {table?.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : error ? (
          <Alert variant="danger">Lỗi tải dữ liệu!</Alert>
        ) : !order ? (
          <p>Không tìm thấy order cho bàn này.</p>
        ) : (
          <>
            <h6>Trạng thái: {order.status}</h6>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Tên món</th>
                  <th>Số lượng</th>
                  <th>Giá</th>
                  <th>Tổng</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center">
                      Chưa có món nào được thêm.
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.productName}</td>
                      <td>{item.quantity}</td>
                      <td>{item.price}</td>
                      <td>{item.price * item.quantity}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Đóng
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
