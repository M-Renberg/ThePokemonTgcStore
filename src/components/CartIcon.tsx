import { Link } from "react-router-dom";
import { useCart } from "./context/CartContext";
import './Carticon.css'

export default function CartIcon() {
    const { cartCount } = useCart();

    return (
        <Link to="/cart" className="cart-icon-container">
            <span className="cart-emoji">🛒</span>
            {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
            )}
        </Link>
    );
}