import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Modern Sweets & Bakery</h3>
          <p>Delicious sweets and fresh baked goods</p>
        </div>
        <div className="footer-section">
          <h3>Our Locations</h3>
          <ul>
            <li>Karannagar</li>
            <li>Pirbag</li>
            <li>Regal Chawk</li>
            <li>Factory</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Phone: +91-1234567890</p>
          <p>Email: info@modernsweets.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Modern Sweets & Bakery. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;