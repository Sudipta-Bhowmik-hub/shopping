import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const products = [
  { id: 1, name: 'Apple', price: 30 },
  { id: 2, name: 'Banana', price: 10 },
  { id: 3, name: 'Orange', price: 20 },
];
function ProductList() {
  const dispatch = useDispatch();

  const handleAdd = (product) => {
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id}>
          <span>{product.name} - ₹{product.price}</span>
          <button onClick={() => handleAdd(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
