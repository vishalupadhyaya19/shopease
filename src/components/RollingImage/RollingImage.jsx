import React, { useState, useEffect } from "react";
import rollingimage1 from "../../assets/rolling1.jpg";
import rollingimage2 from "../../assets/rolling2.jpg";
import rollingimage3 from "../../assets/rolling3.jpg";
import "./RollingImage.css";

const images = [rollingimage1, rollingimage2, rollingimage3];

export default function RollingImage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Change image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rolling-image-container">
      <img
        src={images[currentIndex]}
        alt="Advertisement"
        className="rolling-image"
      />

      {/* Dots */}
      <div className="dots-container">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${currentIndex === index ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)} // 👈 click to navigate
          ></span>
        ))}
      </div>
    </div>
  );
}
