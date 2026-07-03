import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { useParams } from "react-router-dom";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const role = localStorage.getItem("role");

  // FETCH SINGLE ORDER (FIXED)
  const fetchOrder = async () => {
    try {
      const res = await API.get(`/orders/${id}`);
      setOrder(res.data);
      setLoading(false);
    } catch (err) {
      console.log("Error fetching order:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, []);

  // APPROVE ORDER
  const approve = async () => {
    try {
      await API.post(`/orders/${id}/approve`);
      alert("Order Approved");
      fetchOrder();
    } catch (err) {
      console.log(err);
      alert("Approve failed");
    }
  };

  // REJECT ORDER (FIXED QUERY PARAM ISSUE)
  const reject = async () => {
    const note = prompt("Enter rejection note");
  
    if (!note || note.trim() === "") {
      alert("Note is required");
      return;
    }
  
    try {
      await API.post(
        `/orders/${id}/reject?note=${encodeURIComponent(note)}`
      );
  
      alert("Rejected");
      fetchOrder();
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Reject failed");
    }
  };

  if (loading) return <div>Loading...</div>;

  if (!order) return <div>No Order Found</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Order Details</h2>

      <p>
        <b>ID:</b> {order.id}
      </p>

      <p>
        <b>Status:</b> {order.status}
      </p>

      <p>
        <b>Creator:</b> {order.creator?.username}
      </p>

      <h4>Items</h4>

      <ul>
        {order.items?.map((i, idx) => (
          <li key={idx}>
            {i.itemName} - {i.quantity}
          </li>
        ))}
      </ul>

      {/* PURCHASER ACTIONS */}
      {role === "PURCHASER" && (
        <div style={{ marginTop: 20 }}>
          <button onClick={approve} style={{ marginRight: 10 }}>
            Approve
          </button>

          <button onClick={reject}>
            Reject
          </button>
        </div>
      )}
    </div>
  );
}