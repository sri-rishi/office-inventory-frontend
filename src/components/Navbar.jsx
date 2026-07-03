import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ padding: 10, background: "#222", color: "#fff" }}>
      <Link to="/" style={{ marginRight: 10, color: "#fff" }}>Dashboard</Link>

      {role === "CREATOR" && (
        <Link to="/create" style={{ marginRight: 10, color: "#fff" }}>
          Create Order
        </Link>
      )}

      <Link to="/orders" style={{ marginRight: 10, color: "#fff" }}>
        Orders
      </Link>

      <button onClick={logout}>Logout</button>
    </div>
  );
}