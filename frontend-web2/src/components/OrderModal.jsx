import React, { useState, useEffect } from "react";
import { Modal, Button } from "react-bootstrap";
import { BsCart3 } from "react-icons/bs";
import { createOrder } from "../services/orderService";
import { addItemToOrder } from "../services/orderItemService";
import ProductListOrder from "./ProductListOrder";
import CartModal from "./CartModal";
import useProduct from "../hooks/useProduct";

export default function OrderModal({ show, onClose, table, userId, onSuccess }) {
  const [cartByTable, setCartByTable] = useState({});
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { products, loading, searchProducts } = useProduct();

  const currentCart = cartByTable[table.id] || [];

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      searchProducts(searchTerm);
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  const handleAddToCart = (product) => {
    setCartByTable((prev) => {
      const current = prev[table.id] || [];
      const exist = current.find((i) => i.id === product.id);
      const updated = exist
        ? current.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...current, { ...product, quantity: 1 }];
      return { ...prev, [table.id]: updated };
    });
  };

  const handleUpdateQty = (id, qty) => {
    setCartByTable((prev) => ({
      ...prev,
      [table.id]: prev[table.id].map((i) =>
        i.id === id ? { ...i, quantity: qty } : i
      ),
    }));
  };

  const handleRemoveItem = (id) => {
    setCartByTable((prev) => ({
      ...prev,
      [table.id]: prev[table.id].filter((i) => i.id !== id),
    }));
  };

  const handlePlaceOrder = async () => {
    if (currentCart.length === 0) return alert("Vui lòng chọn món!");

    const totalAmount = currentCart.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );

    try {
      const newOrder = await createOrder({
        tableId: table.id,
        userId,
        totalAmount,
        statusOrder: "PENDING",
      });

      for (const item of currentCart) {
        await addItemToOrder(newOrder.id, {
          productId: item.id,
          quantity: item.quantity,
        });
      }

      setShowCart(false);
      setCartByTable((prev) => ({ ...prev, [table.id]: [] }));
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Lỗi khi đặt bàn:", error);
    }
  };

  const handleOpenCart = () => {
    setShowCart(true);
    onClose();
  };

  return (
    <>
      <Modal show={show} onHide={onClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Số bàn: {table?.tableName}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
            <h5
              className="fw-bold m-0"
              style={{
                color: "#4b2e05",
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.4rem",
              }}
            >
              Danh sách sản phẩm
            </h5>

            <div className="d-flex align-items-center gap-2 flex-grow-1 justify-content-center">
              <input
                type="text"
                className="form-control"
                placeholder="Tìm kiếm món ăn..."
                style={{ maxWidth: "300px" }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button
                variant="primary"
                onClick={() => searchProducts(searchTerm)}
                style={{ whiteSpace: "nowrap" }}
              >
                Tìm kiếm
              </Button>
            </div>

            <div>
              <Button variant="outline-info" onClick={handleOpenCart}>
                <BsCart3 /> Giỏ hàng ({currentCart.length})
              </Button>
            </div>
          </div>

          {loading ? (
            <p className="text-center">Đang tải sản phẩm...</p>
          ) : (
            <ProductListOrder products={products} onAdd={handleAddToCart} />
          )}
        </Modal.Body>
      </Modal>

      <CartModal
        show={showCart}
        onClose={() => setShowCart(false)}
        cartItems={currentCart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />
    </>
  );
}
