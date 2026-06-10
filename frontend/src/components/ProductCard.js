import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../services/api';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-link">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          {product.stock === 0 && <span className="badge out-of-stock">Out of Stock</span>}
          <span className="badge category-badge">{product.category}</span>
        </div>
      </Link>
      <div className="product-info">
        <Link to={`/products/${product._id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        {product.brand && <p className="product-brand">{product.brand}</p>}
        <div className="product-rating">
          {'★'.repeat(Math.round(product.rating))}
          {'☆'.repeat(5 - Math.round(product.rating))}
          <span>({product.numReviews})</span>
        </div>
        <div className="product-footer">
          <span className="product-price">{formatPrice(product.price)}</span>
          <Link to={`/products/${product._id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
