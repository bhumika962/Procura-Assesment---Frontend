import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, updateProduct } from "../services/productService";
import "../styles/ProductDetails.css";
import { FaArrowLeft } from "react-icons/fa";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(id);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    await updateProduct(id, {
      ...product,
      price: Number(product.price),
    });
    alert("Product Details updated");
    setEditMode(false);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="details-page">

      <button className="back-btn" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back
      </button>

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

          {/* Buttons */}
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
    </div>
  );
}