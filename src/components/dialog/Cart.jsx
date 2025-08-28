// src/components/cart/CartDialog.js
import React from "react";
import { useSelector } from "react-redux";
import "./Cart.css";

export default function Cart({ onClose }) {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <button className="close-btn" onClick={onClose}>
          X
        </button>
        <h2>Shopping Cart</h2>

        {cartItems.length > 0 ? (
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.id}>
                Product #{item.id} — Qty: {item.quantity}
              </li>
            ))}
          </ul>
        ) : (
          <p>Your cart is empty</p>
        )}
      </div>
    </div>
  );
}
