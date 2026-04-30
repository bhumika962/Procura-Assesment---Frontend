import "../styles/Footer.css";
import { FaHeart } from "react-icons/fa";

//Out footer function
export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Bhumika Store </p>
      <p>Made with <FaHeart className="heart-icon" />  in Mumbai</p>
    </footer>
  );
}