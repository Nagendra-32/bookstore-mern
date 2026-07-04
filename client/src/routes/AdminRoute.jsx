import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    alert("Access Denied! Admins only.");
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default AdminRoute;