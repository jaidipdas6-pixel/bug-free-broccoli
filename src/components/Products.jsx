import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useState, useEffect } from 'react';
import './Products.css';

function Products() {
  const { cart, notification, addToCart, getCartTotal, getCartItemCount } = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="products"><h1>Loading products...</h1></div>;
  if (error) return <div className="products"><h1>Error: {error}</h1></div>;

  return (
    <div className="products">
      <h1>Our Products</h1>

      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}

      {cart.length > 0 && (
        <div className="cart-summary">
          <h3>Cart Summary</h3>
          <p>Items: {getCartItemCount()} | Total: ₹{getCartTotal()}</p>
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </div>
      )}

      <div className="products-grid">
        {products.map(product => {
          const cartItem = cart.find(item => item.id === product.id);
          return (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p className="price">₹{product.price}</p>
              {cartItem && (
                <p className="cart-quantity">In cart: {cartItem.quantity}</p>
              )}
              <button
                className="add-to-cart"
                onClick={() => addToCart(product)}
              >
                {cartItem ? 'Add Another' : 'Add to Cart'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;