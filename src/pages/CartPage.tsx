import { useCart } from '../components/context/CartContext';
import { Link } from 'react-router-dom';
import './CartPage.css';

export default function CartPage() {
    const { cart, removeFromCart, clearCart, totalPrice } = useCart();

    if (cart.length === 0) {
        return (
            <div className="empty-cart-message">
                <h2>The cart is empty.</h2>
                <Link to="/products">Back to products</Link>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>

            <div className="cart-list">
                {cart.map((item) => (
                    <div key={item.pokemon.id} className="cart-item">
                        <div className="cart-item-info">
                            <img
                                src={item.pokemon.images.small}
                                alt={item.pokemon.name}
                                className="cart-item-image"
                            />
                            <div>
                                <h3>{item.pokemon.name}</h3>
                                <p>{item.pokemon.price} kr x {item.quantity}</p>
                            </div>
                        </div>
                        <div className="cart-item-actions">
                            <strong>{item.pokemon.price * item.quantity} kr</strong>
                            <button
                                onClick={() => removeFromCart(item.pokemon.id)}
                                className="remove-btn"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="cart-footer">
                <h3>Total Price: {totalPrice} kr</h3>

                <div className="cart-buttons-container">
                    <button onClick={clearCart} className="empty-cart-btn">
                        Empty cart
                    </button>
                    <button className="checkout-btn">
                        Go to payment
                    </button>
                </div>
            </div>
        </div>
    );
}