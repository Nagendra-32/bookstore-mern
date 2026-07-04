import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

  const register = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const res = await API.post("/auth/register", formData);

      if (res.data) {
        alert("✅ Registration Successful");
        navigate("/login");
      } else {
        alert("Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Registration Error:", err);

      alert(err.response?.data?.message || "Registration Failed");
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
          "linear-gradient(135deg,#0f172a,#312e81,#7c3aed)",
      }}
    >
      <div
        className="card border-0"
        style={{
          width: "450px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(18px)",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
        }}
      >
        <div className="text-center mb-4">
          <h1 style={{ fontSize: "55px" }}>📚</h1>

          <h2
            className="fw-bold"
            style={{ color: "#fff" }}
          >
            Create Account
          </h2>

          <p style={{ color: "#d1d5db" }}>
            Join our Book Store today
          </p>
        </div>

        <form onSubmit={register}>
          <div className="mb-3">
            <label
              className="form-label"
              style={{ color: "#fff" }}
            >
              Full Name
            </label>

            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />
          </div>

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
              placeholder="Create password"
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
            className="btn btn-success w-100"
            disabled={loading}
            style={{
              borderRadius: "12px",
              padding: "12px",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p
            className="text-center mt-4"
            style={{ color: "#fff" }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#facc15",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;