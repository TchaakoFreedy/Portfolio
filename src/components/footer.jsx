import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-brand">
          <h3>Contact</h3>
          <ul>
            <li><a href="/">tchaakofreedy8@gmail.com</a></li>
            <li><a href="/">TEL: (+237)690-789-536</a></li>
            <li><a href="/">Location: Cameroun</a></li>
          </ul>
        </div>

        {/* Center */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/education">Education</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Right */}
        <div className="footer-social">
          <h3>Follow Me</h3>
          <div className="social-icons">
            <a href="#" aria-label="Tiktok">Tiktok</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="GitHub">GitHub</a>
            <a href="#" aria-label="Twitter">Twitter</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Tchaako Freedy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
