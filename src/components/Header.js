import { Link } from "react-router-dom";
import { FaHome, FaPlusCircle, FaClipboardList } from "react-icons/fa";
import "../styles/Header.css";

//Header Function which we are importing in various file 
export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        Bhumika Store
        <p className="tagline">Sweet moments, baked with love</p>
      </div>

      <nav className="nav">
        <Link to="/" className="nav-item">
          <FaHome /> Home
        </Link>

        <Link to="/orders" className="nav-item">
          <FaClipboardList /> Orders
        </Link>

        <Link to="/add-product" className="nav-item">
          <FaPlusCircle /> Add Product
        </Link>
      </nav>
    </header>
  );
}