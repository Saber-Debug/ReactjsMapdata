import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, index }) => {
  const [isVisible, setIsVisible] = useState(false); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 100); 
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div 
      className={`card bg-dark border-secondary h-100 shadow-lg product-card ${isVisible ? 'visible' : ''}`} 
      style={{ 
        borderRadius: '1rem',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      <div className="position-relative overflow-hidden" style={{ borderRadius: '1rem 1rem 0 0' }}>
        <img 
          src={product.image} 
          alt={product.name}
          className="card-img-top product-image"
          style={{ 
            height: '200px', 
            objectFit: 'cover', 
            transition: 'transform 0.5s ease' 
          }}
        />
        <span 
          className="position-absolute top-0 start-0 m-3 badge bg-secondary text-light product-tag"
          style={{ borderRadius: '1rem' }}
        >
          {product.tag}
        </span>
      </div>
      
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-white mb-2">{product.name}</h5>
        <p className="card-text text-muted small mb-3 product-description-text" style={{ height: '48px', overflow: 'hidden' }}> 
          {product.description}
        </p>
        
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="text-primary fs-4 fw-bold price-tag">
            ฿{product.price.toLocaleString()}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="btn btn-primary d-flex align-items-center gap-2 add-to-cart-btn"
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;