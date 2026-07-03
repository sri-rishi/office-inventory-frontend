import { useEffect, useState } from "react";
import API from "./api/axiosConfig";
import { useParams } from "react-router-dom";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    const res = await API.get(`/orders`);
    setOrder(res.data);
  };

  const approve = async () => {
    await API.post(`/orders/${id}/approve`);
    alert("Approved");
  };

  const reject = async () => {
    const note = prompt("Enter rejection note");
    await API.post(`/orders/${id}/reject`, { note });
    alert("Rejected");
  };


if (!order) return <div>No Order Found</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Order Details</h2>

      <p><b>ID:</b> {order.id}</p>
      <p><b>Status:</b> {order.status}</p>

      <h4>Items</h4>
      <ul>
  {(order?.items || []).map((i, idx) => (
    <li key={idx}>
      {i.itemName} - {i.quantity}
    </li>
  ))}
</ul>

      {role === "PURCHASER" && (
        <>
          <button onClick={approve}>Approve</button>
          <button onClick={reject}>Reject</button>
        </>
      )}
    </div>
  );
}