import { useState } from "react";
import '../assets/styles/Sidebar.css';

export default function Sidebar({ items, selectedItem, onSelectItem }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="sidebar-container">
      <button className="toggle-btn" onClick={() => setVisible(!visible)}>
        ☰
      </button>

      <div className={`sidebar ${visible ? "show" : "hide"}`}>
        <h3>Danh mục</h3>
        <ul>
          <li
            className={selectedItem === "All" ? "active" : ""}
            onClick={() => onSelectItem("All")}
          >
            Tất cả
          </li>
          {items.map(item => (
            <li
              key={item}
              className={selectedItem === item ? "active" : ""}
              onClick={() => onSelectItem(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
