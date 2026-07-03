import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await API.get("/orders");
    setOrders(res.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard ({role})</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Status</th>
            <th>Items</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.status}</td>
              <td>
                {o.items?.map((i) => i.itemName).join(", ")}
              </td>
              <td>
                <Link to={`/orders/${o.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}