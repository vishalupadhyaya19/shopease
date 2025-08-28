// src/components/navbar/Navbar.jsx
import React, { useState } from "react";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Login from "../auth/Login";
import Signup from "../auth/Signup";
import Cart from "../dialog/Cart";
import Favorite from "../dialog/Favourite";
import { logout } from "../../redux/authslice"; // ✅ auth actions
import "./Navbar.css";

export default function Navbar() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  const favorites = useSelector((state) => state.favorites.items);
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user); // ✅ auth state

  const dispatch = useDispatch();

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/">ShopEase</Link>
      </div>

      {/* Links */}
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      {/* Search */}
      <div className="search-box">
        <input type="text" placeholder="Search products..." />
      </div>

      {/* Icons */}
      <div className="nav-icons">
        {/* ❤️ Favorites */}
        <div className="icon-wrapper">
          <FaHeart className="icon" onClick={() => setFavoritesOpen(true)} />
          <div className="dropdown">
            <h4>Favorites</h4>
            {favorites.length > 0 ? (
              <ul className="favorites-list">
                {favorites.slice(0, 3).map((id) => (
                  <li key={id}>Product #{id}</li>
                ))}
              </ul>
            ) : (
              <p>No favorites yet</p>
            )}
            {favorites.length > 3 && <p>...and more</p>}
            <p className="click-to-view">(Click heart icon to view all)</p>
          </div>
        </div>

        {/* 🛒 Cart */}
        <div className="icon-wrapper">
          <FaShoppingCart className="icon" onClick={() => setCartOpen(true)} />
          <div className="dropdown">
            <h4>Shopping Cart</h4>
            {cartItems.length > 0 ? (
              <ul className="cart-list">
                {cartItems.slice(0, 3).map((item) => (
                  <li key={item.id}>
                    Product #{item.id} — Qty: {item.quantity}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Your cart is empty</p>
            )}
            {cartItems.length > 3 && <p>...and more</p>}
            <p className="click-to-view">(Click cart icon to view full cart)</p>
          </div>
        </div>

        {/* 👤 User */}
        <div className="icon-wrapper">
          <FaUser className="icon" />
          <div className="dropdown">
            <h4>User Profile</h4>
            {user ? (
              <>
                <p>Welcome, {user.email}</p>
                <span
                  className="clickable"
                  onClick={() => dispatch(logout())} // ✅ logout
                >
                  Logout
                </span>
              </>
            ) : (
              <p>
                <span onClick={() => setLoginOpen(true)} className="clickable">
                  Login
                </span>{" "}
                /{" "}
                <span onClick={() => setSignupOpen(true)} className="clickable">
                  Signup
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {loginOpen && <Login onClose={() => setLoginOpen(false)} />}
      {signupOpen && <Signup onClose={() => setSignupOpen(false)} />}
      {cartOpen && <Cart onClose={() => setCartOpen(false)} />}
      {favoritesOpen && <Favorite onClose={() => setFavoritesOpen(false)} />}
    </nav>
  );
}
