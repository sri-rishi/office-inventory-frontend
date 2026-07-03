import { useState } from "react";
import API from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

export default function CreateOrder() {
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [qty, setQty] = useState(1);

  const navigate = useNavigate();

  const addItem = () => {
    setItems([...items, { itemName, qty }]);
    setItemName("");
    setQty(1);
  };

  const submit = async () => {
    await API.post("/orders", {
      items,
      expiry: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });

    alert("Order created");
    navigate("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Create Order</h2>

      <input
        placeholder="Item name"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />

      <input
        type="number"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />

      <button onClick={addItem}>Add Item</button>

      <h4>Items:</h4>
      <ul>
        {items.map((i, idx) => (
          <li key={idx}>
            {i.itemName} - {i.qty}
          </li>
        ))}
      </ul>

      <button onClick={submit}>Submit Order</button>
    </div>
  );
}