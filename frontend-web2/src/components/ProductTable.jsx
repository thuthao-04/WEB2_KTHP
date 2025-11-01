import React, { useState } from "react";
import { Table, Button, Image, Spinner, Badge, Card } from "react-bootstrap";
import ProductFormModal from "../components/ProductFormModal";
import MyPagination from "./Pagination"; 
import "../assets/styles/ProductTable.css";

export default function ProductTable({ products, loading, error, onEdit, onDelete, onAdd }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState();
  const [pageData, setPageData] = useState([]);

  const handleOpen = (product = null) => {
    if (product) {
      setForm(product);
    } else {
      setForm({
        productName: "",
        price: "",
        description: "",
        imageUrl: "",
        category: "",
        status: true,
      });
    }
    setShowModal(true);
  };

  const handleSubmit = (formData) => {
    if (formData.id) onEdit(formData);
    else onAdd(formData);
    setShowModal(false);
  };

  if (loading)
    return (
      <div className="text-center py-3">
        <Spinner animation="border" />
      </div>
    );

  if (error) return <p className="text-danger">{error}</p>;

  const totalProducts = products.length;
  const inStock = products.filter((p) => p.status === true).length;
  const outOfStock = products.filter((p) => p.status === false).length;

  return (
    <div className="product-dashboard p-4">
      <Card className="shadow-sm product-card-container">
        <Card.Body>
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <div>
              <h5 className="fw-semibold">Quản lý sản phẩm</h5>
              <div className="d-flex gap-3 mt-2 flex-wrap">
                <Badge bg="secondary">Tổng sản phẩm: {totalProducts}</Badge>
                <Badge bg="success">Còn hàng: {inStock}</Badge>
                <Badge bg="danger">Hết hàng: {outOfStock}</Badge>
              </div>
            </div>
            <Button
              style={{
                backgroundColor: "#c48253",
                borderColor: "#c48253",
                color: "#fff",
                marginTop: "10px",
              }}
              onClick={() => handleOpen()}
            >
              + Thêm sản phẩm
            </Button>
          </div>

          {/* Bảng dữ liệu */}
          <Table borderless hover responsive className="align-middle product-table mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Hình ảnh</th>
                <th>Tên sản phẩm</th>
                <th>Giá</th>
                <th>Mô tả</th>
                <th>Phân loại</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((p, index) => (
                <tr key={p.id}>
                  <td>{index + 1}</td>
                  <td>
                    {p.imageUrl ? (
                      <Image
                        src={`http://localhost:8080/${p.imageUrl.replace(/^\/+/, "")}`}
                        thumbnail
                        style={{ width: "80px", height: "80px", objectFit: "cover" }}
                      />
                    ) : (
                      <div className="no-image">Không có hình</div>
                    )}
                  </td>
                  <td>{p.productName}</td>
                  <td>{p.price?.toLocaleString()} đ</td>
                  <td style={{ maxWidth: "200px" }}>{p.description}</td>
                  <td>{p.category}</td>
                  <td>
                    <div className={`product-status ${p.status ? "in-stock" : "out-stock"}`}>
                      {p.status ? "Còn hàng" : "Hết hàng"}
                    </div>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-warning"
                      className="me-2"
                      onClick={() => handleOpen(p)}
                    >
                      Sửa
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => onDelete(p.id)}>
                      Xóa
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {products.length === 0 && (
            <div className="text-center py-4 text-muted">Chưa có sản phẩm nào.</div>
          )}

          {/* Pagination */}
          <div className="d-flex justify-content-center mt-3">
            <MyPagination
              data={products}
              itemsPerPage={10} // 10 sản phẩm / trang
              onPageDataChange={setPageData}
            />
          </div>
        </Card.Body>
      </Card>

      <ProductFormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
