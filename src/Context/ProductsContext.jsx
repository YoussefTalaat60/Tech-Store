// import { createContext, useContext, useEffect, useState } from "react";

// export const ProductContext = createContext();

// export const ProviderProducts = ({ children }) => {
//   const [cart, setCart] = useState(() => {
//     const saveCart = localStorage.getItem("cart");
//     return saveCart ? JSON.parse(saveCart) : [];
//   });
//   // تحديث localStorage عند تغير السلة
//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const addToCart = (product) => {
//     const exist = cart.find((item) => item.id === product.id);
//     if (exist) {
//       setCart(
//         cart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         )
//       );
//     } else {
//       setCart([...cart, { ...product, quantity: 1 }]);
//     }

//     // setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
//   };

//   const increaseQuantity = (productId) => {
//     setCart((prevCart) =>
//       prevCart.map((item) =>
//         item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
//       )
//     );
//   };

//   const decreaseQuantity = (productId) => {
//     setCart((prevCart) =>
//       prevCart.map((item) =>
//         item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
//       )
//     );
//   };
//   // Remove To Cart
//   const removeFromCart = (productId) => {
//     setCart(cart.filter((item) => item.id !== productId));
//   };

//   const clearCart = () => {
//     setCart([]);
//   };
//   const totalPrice = cart.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );
//   const taxAmount = totalPrice * 0.12; // 12% ضريبة
//   const shippingCost = totalPrice > 100 ? 0 : 10; // شحن مجاني فوق 100 دولار
//   const finalTotal = totalPrice + taxAmount + shippingCost;
//   const value = {
//     cart,
//     addToCart,
//     increaseQuantity,
//     decreaseQuantity,
//     removeFromCart,
//     clearCart,
//     totalPrice,
//     taxAmount,
//     shippingCost,
//     finalTotal,
//   };
//   return (
//     <>
//       <ProductContext.Provider value={value}>
//         {children}
//       </ProductContext.Provider>
//     </>
//   );
// };

// export const useProduct = () => {
//   const context = useContext(ProductContext);
//   if (!context) {
//     throw new Error("useProduct must be used within a ProviderProducts");
//   }
//   return context;
// };
// -----------

// import { createContext, useContext, useEffect, useState } from "react";

// export const ProductContext = createContext();

// export const ProviderProducts = ({ children }) => {
//   const [cart, setCart] = useState(() => {
//     const savedCart = localStorage.getItem("cart");
//     return savedCart ? JSON.parse(savedCart) : [];
//   });

//   const [favorites, setFavorites] = useState(() => {
//     const savedFav = localStorage.getItem("favorites");
//     return savedFav ? JSON.parse(savedFav) : [];
//   });

//   // 🧠 حفظ السلة والمفضلة في localStorage
//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   useEffect(() => {
//     localStorage.setItem("favorites", JSON.stringify(favorites));
//   }, [favorites]);

//   // 🛒 إضافة إلى السلة
//   const addToCart = (product) => {
//     const exist = cart.find((item) => item.id === product.id);
//     if (exist) {
//       setCart(
//         cart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         )
//       );
//     } else {
//       setCart([...cart, { ...product, quantity: 1 }]);
//     }
//   };

//   // ❤️ إدارة المفضلة
//   const toggleFavorite = (product) => {
//     const exist = favorites.find((item) => item.id === product.id);
//     if (exist) {
//       setFavorites(favorites.filter((item) => item.id !== product.id));
//     } else {
//       setFavorites([...favorites, product]);
//     }
//   };

//   // 🧮 حساب الأسعار
//   const totalPrice = cart.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );
//   const taxAmount = totalPrice * 0.12;
//   const shippingCost = totalPrice > 100 ? 0 : 10;
//   const finalTotal = totalPrice + taxAmount + shippingCost;

//   const value = {
//     cart,
//     favorites,
//     addToCart,
//     toggleFavorite,
//     totalPrice,
//     taxAmount,
//     shippingCost,
//     finalTotal,
//     setCart,
//   };

//   return (
//     <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
//   );
// };

// export const useProduct = () => useContext(ProductContext);
// ------------------------

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

export const ProductContext = createContext();

export const ProviderProducts = ({ children }) => {
  const [products, setProducts] = useState([]); // ✅ Products from API
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [favorites, setFavorites] = useState(() => {
    const savedFav = localStorage.getItem("favorites");
    return savedFav ? JSON.parse(savedFav) : [];
  });

  // Save cart & favorites in localStorage
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  useEffect(
    () => localStorage.setItem("favorites", JSON.stringify(favorites)),
    [favorites]
  );

  // 🛒 Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products?limit=100"); // Replace with your API
        setProducts(res.data.products);
      } catch (err) {
        console.error("Failed to fetch products from API:", err);
      }
    };
    fetchProducts();
  }, []);

  // Add to cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Toggle favorite
  const toggleFavorite = (product) => {
    const exist = favorites.find((item) => item.id === product.id);
    if (exist) {
      setFavorites(favorites.filter((item) => item.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  // Price calculation
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const taxAmount = totalPrice * 0.12;
  const shippingCost = totalPrice > 100 ? 0 : 10;
  const finalTotal = totalPrice + taxAmount + shippingCost;

  return (
    <ProductContext.Provider
      value={{
        products, // ✅ Expose products for search
        cart,
        favorites,
        addToCart,
        toggleFavorite,
        totalPrice,
        taxAmount,
        shippingCost,
        finalTotal,
        setCart,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => useContext(ProductContext);
