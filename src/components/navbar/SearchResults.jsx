import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useProduct } from "../../Context/ProductsContext";

const SearchResults = () => {
  const location = useLocation();
  const { products } = useProduct();
  const [query, setQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("q") || "";
    setQuery(q);

    if (q) {
      setFilteredProducts(
        products.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))
      );
    } else {
      setFilteredProducts(products); // Show all products if search is empty
    }
  }, [location.search, products]);

  return (
    <div className="p-6">
      {query && (
        <h2 className="text-xl font-bold mb-4">
          Search results for: <span className="text-blue-600">{query}</span>
        </h2>
      )}

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Link
              to={`/products/${product.id}`}
              key={product.id}
              className="bg-white shadow-md p-3 rounded-lg hover:scale-105 transition-transform"
            >
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-40 object-cover rounded-md mb-2"
              />
              <h3 className="text-sm font-semibold truncate">
                {product.title}
              </h3>
              <p className="text-green-600 font-bold">${product.price}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          {query ? "No matching products found" : "No products available"}
        </p>
      )}
    </div>
  );
};

export default SearchResults;
