import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", formData);

      if (res.data.user.role !== "admin") {
        alert("Access Denied! This page is only for Admin.");
        return;
      }

      login(res.data.user, res.data.token);

      alert("Admin Login Successful");

      navigate("/home");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow-lg p-4">

            <h2 className="text-center mb-4">
              🛠 Admin Login
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label>Email</label>

                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Password</label>

                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                className="btn btn-dark w-100"
                type="submit"
              >
                Admin Login
              </button>

            </form>

            <hr />

            <div className="text-center">

              <Link
                className="btn btn-primary w-100"
                to="/login"
              >
                ← Back to User Login
              </Link>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminLogin;