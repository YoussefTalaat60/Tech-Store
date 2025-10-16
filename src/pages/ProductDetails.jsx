import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { IoMdStarHalf } from "react-icons/io";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { useParams } from "react-router-dom";
import { useProduct } from "../Context/ProductsContext";

const ProductDetails = () => {
  const { addToCart, favorites, toggleFavorite } = useProduct();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  // 🧩 Fetch single product by ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
        setMainImage(res.data.images[0]);
      } catch (error) {
        console.log("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <p className="text-center my-10 text-gray-600">Loading product...</p>
    );
  }
  if (!product) {
    return <p className="text-center my-10 text-red-500">Product Not Found</p>;
  }

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <div className="py-10">
      <div className="container mx-auto">
        {/* Product Details */}
        <div className="flex flex-col md:flex-row gap-10 bg-white shadow-lg rounded-xl p-6 border border-gray-300">
          {/* 🖼️ Product Images */}
          <div className="flex-1">
            <img
              src={mainImage}
              alt={product.title}
              className="w-[400px] h-[400px] object-contain rounded-lg shadow-md mb-4 border border-gray-300"
            />
            <div className="flex gap-3 flex-wrap">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`product-img-${index}`}
                  className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                    mainImage === img ? "border-blue-500" : "border-gray-300"
                  }`}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
          </div>

          {/* 🛍️ Product Info */}
          <div className="flex-1 space-y-4">
            <h1 className="text-3xl font-bold text-gray-800">
              {product.title}
            </h1>
            <div className="flex items-center text-yellow-500 text-lg">
              <MdOutlineStarPurple500 />
              <MdOutlineStarPurple500 />
              <MdOutlineStarPurple500 />
              <IoMdStarHalf />
              <span className="text-sm text-gray-600 ml-2">
                ({product.rating})
              </span>
            </div>
            <p className="text-xl text-green-600 font-semibold">
              ${product.price}
            </p>
            <p className="text-sm text-gray-500">Brand: {product.brand}</p>
            <p className="text-gray-700">{product.description}</p>
            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={() => handleAddToCart(product)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow"
              >
                Add to Cart
              </button>

              {/* ❤️ Favorite Button */}
              <button
                onClick={() => toggleFavorite(product)}
                className="p-3 rounded-full text-red-500 hover:bg-gray-200 transition-colors"
              >
                {isFavorite ? <FaHeart /> : <FaRegHeart />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
