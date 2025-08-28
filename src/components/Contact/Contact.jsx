import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
} from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p className="intro">
        Have questions or feedback? Our customer support team at ShopEase is
        here to help! Reach out through any of the following ways.
      </p>

      {/* Contact Information */}
      <div className="contact-info">
        <div className="info-card">
          <FaEnvelope className="info-icon" />
          <h4>Email</h4>
          <a href="mailto:support@shopease.com">support@shopease.com</a>
        </div>

        <div className="info-card">
          <FaPhone className="info-icon" />
          <h4>Phone</h4>
          <a href="tel:+911234567890">+91 123 456 7890</a>
        </div>

        <div className="info-card">
          <FaMapMarkerAlt className="info-icon" />
          <h4>Address</h4>
          <p>123 Market Street, Guwahati, Assam</p>
        </div>

        <div className="info-card">
          <FaClock className="info-icon" />
          <h4>Working Hours</h4>
          <p>Monday–Friday, 9:00 AM – 6:00 PM</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form">
        <h2>Send us a message</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="6" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      {/* Social Links */}
      <div className="social-links">
        <p>Or reach us via social media:</p>
        <div className="icons">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaFacebook />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
        </div>
      </div>

      {/* Optional Google Map Embed */}
      <div className="map-container">
        <iframe
          title="ShopEase Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.1234567890!2d91.7571234!3d26.1445678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a59f1e1234567%3A0xabcdef1234567890!2s123%20Market%20Street%2C%20Guwahati!5e0!3m2!1sen!2sin!4v1693154400000"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
