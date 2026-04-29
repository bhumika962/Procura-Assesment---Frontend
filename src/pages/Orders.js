import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";
import { getProducts } from "../services/productService";
import "../styles/Orders.css";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import { FaUser, FaPhoneAlt } from "react-icons/fa";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  //For fetching Data
  useEffect(() => {
    const fetchData = async () => {
      const orderData = await getOrders();
      const productData = await getProducts();

      setOrders(orderData || []);
      setProducts(productData.data || productData || []);
    };

    fetchData();
  }, []);

  // get product name from ID
  const getProductName = (id) => {
    const product = products.find((p) => Number(p.id) === Number(id));
    return product ? product.name : "Item";
  };

 return (
  <div className="orders-page">
    
    <div className="top-bar">
      <button className="back-btn" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back
      </button>
    </div>

    <h2 className="orders-title">Customer Orders</h2>

    {orders.length === 0 ? (
      <p className="no-orders">No orders found</p>
    ) : (
      <div className="orders-container">  
        {orders.map((order) => (
          <div key={order.id} className="order-card">

            <div className="order-header">
              <div className="customer-name">
                <FaUser /> {order.customerName}
              </div>
            </div>

            <div className="phone">
              <FaPhoneAlt /> {order.phone}
            </div>

            <div className="products">
              <strong>Products</strong>

              {order.products.map((p, index) => {
                const id = p.productId || p.id;

                return (
                  <div key={index} className="product-item">
                    <p>
                      <strong>{getProductName(id)}</strong> × {p.quantity}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="total">
              Total: ₹{order.totalAmount}
            </div>

          </div>
        ))}
      </div>
    )}
  </div>
);
}