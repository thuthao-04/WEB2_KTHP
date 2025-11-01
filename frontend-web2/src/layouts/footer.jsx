import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";
import "../assets/styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Cột trái */}
        <div className="footer-column">
          <h2 className="footer-logo">☕ Memory Cafe</h2>
          <p>Address: 246 Xô Viết Nghệ Tĩnh, Đà Nẵng</p>
          <p>Phone: +84 967 234 219</p>
          <p>Email: memorycafe@gmail.com</p>
        </div>

        {/* Cột giữa */}
        <div className="footer-column">
          <h4>Useful Links</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Menu</a></li>
            <li><a href="#">Book a Table</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Cột phải */}
        <div className="footer-column">
          <h4>Join Our Newsletter</h4>
          <p>Get updates on our latest drinks, desserts, and special offers!</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email..." />
            <button>Subscribe</button>
          </div>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaPinterestP /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Memory Cafe. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
