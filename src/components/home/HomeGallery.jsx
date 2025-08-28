// src/components/home/HomeGallery.jsx
import React from "react";
import { products } from "../products";
import { Link } from "react-router-dom"; // ✅ import Link
import "./HomeGallery.css";

const discounts = [
  "20% OFF",
  "Buy 1 Get 1",
  "Flash Sale 30%",
  "Limited Offer 15%",
  "Mega Deal 50%",
  "Upto 40% OFF",
  "Extra 10% OFF",
  "Hot Deal 25%",
  "Super Saver 35%",
  "Deal of the Day",
  "Clearance Sale 45%",
  "Weekend Special 30%",
  "Buy 2 Save 20%",
  "Exclusive Offer 50%",
];

export default function HomeGallery() {
  const firstRowPattern = [3, 2, 2];
  const boxes = [];

  let i = 0;
  let patternIndex = 0;

  while (i < products.length) {
    let size;
    if (patternIndex < firstRowPattern.length) {
      size = firstRowPattern[patternIndex];
    } else {
      size = 2;
    }

    const boxProducts = products.slice(i, i + size);
    if (boxProducts.length === 0) break;

    boxes.push({
      products: boxProducts,
      discount: discounts[i % discounts.length],
    });

    i += size;
    patternIndex++;
  }

  return (
    <div className="gallery-container">
      {boxes.map((box, idx) => (
        <div className={`box-wrapper box-${box.products.length}`} key={idx}>
          <div className="discount-badge">{box.discount}</div>
          {box.products.map((product) => (
            <Link
              to={`/shop/${product.id}`} // ✅ link to ProductDetails
              key={product.id}
              className="product-card"
            >
              <img src={product.img} alt={product.name} />
              <div className="product-name">{product.name}</div>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
