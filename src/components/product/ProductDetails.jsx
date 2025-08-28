import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../products";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartslice"; // ✅ import action
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const dispatch = useDispatch();

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-details">
      <img src={product.img} alt={product.name} />
      <div className="details-info">
        <h1>{product.name}</h1>
        <p className="price">₹ {product.price}</p>
        <p className="description">{product.description}</p>
        <button
          className="add-to-cart"
          onClick={() => dispatch(addToCart(product.id))}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
