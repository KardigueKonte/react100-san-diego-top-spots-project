import "./App.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <h3 className="footer-title">San Top Spots</h3>

        <p className="footer-text">
          Explore the best attractions, restaurants, and hidden gems in San Diego.
        </p>

        <div className="footer-socials">
          <a href="#" className="footer-icon">🌐</a>
          <a href="#" className="footer-icon">📸</a>
          <a href="#" className="footer-icon">🐦</a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} San Top Spots — All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
