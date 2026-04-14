import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--bg-card)', padding: 'var(--space-12) 0 var(--space-6)', borderTop: '1px solid var(--border-light)', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-8)', marginBottom: 'var(--space-8)' }}>
          <div>
            <h3 style={{ marginBottom: 'var(--space-4)', fontSize: '1.25rem' }}>LuminEcom</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Premium products for a premium lifestyle. Experience shopping like never before.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: 'var(--space-4)' }}>Shop</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: '0.875rem' }}>
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Best Sellers</a></li>
              <li><a href="#">Categories</a></li>
              <li><a href="#">Collections</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: 'var(--space-4)' }}>Support</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: '0.875rem' }}>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Returns & Refunds</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: 'var(--space-4)' }}>Newsletter</h4>
            <div style={{ display: 'flex', marginTop: 'var(--space-2)' }}>
              <input type="email" placeholder="Enter your email" className="input-field" style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0, marginBottom: 0 }} />
              <button className="btn btn-primary" style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}>Subscribe</button>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--border-light)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} LuminEcom. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
