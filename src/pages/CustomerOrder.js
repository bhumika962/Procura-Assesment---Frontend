import { useLocation, useNavigate } from "react-router-dom";

export default function CustomerOrder() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Product</h2>

      <h3>{state.name}</h3>
      <p>₹{state.price}</p>

      <button onClick={() => navigate("/")}>Confirm Order</button>
    </div>
  );
}