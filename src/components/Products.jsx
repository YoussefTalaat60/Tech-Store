import { MdOutlineStarPurple500 } from "react-icons/md";
import { IoMdStarHalf } from "react-icons/io";
import { FaCartArrowDown, FaHeart, FaRegHeart, FaShare } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useProduct } from "../Context/ProductsContext";
import React, { useState } from "react";

const Products = ({ product }) => {
  const { addToCart, toggleFavorite, favorites } = useProduct();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
  };

  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <div className="relative group bg-white shadow-md rounded-lg p-4 transition-transform hover:scale-105 duration-300">
      <Link to={`products/${product.id}`}>
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-48 object-cover rounded-md mb-4"
        />
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {product.title}
        </h3>
        <div className="text-xl font-bold text-green-600 mt-2">
          ${product.price}
        </div>
        <div className="flex items-center text-yellow-500 text-sm my-4">
          <MdOutlineStarPurple500 />
          <MdOutlineStarPurple500 />
          <MdOutlineStarPurple500 />
          <IoMdStarHalf />
          <span className="ml-1 text-gray-700">{product.rating}</span>
        </div>
      </Link>

      <div className="absolute top-4 right-4 flex flex-col justify-center items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* 🛒 زر الإضافة للسلة */}
        <span
          onClick={handleAddToCart}
          className={`p-2 rounded-full cursor-pointer transition-colors ${
            added
              ? "bg-green-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <FaCartArrowDown />
        </span>

        {/* ❤️ زر المفضلة */}
        <span
          onClick={() => toggleFavorite(product)}
          className={`p-2 rounded-full cursor-pointer transition-colors ${
            isFavorite
              ? "bg-red-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {isFavorite ? <FaHeart /> : <FaRegHeart />}
        </span>

        {/* 🔗 مشاركة */}
        <span className="bg-gray-200 hover:bg-gray-300 p-2 rounded-full text-gray-700 cursor-pointer">
          <FaShare />
        </span>
      </div>
    </div>
  );
};

export default Products;
