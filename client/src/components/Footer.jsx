import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(90deg,#111827,#1e1b4b,#312e81)",
        color: "#fff",
        marginTop: "60px",
        padding: "40px 0 20px",
      }}
    >
      <div className="container">
        <div className="row">
          {/* Logo */}
          <div className="col-md-4 mb-4">
            <h3 className="fw-bold">📚 Book Store</h3>

            <p style={{ color: "#cbd5e1" }}>
              Discover thousands of books from your favorite authors.
              Read, learn, and enjoy your journey with us.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link
                  to="/home"
                  className="text-decoration-none"
                  style={{ color: "#cbd5e1" }}
                >
                  🏠 Home
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/home"
                  className="text-decoration-none"
                  style={{ color: "#cbd5e1" }}
                >
                  📚 Books
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/cart"
                  className="text-decoration-none"
                  style={{ color: "#cbd5e1" }}
                >
                  🛒 Cart
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/myorders"
                  className="text-decoration-none"
                  style={{ color: "#cbd5e1" }}
                >
                  📦 My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Contact</h5>

            <p style={{ color: "#cbd5e1" }}>📧 bookstore@gmail.com</p>
            <p style={{ color: "#cbd5e1" }}>📞 +91 98765 43210</p>
            <p style={{ color: "#cbd5e1" }}>📍 India</p>
          </div>
        </div>

        <hr style={{ borderColor: "#475569" }} />

        <div className="text-center">
          <p
            style={{
              color: "#94a3b8",
              marginBottom: 0,
            }}
          >
            © {new Date().getFullYear()} Book Store | Developed with ❤️ using
            MERN Stack
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;