// src/pages/AccountDetails.jsx

import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import {
  FaGamepad,
  FaTrophy,
  FaStar,
  FaUser,
  FaArrowLeft,
} from "react-icons/fa";
import { FaShield } from "react-icons/fa6";

const gamesMap = {
  pubg: "PUBG Mobile",
  freefire: "Free Fire",
  fortnite: "Fortnite",
  codm: "Call of Duty Mobile",
  apex: "Apex Legends",
};

// Small toast component
const Toast = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-sm px-4 py-2 rounded-md shadow-lg z-50">
      {message}
    </div>
  );
};

const AccountDetails = () => {
  const { id } = useParams();
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const fetchAccount = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("listings")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        setAccount(null);
      } else {
        setAccount(data);
      }
      setLoading(false);
    };
    fetchAccount();
  }, [id]);

  // Add to cart handler
  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // Prevent duplicates by id
    if (!existingCart.find((item) => item.id === account.id)) {
      existingCart.push(account);
      localStorage.setItem("cart", JSON.stringify(existingCart));
      setToastMessage("Item has been added to cart");
    } else {
      setToastMessage("Item is already in cart");
    }

    setTimeout(() => setToastMessage(""), 2000);
  };

  // Parse rareItems as array for safe display
  let rareItems = [];
  if (account?.rareItems) {
    if (Array.isArray(account.rareItems)) {
      rareItems = account.rareItems;
    } else if (typeof account.rareItems === "string") {
      rareItems = account.rareItems
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  return (
    <div
      className="min-h-screen bg-gray-900 pt-24 pb-12"
      style={{ fontFamily: "Space Grotesk" }}
    >
      {/* Toast message */}
      <Toast message={toastMessage} />

      <div className="max-w-3xl mx-auto px-4">
        {/* Back button */}
        <Link
          to="/marketplace"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-200 mb-6 transition"
        >
          <FaArrowLeft />
          Back to Marketplace
        </Link>

        {loading ? (
          <div className="text-center text-gray-300 py-24 text-xl">
            Loading...
          </div>
        ) : !account ? (
          <div className="text-center py-24">
            <FaGamepad className="text-6xl text-gray-600 mb-4 mx-auto" />
            <h2 className="text-3xl text-gray-400 font-bold mb-2">
              Account Not Found
            </h2>
            <p className="text-gray-500">
              That account does not exist or has been removed.
            </p>
          </div>
        ) : (
          <div className="bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-8">
            {/* Image area */}
            <div className="w-full md:w-1/2 flex flex-col items-center">
              {Array.isArray(account?.images) && account.images.length > 0 ? (
                <img
                  src={account.images[0]}
                  alt={account.title}
                  className="rounded-xl w-full h-64 object-cover mb-4 border border-purple-600"
                  style={{ maxWidth: "350px" }}
                />
              ) : (
                <div className="rounded-xl w-full h-64 flex items-center justify-center text-7xl text-gray-500 bg-gray-700 mb-4">
                  <FaGamepad />
                </div>
              )}
              {Array.isArray(account?.images) && account.images.length > 1 && (
                <div className="mt-2 flex gap-2">
                  {account.images.slice(1, 4).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`screenshot ${idx + 2}`}
                      className="rounded w-16 h-16 object-cover border border-gray-600"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Details area */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {account.title}
                </h2>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-purple-600 text-white px-3 py-1 rounded text-sm font-semibold">
                    {gamesMap[account.game] || account.game}
                  </span>
                  <span className="flex items-center px-2 bg-gray-700 rounded text-yellow-400 text-sm font-semibold">
                    <FaTrophy className="mr-1" /> {account.rank || "N/A"}
                  </span>
                  <span className="flex items-center px-2 bg-gray-700 rounded text-blue-300 text-sm font-semibold">
                    Level: {account.level || "N/A"}
                  </span>
                  <span className="ml-2">
                    <FaShield
                      className="inline text-green-400"
                      title="Verified"
                    />
                  </span>
                </div>

                <div className="mt-3 mb-2 flex items-baseline gap-4">
                  <span className="text-3xl font-bold text-green-400">
                    ₹{account.price}
                  </span>
                  <span className="bg-gray-900 text-gray-400 rounded px-3 py-1 text-xs">
                    Listed:{" "}
                    {account.created_at
                      ? new Date(account.created_at).toLocaleDateString()
                      : "N/A"}
                  </span>
                </div>

                {rareItems.length > 0 && (
                  <div className="mb-3">
                    <p className="text-gray-400 text-sm mb-1 font-semibold">
                      Rare Items / Skins:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {rareItems.map((item, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-700 text-purple-300 px-3 py-1 rounded text-xs"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mb-3">
                  <p className="text-gray-400 mb-1 font-semibold text-sm">
                    Description:
                  </p>
                  <p className="text-gray-200 text-base whitespace-pre-line">
                    {account.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded">
                  <FaUser className="text-purple-400" />
                  <span className="font-semibold">Seller:</span>
                  <span className="text-purple-300">
                    {account.username || "Unknown"}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-yellow-400 ml-2">
                  <FaStar />
                  <span className="font-semibold">4.5</span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <div className="mt-6">
                <button
                  onClick={handleAddToCart}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountDetails;
