// src/pages/Favorites.jsx
import React, { useEffect, useState } from "react";
import { useProduct } from "../Context/ProductsContext";
import { FaTrashAlt, FaShoppingCart } from "react-icons/fa";

const Favorites = () => {
  const { addToCart } = useProduct();
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ حفظ التحديثات في localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // ✅ إزالة منتج من المفضلة
  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ إضافة المنتج للسلة مع إشعار بسيط
  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`✅ تمت إضافة ${product.title} إلى السلة`);
  };

  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          ❤️ My Favorites
        </h2>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg mb-6">
              لا توجد منتجات في المفضلة حالياً.
            </p>
            <a
              href="/products"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all"
            >
              استكشف المنتجات
            </a>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={product.thumbnail || product.image}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-48 object-contain bg-gray-100"
                  />
                  <button
                    onClick={() => removeFavorite(product.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                    title="Remove from favorites"
                  >
                    <FaTrashAlt size={16} />
                  </button>
                </div>

                <div className="p-4 flex flex-col justify-between h-[160px]">
                  <h3 className="font-semibold text-gray-800 text-lg line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 font-medium mt-1">
                    ${product.price}
                  </p>

                  <button
                    onClick={() => handleAddToCart(product)}
                    className="mt-3 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-full hover:bg-blue-700 transition-all"
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Favorites;
