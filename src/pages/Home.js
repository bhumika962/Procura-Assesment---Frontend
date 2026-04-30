import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { getOrders } from "../services/orderService";
import { FaPlusCircle } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { deleteProduct } from "../services/productService";
import { FaBirthdayCake, FaPhoneAlt } from "react-icons/fa";
import { MdCake } from "react-icons/md";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

export default function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  //Using Useeffect for fetching data from backend 
  useEffect(() => {
  const fetchData = async () => {
    try {
      const productData = await getProducts();
      const orderData = await getOrders();

      setProducts(productData || []);
      setOrders(orderData || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); 
    }
  };

    fetchData();
  }, []);

  //For Handling Delete operation , deleting a prodcut 
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this product?");
    if (!confirmDelete) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((item) => item.id !== id));

      alert("Product deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  //Loader 
  if (loading) {
  return <Loader />;
}

  return (
    <div className="home">
      
      <div className="navbar">
        <div className="left-icon">
          <MdCake className="nav-icon"
            onClick={() => navigate("/")} />
        </div>
        <div className="center">
          <h2>Bhumika Store</h2>
          <p>Sweet moments, baked with love</p>
        </div>

        <div className="right-icons">
                    <FaPlusCircle
            className="nav-icon"
            onClick={() => navigate("/add-product")}
          />
          
          <div onClick={() => navigate("/orders")}>
            <FaUserCircle className="nav-icon" />
          </div>
        </div>
      </div>

      <div className="main">
        <div className="orders">
            <h3 className="orders-title">Current Orders</h3>

            {orders.length === 0 ? (
              <p className="no-orders">No orders yet</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="order-card">
                  <h4>{order.customerName}</h4>
                  <p>
                    <FaPhoneAlt style={{ marginRight: "6px" }} />
                    {order.phone}
                  </p>

                  <div className="order-products">
                    {order.products.map((p, index) => (
                      <p key={index}>
                        <FaBirthdayCake style={{ marginRight: "6px" }} />
                        {p.productId || p.id} × {p.quantity}
                      </p>
                    ))}
                  </div>

                  <strong>₹{order.totalAmount}</strong>
                </div>
              ))
            )}
        </div>

        <div className="products">
          <div className="product-grid">
            {products.map((item) => (
              <div key={item.id} className="card">
                <img src={item.imageUrl} alt={item.name} />
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

                <div className="actions">
                  <button className="see-more-btn" onClick={() => navigate(`/product/${item.id}`)}>
                    See More
                  </button>
                    <button className="delete" onClick={() => handleDelete(item.id)}>
                    <FaTrash size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
      <Footer />
    </div>
  );
}