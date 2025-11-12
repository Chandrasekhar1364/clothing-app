import React, { useState } from "react";

export default function Cart({ cart, removeFromCart, onCheckout }) {
  const [discount, setDiscount] = useState(0);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = total - (total * discount) / 100;

  return (
    <div className="cart">
      <h2>🛒 Your Cart</h2>
      {cart.length === 0 ? <p>No items added yet!</p> : null}
      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <p>{item.name}</p>
          <p>₹{item.price}</p>
          <button onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <div className="discount">
            <label>Discount (%): </label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              placeholder="Enter discount"
            />
          </div>

          <h3>Total: ₹{discountedTotal.toFixed(2)}</h3>
          <button onClick={onCheckout}>Proceed to Checkout</button>
        </>
      )}
    </div>
  );
}
