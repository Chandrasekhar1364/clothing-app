import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import "./styles.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const handleCheckout = () => {
    setShowCheckout(true);
  };

  return (
    <div className="app">
      <h1>🛍️ Fashion Store</h1>
      {!showCheckout ? (
        <>
          <ProductList addToCart={addToCart} />
          <Cart cart={cart} removeFromCart={removeFromCart} onCheckout={handleCheckout} />
        </>
      ) : (
        <Checkout cart={cart} />
      )}
    </div>
  );
}
