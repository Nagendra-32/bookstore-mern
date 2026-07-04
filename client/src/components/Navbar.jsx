import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        background: "linear-gradient(90deg,#111827,#1e1b4b,#312e81)",
        boxShadow: "0 6px 20px rgba(0,0,0,.35)",
        padding: "15px 0",
      }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold fs-3 text-white text-decoration-none"
          to="/home"
        >
          📚 Book Store
        </Link>

        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link text-white mx-2" to="/home">
                🏠 Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white mx-2" to="/cart">
                🛒 Cart ({cartItems?.length || 0})
              </Link>
            </li>

            {user && (
              <li className="nav-item">
                <Link className="nav-link text-white mx-2" to="/myorders">
                  📦 My Orders
                </Link>
              </li>
            )}

            {user?.role === "admin" && (
              <li className="nav-item">
                <Link className="btn btn-warning ms-2" to="/add">
                  ➕ Add Book
                </Link>
              </li>
            )}

            {user ? (
              <>
                <li className="nav-item">
                  <span
                    className="ms-4"
                    style={{
                      color: "#facc15",
                      fontWeight: "bold",
                    }}
                  >
                    👋 {user.name || "User"}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger ms-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="btn btn-primary ms-3" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="btn btn-outline-light ms-2"
                    to="/register"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;