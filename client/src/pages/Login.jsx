import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const res = await API.post("/auth/login", formData);

      if (res.data?.user && res.data?.token) {
        login(res.data.user, res.data.token);

        alert("✅ Login Successful");

        navigate("/home");
      } else {
        alert("Invalid response from server.");
      }
    } catch (error) {
      console.error("Login Error:", error);

      alert(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #312e81, #7c3aed)",
      }}
    >
      <div
        className="card border-0"
        style={{
          width: "420px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(18px)",
          borderRadius: "20px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
          padding: "40px",
        }}
      >
        <div className="text-center mb-4">
          <h1 style={{ fontSize: "55px" }}>📚</h1>

          <h2
            className="fw-bold"
            style={{ color: "#fff" }}
          >
            Welcome Back
          </h2>

          <p style={{ color: "#d1d5db" }}>
            Login to continue shopping
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              className="form-label"
              style={{ color: "#fff" }}
            >
              Email
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />
          </div>

          <div className="mb-4">
            <label
              className="form-label"
              style={{ color: "#fff" }}
            >
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
            style={{
              borderRadius: "12px",
              padding: "12px",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p
            className="text-center mt-4"
            style={{ color: "#fff" }}
          >
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#facc15",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;