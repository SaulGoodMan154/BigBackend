// src/pages/cart/cart.jsx  <-- small 'c' in filename and imports

import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import { FaTrashAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

// Small toast at top center
const Toast = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-green-600 text-white text-sm px-4 py-2 rounded-md shadow-lg z-50">
      {message}
    </div>
  );
};

const Cart = () => {
  // Load saved cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const navigate = useNavigate();

  // Fetch user on mount and listen to auth changes
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );
    return () => listener?.subscription?.unsubscribe();
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Remove single item by id
  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    setToastMessage("Item removed from cart");
    setTimeout(() => setToastMessage(""), 2000);
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  // Calculate total
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + Number(item.price),
    0
  );

  // Simulate checkout
  const handleCheckout = () => {
    if (!user) {
      alert("Please log in to proceed with checkout.");
      navigate("/login");
      return;
    }
    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const confirmPay = window.confirm(
      `Proceed to pay ₹${totalPrice.toFixed(2)} for ${
        cartItems.length
      } item(s)?`
    );
    if (confirmPay) {
      setToastMessage("Payment successful! Your order is placed.");
      clearCart();
      setTimeout(() => {
        setToastMessage("");
        navigate("/marketplace");
      }, 2000);
    }
  };

  return (
    <div
      className="min-h-screen bg-gray-900 pt-24 pb-12 px-4"
      style={{ fontFamily: "Space Grotesk" }}
    >
      {/* Toast popup */}
      <Toast message={toastMessage} />

      <div className="max-w-4xl mx-auto bg-gray-800 rounded-2xl p-8 shadow-lg">
        <h1 className="text-4xl font-bold text-white mb-6 text-center">
          Your Cart
        </h1>

        {/* User info */}
        {user ? (
          <p className="text-gray-300 mb-6 text-center">
            Logged in as:{" "}
            <strong>{user.user_metadata?.full_name || user.email}</strong>
          </p>
        ) : (
          <p className="text-yellow-400 mb-6 text-center">
            You are not logged in.{" "}
            <Link
              to="/login"
              className="underline text-purple-400 hover:text-purple-600"
            >
              Login here
            </Link>{" "}
            to proceed with checkout.
          </p>
        )}

        {/* Empty cart */}
        {cartItems.length === 0 ? (
          <div className="text-gray-400 text-center py-20">
            <p className="mb-4">Your cart is empty.</p>
            <Link
              to="/marketplace"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white py-3 px-6 rounded transition"
            >
              Browse Marketplace
            </Link>
          </div>
        ) : (
          <>
            {/* Items list */}
            <ul className="space-y-6 mb-8">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="bg-gray-700 rounded-lg flex flex-col md:flex-row md:items-center justify-between p-4 gap-4"
                >
                  {/* Image placeholder removed*/}
                  <div className="w-24 h-24 rounded-lg bg-gray-600 flex items-center justify-center text-gray-200 text-lg font-semibold">
                    {item.game?.[0] || "?"}
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <h3 className="text-white text-xl font-semibold">
                      {item.title || "Untitled"}
                    </h3>
                    <p className="text-gray-300">
                      {item.game} — Level {item.level || "N/A"}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="text-white font-bold text-lg md:mx-6">
                    ₹{item.price}
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-red-500 hover:text-red-600 transition p-2 rounded"
                    title="Remove item"
                  >
                    <FaTrashAlt size={20} />
                  </button>
                </li>
              ))}
            </ul>

            {/* Summary */}
            <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-600 pt-6">
              <div className="text-white text-2xl font-semibold mb-4 md:mb-0">
                Total: ₹{totalPrice.toFixed(2)}
              </div>

              <button
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
                className={`px-8 py-4 rounded text-xl transition ${
                  cartItems.length === 0
                    ? "bg-gray-500 cursor-not-allowed text-gray-300"
                    : "bg-purple-600 hover:bg-purple-700 text-white"
                }`}
              >
                Proceed to Payment
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
