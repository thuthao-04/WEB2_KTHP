import React, { useState } from "react";
import useUser from "../hooks/useUser";
import useProduct from "../hooks/useProduct";
import useCafeTable from "../hooks/useCafeTable";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../layouts/AdminHeader";
import UserTable from "../components/UserTable";
import ProductTable from "../components/ProductTable";
import AdminTable from "../components/AdminTable";
import AdminOrderPage from "../components/AdminOrderPage";
import RevenueDashboard from "../components/RevenueDashboard"; 
import "../assets/styles/AdminDashboard.css";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("revenue");

  const { users, loading: userLoading, error: userError, addUser, editUser, removeUser } = useUser();
  const { products, loading: productLoading, error: productError, addProduct, editProduct, removeProduct } = useProduct();
  const { tables, loading: tableLoading, error: tableError, addTable, editTable, removeTable } = useCafeTable();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <div className="admin-dashboard d-flex">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
      />
      <div className="admin-content flex-grow-1">
        <AdminHeader onToggleSidebar={toggleSidebar} />
        <div className="p-4">
           {activeTab === "revenue" && <RevenueDashboard />} 
          {activeTab === "users" && (
            <UserTable
              users={users}
              loading={userLoading}
              error={userError}
              onAdd={addUser}
              onEdit={(user) => editUser(user.id, user)}
              onDelete={(id) => removeUser(id)}
            />
          )}

          {activeTab === "products" && (
            <ProductTable
              products={products}
              loading={productLoading}
              error={productError}
              onEdit={(product) => editProduct(product.id, product)}
              onAdd={addProduct}
              onDelete={(id) => removeProduct(id)}
            />
          )}

          {activeTab === "tables" && (
            <AdminTable
              tables={tables}
              loading={tableLoading}
              error={tableError}
              onEdit={(table) => editTable(table.id, table)}
              onAdd={addTable}
              onDelete={(id) => removeTable(id)}
              
            />
          )}

          {activeTab === "orders" && (
            <AdminOrderPage />
          )}
        </div>
      </div>
    </div>
  );
}
