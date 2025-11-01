import React, { useState, useEffect } from "react";
import { Spinner, Alert, Modal, Button } from "react-bootstrap";
import useOrder from "../hooks/useOrder";
import useOrderItem from "../hooks/useOrderItem";
import AdminOrderTable from "./AdminOrderTable";
import AdminOrderItemTable from "./AdminOrderItemTable";
import AdminOrderItemModal from "./AdminOrderItemModal";
import { getProducts } from "../services/productService";

export default function AdminOrderPage() {
  const {
    orders,
    loading: loadingOrders,
    error: errorOrders,
    removeOrder,
    changeOrderStatus 
  } = useOrder();

  const {
    items,
    loading: loadingItems,
    error: errorItems,
    fetchItemsByOrder,
    addItem,
    editItem,
    removeItem,
  } = useOrderItem();

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showItemsModal, setShowItemsModal] = useState(false); 
  const [showItemModal, setShowItemModal] = useState(false);  
  const [editingItem, setEditingItem] = useState(null);
  const [products, setProducts] = useState([]);

  // --- Load danh sách sản phẩm ---
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Lỗi khi tải danh sách sản phẩm:", error);
      }
    };
    loadProducts();
  }, []);


  const handleSelectOrder = async (order) => {
    setSelectedOrder(order);
    await fetchItemsByOrder(order.id);
    setShowItemsModal(true); 
  };

 
  const handleAddItem = () => {
    setEditingItem(null);
    setShowItemModal(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowItemModal(true);
  };

  const handleSaveItem = async (itemData) => {
    if (!selectedOrder) return;
    try {
      if (editingItem) {
        await editItem(editingItem.id, itemData);
      } else {
        await addItem(selectedOrder.id, itemData);
      }
      await fetchItemsByOrder(selectedOrder.id);
      setShowItemModal(false);
    } catch (error) {
      console.error("Lỗi khi lưu OrderItem:", error);
    }
  };

  return (
    <div>
      <h2>Quản lý Order</h2>

      {loadingOrders && <Spinner animation="border" />}
      {errorOrders && <Alert variant="danger">{errorOrders.message}</Alert>}

      <AdminOrderTable
        orders={orders}
        onSelectOrder={handleSelectOrder}
        onRemoveOrder={removeOrder}
         onChangeOrderStatus={changeOrderStatus} 
      />

    
      <Modal
        show={showItemsModal}
        onHide={() => setShowItemsModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
          <h5 >
            Danh sách món của đơn hàng #{selectedOrder?.id} - Bàn {selectedOrder?.tableId}
          </h5>

          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <AdminOrderItemTable
            items={items}
            loading={loadingItems}
            error={errorItems}
            onAdd={handleAddItem}
            onEdit={handleEditItem}
            onRemove={removeItem}
            
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowItemsModal(false)}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>

      <AdminOrderItemModal
        show={showItemModal}
        onHide={() => setShowItemModal(false)}
        editingItem={editingItem}
        onSubmit={handleSaveItem}
        products={products}
      />
    </div>
  );
}
