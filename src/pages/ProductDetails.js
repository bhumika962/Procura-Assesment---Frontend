import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, updateProduct } from "../services/productService";
import "../styles/ProductDetails.css";
import { FaArrowLeft } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);

  //For Loading Data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  //For Handling change
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  //For handling all prodcut updates also showing onto our database
  const handleUpdate = async () => {
    await updateProduct(id, {
      ...product,
      price: Number(product.price),
    });
    alert("Product Details updated");
    setEditMode(false);
  };

  if (loading) {
    return (
      <div className="details-page">
        <Header />
        <Loader />
        <Footer />
      </div>
    );
  }

  if (!product) return <p>Loading...</p>;

  return (
    <div className="details-page">
      <Header/>

      <div className="details-card">
        <img src={product.imageUrl} alt={product.name} className="details-img" />

        <div className="details-info">

          {editMode ? (
            <>
              <input className="edit-input" name="name" value={product.name} onChange={handleChange} />
              <input className="edit-input" name="description" value={product.description} onChange={handleChange} />
              <input className="edit-input" name="price" type="number" value={product.price} onChange={handleChange} />
            </>
          ) : (
            <>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <h3>₹{product.price}</h3>
            </>
          )}

          <div className="details-actions">
            <button className="primary-btn" onClick={() => navigate("/customer-order", { state: product })}>
              Place Order
            </button>

            {editMode ? (
              <>
                <button className="save-btn" onClick={handleUpdate}>
                  Save Changes
                </button>
                <button className="cancel-btn" onClick={() => setEditMode(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <button className="edit-btn" onClick={() => setEditMode(true)}>
                Edit
              </button>
            )}
          </div>

        </div>
      </div>

      <Footer/>
    </div>
  );
}