import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "../products";
import "./ShopPage.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../redux/favouriteslice";

export default function ShopPage() {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minPrice, setMinPrice] = useState(0);
  const [sortOrder, setSortOrder] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categorySearch, setCategorySearch] = useState("");

  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const categories = [...new Set(products.map((p) => p.category))];

  useEffect(() => {
    let temp = products.filter(
      (p) =>
        p.price >= minPrice &&
        p.price <= maxPrice &&
        (selectedCategories.length === 0 ||
          selectedCategories.includes(p.category))
    );
    temp = applySort(temp, sortOrder);
    setFilteredProducts(temp);
  }, [minPrice, maxPrice, sortOrder, selectedCategories]);

  const applySort = (items, order) => {
    if (order === "lowToHigh") {
      return [...items].sort((a, b) => a.price - b.price);
    } else if (order === "highToLow") {
      return [...items].sort((a, b) => b.price - a.price);
    }
    return items;
  };

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "lowToHigh" ? "highToLow" : "lowToHigh"));
  };

  const handleMinChange = (e) => {
    const value = Number(e.target.value);
    if (value <= maxPrice - 50) setMinPrice(value);
  };
  const handleMaxChange = (e) => {
    const value = Number(e.target.value);
    if (value >= minPrice + 50) setMaxPrice(value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const filteredCategories = categories.filter((c) =>
    c.toLowerCase().includes(categorySearch.toLowerCase())
  );

  return (
    <div className="shop-page">
      {/* Filters */}
      <aside className="filters">
        <h3>Filters</h3>
        {/* Price, Sort, Categories (same as before) */}
      </aside>

      {/* Products */}
      <div className="shop-container">
        {filteredProducts.map((product) => (
          <div key={product.id} className="shop-card">
            <div className="card-header">
              <img src={product.img} alt={product.name} />
              <button
                className="heart-btn"
                onClick={() => dispatch(toggleFavorite(product.id))}
              >
                {favorites.includes(product.id) ? (
                  <FaHeart color="red" />
                ) : (
                  <FaRegHeart />
                )}
              </button>
            </div>
            <h3>{product.name}</h3>
            <p className="price">₹ {product.price}</p>
            <p className="short-description">{product.description}</p>
            <Link to={`/shop/${product.id}`} className="details-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
