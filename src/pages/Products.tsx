import React, { useEffect, useState } from 'react';
import { Product } from '../types/Product';
import ProductCard from '../components/ProductCard';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState<Product[]>([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFiltered(data);
      });
  }, []);

  useEffect(() => {
    const lower = search.toLowerCase();
    const filteredList = products.filter(p =>
      p.title.toLowerCase().includes(lower)
    );
    setFiltered(filteredList);
  }, [search, products]);

  return (
    <div>
      <h2>Products</h2>
      <input
        placeholder="Search products"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div>
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
