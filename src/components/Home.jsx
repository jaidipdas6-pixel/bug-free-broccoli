import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      // Show first 3 products as featured
      setProducts(data.slice(0, 3));
    } catch (err) {
      console.error('Error fetching products:', err);
      // Fallback to hardcoded data
      setProducts([
        {
          id: 1,
          title: 'Chocolate Cake',
          description: 'Rich and moist chocolate cake with layers of decadent chocolate frosting',
          image: 'https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 2,
          title: 'Vanilla Cupcakes',
          description: 'Classic vanilla cupcakes topped with creamy vanilla buttercream',
          image: 'https://images.unsplash.com/photo-1542654898-27fd77fc5c0f?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 3,
          title: 'Butter Cookies',
          description: 'Golden butter cookies with a perfect crisp exterior and soft interior',
          image: 'https://images.unsplash.com/photo-1505253217845-5a0bdb2f0d16?auto=format&fit=crop&w=800&q=80'
        }
      ]);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Fresh Bakes, Sweet Moments</span>
          <h1>Modern Sweets & Bakery</h1>
          <p>Discover handcrafted treats made daily with premium ingredients and irresistible flavor.</p>
          <button className="cta-button" onClick={() => navigate('/products')}>Order Now</button>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1512058564366-c9e9c5723ef1?auto=format&fit=crop&w=1200&q=80"
            alt="Bakery display"
          />
        </div>
      </section>

      <section className="featured-products">
        <div className="section-header">
          <h2>Featured Treats</h2>
          <p>Shop our top bakery favorites, made fresh daily.</p>
        </div>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} />
              <div className="product-copy">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;