import { useState } from "react";
import { createProduct } from "../services/productService";
import { useNavigate } from "react-router-dom";
import "../styles/AddProduct.css";
import { FaArrowLeft } from "react-icons/fa";

//For handling the product on website as well as db chnages
export default function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    code: "",
    name: "",
    description: "",
    price: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price),
    };

    await createProduct(payload);

    alert("Product Added");

    navigate("/"); 
  };

  return (
  <div className="container">
    <div className="form-box">
        <button className="back-btn" onClick={() => navigate("/")}>
            <FaArrowLeft /> Back
        </button>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input name="code" placeholder="Product Code" onChange={handleChange} required />
        <input name="name" placeholder="Product Name" onChange={handleChange} required />
        <input name="description" placeholder="Description" onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} required />
        <input name="imageUrl" placeholder="Image URL" onChange={handleChange} required />
        <button type="submit">Add Product</button>
      </form>
    </div>
  </div>
);
}

const styles = {
  container: {
    padding: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "300px",
  },
};