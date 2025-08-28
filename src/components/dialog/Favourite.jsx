import React from "react";
import { useSelector } from "react-redux";
import "./Favourite.css"; // reuse same styling as cart dialog

export default function Favorite({ onClose }) {
  const favorites = useSelector((state) => state.favorites.items);

  return (
    <div className="dialog-overlay">
      <div className="dialog">
        <button className="close-btn" onClick={onClose}>
          X
        </button>
        <h2>Your Favorites</h2>
        {favorites.length > 0 ? (
          <ul>
            {favorites.map((id) => (
              <li key={id}>Product #{id}</li>
            ))}
          </ul>
        ) : (
          <p>No favorites yet</p>
        )}
      </div>
    </div>
  );
}
