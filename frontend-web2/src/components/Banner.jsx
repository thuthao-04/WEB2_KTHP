// Banner.jsx
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import "../assets/styles/banner.css";

function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Trải nghiệm cà phê cao cấp",
      description: "Thưởng thức hương vị cà phê đặc biệt được rang xay tại chỗ mỗi ngày"
    },
    {
      title: "Đồ uống thủ công tinh tế",
      description: "Mỗi tách cà phê là một tác phẩm nghệ thuật được pha chế bởi barista chuyên nghiệp"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section
      className={`banner-section slide-${currentSlide + 1}`}
      style={{ marginTop: "20px" }} 
    >      
      <div className="banner-overlay"></div>
        <div className="banner-content">
          <div className="banner-text">
            <h5 className="banner-subtitle">
              {slides[currentSlide].subtitle}
            </h5>
            <h1 className="banner-title">
              {slides[currentSlide].title}
            </h1>
            <p className="banner-description">
              {slides[currentSlide].description}
            </p>

          </div>

          <div className="banner-image-wrapper">
            <div className="banner-image-card">
              <img 
                src="https://ik.imagekit.io/naidecor/dep-mien-che-voi-9-meo-de-chup-anh-ly-ca-phe-651ce73818970_H29372Htk.webp" 
                alt="Coffee Cup" 
                className="banner-image"
              />   
            </div>
          </div>
        </div>

        <button onClick={prevSlide} className="banner-nav banner-nav-left">
          <ChevronLeft size={24} />
        </button>

        <button onClick={nextSlide} className="banner-nav banner-nav-right">
          <ChevronRight size={24} />
        </button>

        <div className="banner-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`banner-indicator ${index === currentSlide ? 'active' : ''}`}
            />
          ))}
        </div>
      </section>
  );
}

export default Banner;