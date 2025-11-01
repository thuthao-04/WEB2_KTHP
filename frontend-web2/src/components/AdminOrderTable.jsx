import React, { useState } from "react";
import { Table, Button, Badge, Spinner, Card } from "react-bootstrap";
import MyPagination from "./Pagination"; 
import "../assets/styles/OrderTable.css";

export default function AdminOrderTable({
  orders = [],
  loading,
  error,
  onSelectOrder,
  onRemoveOrder,
  onChangeOrderStatus,
}) {
  const [pageData, setPageData] = useState([]);
  const statusOrderPriority = ["PENDING", "SERVED", "PAID", "CANCELED"];

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const totalItems = orders.reduce(
    (sum, o) => sum + (o.orderItems?.reduce((s, i) => s + i.quantity, 0) || 0),
    0
  );

  const statusOptions = [
    { value: "PENDING", label: "Chờ phục vụ" },
    { value: "SERVED", label: "Đang phục vụ" },
    { value: "PAID", label: "Đã thanh toán" },
    { value: "CANCELED", label: "Đã huỷ" },
  ];
  const sortedOrders = [...orders].sort(
  (a, b) =>
    statusOrderPriority.indexOf(a.statusOrder) -
    statusOrderPriority.indexOf(b.statusOrder)
  );
  if (loading)
    return (
      <div className="text-center py-3">
        <Spinner animation="border" />
      </div>
    );

  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="order-dashboard p-4">
      <Card className="shadow-sm order-card-container">
        <Card.Body>
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <div>
              <h5 className="fw-semibold">Quản lý đơn hàng</h5>
              <div className="d-flex gap-3 mt-2 flex-wrap">
                <Badge bg="secondary">Tổng đơn: {totalOrders}</Badge>
                <Badge bg="info">Tổng sản phẩm: {totalItems}</Badge>
                <Badge bg="success">
                  Doanh thu: {totalRevenue.toLocaleString()} đ
                </Badge>
              </div>
            </div>
          </div>

          {/* Bảng dữ liệu */}
          <Table borderless hover responsive className="align-middle order-table mb-0">
            <thead className="table-header">
              <tr>
                <th>#</th>
                <th>Tên khách hàng</th>
                <th>Bàn</th>
                <th>Số lượng SP</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((order, index) => (
                <tr key={order.id}>
                  <td>{index + 1}</td>
                  <td>{order.user?.fullName || "—"}</td>
                  <td>{order.tableId || "—"}</td>
                  <td>
                    {order.orderItems?.reduce((sum, item) => sum + item.quantity, 0) || 0}
                  </td>
                  <td>{new Date(order.orderTime).toLocaleDateString("vi-VN")}</td>
                  <td>{order.totalAmount?.toLocaleString()} đ</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={order.statusOrder}
                      onChange={async (e) => {
                        const newStatus = e.target.value;
                        if (onChangeOrderStatus) {
                          await onChangeOrderStatus(order.id, newStatus);
                        }
                      }}
                    >
                      {statusOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-info"
                      className="me-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectOrder(order);
                      }}
                    >
                      Xem
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveOrder(order.id);
                      }}
                    >
                      Xóa
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {orders.length === 0 && (
            <div className="text-center py-4 text-muted">Chưa có đơn hàng nào.</div>
          )}

          {/* Pagination */}
          <div className="d-flex justify-content-center mt-3">
            <MyPagination
              data={sortedOrders}
              itemsPerPage={10} 
              onPageDataChange={setPageData}
            />
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
