import React from 'react';
import { ArrowRight, Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  { id: 1, name: 'Premium Wireless Headphones', price: '$299', rating: 4.8, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600' },
  { id: 2, name: 'Minimalist Smartwatch', price: '$199', rating: 4.9, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600' },
  { id: 3, name: 'Ergonomic Desk Chair', price: '$499', rating: 4.7, img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600' },
  { id: 4, name: 'Mechanical Keyboard', price: '$149', rating: 4.6, img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=600' },
];

const LandingPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ padding: 'var(--space-16) 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '300px', height: '300px', background: 'var(--color-primary)', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.3, zIndex: -1 }}></div>
        <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: '400px', height: '400px', background: 'var(--color-accent)', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.2, zIndex: -1 }}></div>
        
        <div className="container flex flex-col items-center" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: 'var(--space-6)', maxWidth: '800px', background: 'linear-gradient(to right, #f8fafc, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Discover the Next Generation of Premium Gear
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-8)', maxWidth: '600px' }}>
            Elevate your lifestyle with our curated collection of high-end tech, accessories, and essentials designed for modern living.
          </p>
          <div className="flex gap-4">
            <Link to="/signup" className="btn btn-primary lg" style={{ padding: 'var(--space-3) var(--space-8)', fontSize: '1.125rem' }}>
              Shop Now <ArrowRight size={20} style={{ marginLeft: 'var(--space-2)' }} />
            </Link>
            <a href="#products" className="btn btn-outline" style={{ padding: 'var(--space-3) var(--space-8)', fontSize: '1.125rem' }}>
              View Catalog
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" style={{ padding: 'var(--space-12) 0', backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-8)' }}>
            <h2 style={{ fontSize: '2rem' }}>Trending Now</h2>
            <a href="#" className="flex items-center gap-2" style={{ color: 'var(--color-primary-light)', fontWeight: 500 }}>
              View All <ArrowRight size={16} />
            </a>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-6)' }}>
            {products.map(product => (
              <div key={product.id} className="glass animate-fade-in" style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', transition: 'transform var(--transition-normal)' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ height: '220px', overflow: 'hidden' }}>
                  <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'} />
                </div>
                <div style={{ padding: 'var(--space-4)' }}>
                  <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-2)' }}>
                    <div className="flex items-center gap-1" style={{ color: '#fbbf24', fontSize: '0.875rem', fontWeight: 600 }}>
                      <Star size={16} fill="#fbbf24" /> {product.rating}
                    </div>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{product.price}</span>
                  </div>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--space-4)' }}>{product.name}</h3>
                  <button className="btn btn-outline" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: 'var(--space-2)' }}>
                    <ShoppingCart size={18} /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
