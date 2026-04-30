import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { createOrder } from "../services/orderService";
import "../styles/CustomerOrder.css";

export default function CustomerOrder() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(1);

  // calculate total of prodcuts
  const total = state.price * quantity;

  //Handling the cusotmer order
  const handleSubmit = async (e) => {
    e.preventDefault();

    //validation for correct user data
    if (!name.trim()) return alert("Enter your name");
    if (!/^\d{10}$/.test(phone)) return alert("Phone must be 10 digits");
    if (quantity <= 0) return alert("Quantity must be greater than 0");

    const payload = {
      customerName: name,
      phone,
      products: [
        {
          productId: state.id,
          quantity,
        },
      ],
      totalAmount: total,
    };

    try {
      await createOrder(payload);
      alert("Order placed successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to place order");
    }
  };

  return (
    <div className="order-page">
      <div className="order-card">

        <h2>Order Product</h2>

        <img src={state.imageUrl} alt={state.name} className="order-img" />

        <h3>{state.name}</h3>
        <p className="price">₹{state.price}</p>

        <form onSubmit={handleSubmit} className="order-form">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => {
              if (e.target.value.length <= 10) setPhone(e.target.value);
            }}
          />

          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          />

          <div className="total">
            Total: ₹{total}
          </div>

          <button type="submit">Place Order</button>

          <button type="button" className="back-btn" onClick={() => navigate(-1)}>
            Go Back
          </button>
          
        </form>
      </div>
    </div>
  );
}