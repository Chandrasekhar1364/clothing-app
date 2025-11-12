import React, { useState } from "react";
import emailjs from '@emailjs/browser';

export default function Checkout({ cart }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    setSending(true);

    // ✉️ EmailJS parameters
    const templateParams = {
      to_email: email,
      message: `Thank you for your order! You purchased ${cart.length} items for ₹${total}.`,
    };

    // 📨 Replace with your EmailJS credentials
    emailjs
      .send(
        "YOUR_SERVICE_ID", // e.g. service_12345
        "YOUR_TEMPLATE_ID", // e.g. template_abcd
        templateParams,
        "YOUR_PUBLIC_KEY"   // e.g. Jn0A2bC3D4E5F6
      )
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setSubmitted(true);
          setSending(false);
        },
        (err) => {
          console.error("FAILED...", err);
          alert("Failed to send email. Please check your configuration.");
          setSending(false);
        }
      );
  };

  if (submitted) {
    return (
      <div className="checkout">
        <h2>✅ Order Confirmed!</h2>
        <p>A confirmation email was sent to <b>{email}</b>.</p>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <p>You have {cart.length} items in your cart.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" disabled={sending}>
          {sending ? "Sending..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}
