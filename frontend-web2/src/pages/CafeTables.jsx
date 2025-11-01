import React, { useEffect, useState } from "react";
import { getCafeTables } from "../services/cafeTableService";
import CafeTableCard from "../components/CafeTableCard";
import OrderModal from "../components/OrderModal";
import Header from "../layouts/header";
import Footer from "../layouts/footer";
import {getUserIdFromToken} from "../utils/auth.js"
export default function CafeTables() {
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const userId = getUserIdFromToken();
  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    const data = await getCafeTables();
    setTables(data);
  };
  
  console.log("Token:", localStorage.getItem("token"));
  console.log("UserId:", userId);

  const handleSelectTable = (table) => {
    if (table.status !== "AVAILABLE") {
      alert("Bàn này không trống!");
      return;
    }
    setSelectedTable(table);
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const handleSuccess = async (tableId) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId ? { ...t, status: "RESERVED" } : t
      )
    );
  await loadTables();
};

  const availableTables = tables.filter((t) => t.status === "AVAILABLE" );

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container my-4">
        {availableTables.length === 0 ? (
          <p className="text-center">Không có bàn trống.</p>
        ) : (
          <div className="cafe-tables-grid">
            {availableTables.map((table) => ( 
              <CafeTableCard
                key={table.id}
                table={table}
                onSelect={handleSelectTable}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />

      {selectedTable && (
        <OrderModal
          show={showModal}
          onClose={handleClose}
          table={selectedTable}
          userId={userId}
          onSuccess={() => handleSuccess(selectedTable.id)}
          
        />
      )}
    </div>
  );
}
