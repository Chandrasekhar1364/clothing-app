import React from "react";

const products = [
  { id: 1, name: "T-Shirt", price: 500, image: "https://via.placeholder.com/120" },
  { id: 2, name: "Jeans", price: 1200, image: "https://via.placeholder.com/120" },
  { id: 3, name: "Jacket", price: 2000, image: "https://via.placeholder.com/120" },
  { id: 4, name: "Sneakers", price: 2500, image: "https://via.placeholder.com/120" },
];

export default function ProductList({ addToCart }) {
  return (
    <div className="product-list">
      {products.map((item) => (
        <div key={item.id} className="product-card">
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
