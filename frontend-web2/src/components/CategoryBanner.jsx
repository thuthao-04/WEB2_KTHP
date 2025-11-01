import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/styles/category-banner.css";

const categories = [
  {
    title: "Cà phê thơm ngon",
    subtitle: "Giảm 20%",
    image: "/images/cf.jpg",
    labelBg: "#6B4226",
    labelColor: "#FFFFFF",
    itemBg: "bg-cf",
    borderClass: "border-secondary",
  },
  {
    title: "Bánh ngọt hấp dẫn",
    subtitle: "Miễn phí giao hàng",
    image: "/images/cake1.jpg",
    labelBg: "#F1948A",
    labelColor: "#6B4226",
    itemBg: "bg-cake",
    borderClass: "border-dark",
  },
  {
    title: "Sinh tố tươi mát",
    subtitle: "Giảm ngay 10% ",
    image: "/images/st1.jpg",
    labelBg: "#eef6f2ff",
    labelColor: "#171616ff",
    itemBg: "bg-info",
    borderClass: "border-primary",
  },
];

export default function CategoryBanner() {
  return (
    <div className="container-fluid service py-5">
      <div className="container py-5">
        <div className="text-center mb-4 category-banner-title">
        <h2 className="fw-bold">Danh mục nổi bật</h2>
        <p className="text-muted mb-0">Khám phá các sản phẩm hot, giảm giá hấp dẫn</p>
        </div>

        <div className="row g-5 justify-content-center">
          {categories.map((c, idx) => (
            <div className="col-md-6 col-lg-4" key={idx}>
              <a href="#" className="text-decoration-none">
                <div className={`service-item rounded ${c.itemBg} ${c.borderClass} position-relative overflow-hidden`}>
                  <div className="category-image-wrap">
                    <img src={c.image} className="img-fluid rounded-top w-100  category-image" alt={c.title} />
                    <div
                      className="label-card text-center rounded py-3 px-2"
                      style={{ backgroundColor: c.labelBg, color: c.labelColor }}
                    >
                      <h5 className="fw-bold mb-1">{c.title}</h5>
                      <p className="mb-0 small">{c.subtitle}</p>
                    </div>
                  </div>
                  <div className="px-4 rounded-bottom">
                    <div
                      className="category-band service-content text-center p-4 rounded"
                      style={{ backgroundColor: c.bandColor }}>
                      <h5 className={c.itemBg === "bg-light" ? "text-primary" : "text-white"} style={{ marginBottom: 0 }}>
                      </h5>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
