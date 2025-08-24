import React from 'react';
import { Product } from '../types/Product';
import { Link } from 'react-router-dom';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: 10, margin: 10 }}>
      <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'black' }}>
        <h3>{product.title}</h3>
        <img src={product.image} alt={product.title} height={100} />
        <p>${product.price}</p>
      </Link>
    </div>
  );
};

export default ProductCard;

