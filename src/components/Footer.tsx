import { NavLink } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="custom-footer pt-5 pb-3">
      <div className="container">
        <div className="row flex-nowrap">
          {/* About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase mb-3">The Indian Kitchen</h5>
            <p>
              Authentic South Indian flavors served with passion. Experience
              homemade taste in every bite.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><NavLink to="/" className="footer-link">Home</NavLink></li>
              <li><NavLink to="/about" className="footer-link">About Us</NavLink></li>
              <li><NavLink to="/services" className="footer-link">Services</NavLink></li>
              <li><NavLink to="/contact" className="footer-link">Contact Us</NavLink></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase mb-3">Contact Us</h5>
            <p><i className="bi bi-geo-alt-fill me-2"></i> 123, MG Road, Hyderabad, India</p>
            <p><i className="bi bi-envelope-fill me-2"></i> info@theindiankitchen.com</p>
            <p><i className="bi bi-telephone-fill me-2"></i> +91 98765 43210</p>
          </div>
        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} The Indian Kitchen. All Rights Reserved.
          </p>
        </div>
      </div>

      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        title="Go to top"
      >
        <i className="bi bi-arrow-up"></i>
      </button>
    </footer>
  );
}

export default Footer;
