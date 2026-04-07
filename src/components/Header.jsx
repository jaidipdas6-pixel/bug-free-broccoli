import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Header.css';

function Header() {
  const { getCartItemCount, notification } = useCart();

  return (
    <header className="header">
      <div className="logo">
        <h1>Modern Sweets & Bakery</h1>
      </div>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/locations">Locations</Link>
        <Link to="/orders">My Orders</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/admin">Admin</Link>
        <div className="cart-icon">
          <Link to={getCartItemCount() > 0 ? "/checkout" : "/products"} className="cart-link">
            🛒 Cart
            {getCartItemCount() > 0 && (
              <span className="cart-count">{getCartItemCount()}</span>
            )}
          </Link>
        </div>
      </nav>

      {notification && (
        <div className="header-notification">
          {notification}
        </div>
      )}
    </header>
  );
}

export default Header;