import React from "react";
import { useProduct } from "../Context/ProductsContext";
import { FaTrash } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
    taxAmount,
    shippingCost,
    finalTotal,
    clearCart,
  } = useProduct();
  // console.log(cart);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-10">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        🛒 Shopping Cart
      </h1>

      {!cart || cart.length === 0 ? (
        <div className="text-center text-gray-500 text-xl py-20">
          Your cart is empty.
          <Link to="/" className="text-blue-500 underline">
            Browse items
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-6">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row items-center gap-6 bg-white shadow-md rounded-2xl p-5 hover:shadow-lg transition"
              >
                <img
                  className="w-32 h-32 object-contain rounded-lg"
                  src={item.images[0]}
                  alt={item.title}
                />

                <div className="flex-1 w-full">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                      {item.title}
                    </h2>
                    <button
                      onClick={() => {
                        if (window.confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
                          removeFromCart(item.id);
                        }
                      }}
                      className="text-red-500 hover:text-red-700 text-xl"
                    >
                      <MdDelete />
                    </button>
                  </div>

                  <p className="text-gray-500 text-sm mb-3">
                    {item.description.substring(0, 100)}...
                  </p>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        disabled={item.quantity <= 1}
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                      >
                        −
                      </button>
                      <span className="px-4 font-medium text-gray-800 bg-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-lg font-semibold text-gray-700">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="mt-10 bg-white shadow-md rounded-2xl p-6 ml-auto space-y-3  w-full ">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
              Order Summary
            </h2>
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (12%)</span>
              <span>${taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <hr />
            <div className="flex justify-between font-bold text-lg text-gray-800">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                if (window.confirm("هل أنت متأكد من تفريغ السلة؟")) {
                  clearCart();
                }
              }}
              className="w-full mt-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              🗑 Clear Cart
            </button>
            <Link to="/checkout">
              <button className="mt-3 w-full py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
