import React, { useState, useEffect } from "react";
import { Card, Row, Col, Button, Spinner, Alert, Modal, Form } from "react-bootstrap";
import CafeTableCard from "../components/CafeTableCard";
import AdminTableFormModal from "../components/AdminTableFormModal";
import useOrder from "../hooks/useOrder";
import useCafeTable from "../hooks/useCafeTable";

export default function AdminTable() {
  const { tables, loading, error, fetchTables, addTable, editTable, removeTable } = useCafeTable();
  const { moveOrder, fetchOrdersByTable, fetchOrders } = useOrder();

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ id: null, tableName: "", capacity: 1 });
  const [showMoveModal, setShowMoveModal] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [toTableId, setToTableId] = useState("");
  const [moveError, setMoveError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    fetchTables();
  }, []);

  const handleOpen = (table = null) => {
    if (table) setForm(table);
    else setForm({ id: null, tableName: "", capacity: 1 });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    try {
      if (form.id) await editTable(form);
      else await addTable(form);
      await fetchTables(); 
      setShowModal(false);
    } catch (err) {
      console.error("Error saving table:", err);
    } finally {
      setIsProcessing(false);
    }
  };

 const handleDelete = async (id) => {
  setIsProcessing(true);
  try {
    await removeTable(id);  
    await fetchTables();   
  } catch (err) {
    console.error("Error deleting table:", err);
  } finally {
    setIsProcessing(false);
  }
};


  const handleMoveOpen = (table) => {
    setSelectedTable(table);
    setToTableId("");
    setMoveError(null);
    setShowMoveModal(true);
  };

  const handleMoveSubmit = async () => {
    if (!toTableId) {
      setMoveError("Vui lòng chọn bàn đích!");
      return;
    }

    setIsProcessing(true);
    try {
      const orders = await fetchOrdersByTable(selectedTable.id);
      const currentOrder = orders.find((o) => o.statusOrder === "PENDING" || o.statusOrder === "SERVED");

      if (!currentOrder) {
        setMoveError("Không tìm thấy order đang hoạt động ở bàn này!");
        return;
      }

      await moveOrder(currentOrder.id, selectedTable.id, Number(toTableId));

      await fetchTables();
      await fetchOrders();

      setShowMoveModal(false);
      setMoveError(null);
    } catch (err) {
      console.error("Move error:", err);
      setMoveError(err.message || "Lỗi khi chuyển bàn.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading || isProcessing)
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
        <div className="mt-2 text-muted small">Đang tải dữ liệu...</div>
      </div>
    );

  if (error) return <Alert variant="danger">{error}</Alert>;

  const availableTables = tables.filter((t) => t.status === "AVAILABLE");

  return (
    <div className="p-4 shadow-sm rounded bg-white">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="fw-semibold">Quản lý bàn</h5>
          <span className="text-muted small">Tổng số bàn: {tables.length}</span>
        </div>
        <Button
          style={{ backgroundColor: "#c48253", borderColor: "#c48253", color: "#fff" }}
          onClick={() => handleOpen()}
        >
          + Thêm bàn
        </Button>
      </div>

      <Row className="g-3">
        {tables.length === 0 && <p className="text-muted">Chưa có bàn nào.</p>}
        {tables.map((table) => {
        const hasActiveOrder = table.orders?.some(
          (o) => o.statusOrder === "PENDING" || o.statusOrder === "SERVED"
        );

        return (
          <Col key={table.id} xs={12} sm={6} md={4} lg={3}>
            <Card className="h-100 border-0 shadow-sm">
              <CafeTableCard table={table} />
              <Card.Body className="d-flex justify-content-center gap-2 mt-2">
                <Button size="sm" variant="outline-warning" onClick={() => handleOpen(table)}>
                  Sửa
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => handleDelete(table.id)}>
                  Xóa
                </Button>
                <Button
                  size="sm"
                  variant="outline-primary"
                  disabled={!hasActiveOrder} 
                  onClick={() => handleMoveOpen(table)}
                >
                  Chuyển bàn
                </Button>
              </Card.Body>
            </Card>
          </Col>
        );
      })}
      </Row>

      {/* Form thêm/sửa bàn */}
      <AdminTableFormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
      />

      {/* Modal chuyển bàn */}
      <Modal show={showMoveModal} onHide={() => setShowMoveModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Chuyển bàn</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {moveError && <Alert variant="danger">{moveError}</Alert>}
          <Form.Group>
            <Form.Label>Chọn bàn trống để chuyển đến:</Form.Label>
            <Form.Select value={toTableId} onChange={(e) => setToTableId(e.target.value)}>
              <option value="">-- Chọn bàn --</option>
              {availableTables.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.tableName} (sức chứa: {t.capacity})
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowMoveModal(false)}>
            Hủy
          </Button>
          <Button
            variant="primary"
            style={{ backgroundColor: "#c48253", borderColor: "#c48253" }}
            onClick={handleMoveSubmit}
            disabled={!toTableId}
          >
            Xác nhận chuyển
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
