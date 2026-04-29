import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrdersData = async () => {
      const data = await getOrders();
      setOrders(data || []);
    };
    fetchOrdersData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Customer Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={styles.card}>
            <h3>{order.customerName}</h3>
            <p>📞 {order.phone}</p>

            <div>
              <strong>Products:</strong>
              {order.products.map((p, index) => (
                <p key={index}>
                  Product ID: {p.productId || p.id} | Qty: {p.quantity}
                </p>
              ))}
            </div>

            <h4>Total: ₹{order.totalAmount}</h4>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "#f3d1dc",
    padding: "15px",
    margin: "10px 0",
  },
};