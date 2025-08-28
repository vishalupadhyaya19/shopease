import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Left - Brand */}
      <div className="footer-brand">
        <h2>ShopEase</h2>
        <p>Your trusted e-commerce partner</p>
      </div>

      {/* Center - Links */}
      <ul className="footer-links">
        <li>
          <a href="/about">About Us</a>
        </li>
        <li>
          <a href="/shop">Shop</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
        <li>
          <a href="/faq">FAQ</a>
        </li>
      </ul>

      {/* Right - Social */}
      <div className="footer-socials">
        <FaFacebook className="social-icon" />
        <FaTwitter className="social-icon" />
        <FaInstagram className="social-icon" />
      </div>
    </footer>
  );
}
