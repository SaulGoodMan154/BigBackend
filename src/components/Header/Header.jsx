// src/components/Header.jsx

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaGamepad,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { supabase } from "../../supabaseClient";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();
  const location = useLocation(); // React Router hook to detect route changes

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Check auth when component mounts
  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setIsLoggedIn(!!session?.user);
    };
    checkAuth();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsLoggedIn(!!session?.user);
      }
    );

    return () => listener?.subscription?.unsubscribe();
  }, []);

  // Update cart count on route change
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(cart.length);
    };
    updateCartCount();
  }, [location]); // runs whenever the route changes

  // Also update cart count on other triggers (storage/focus)
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(cart.length);
    };

    window.addEventListener("storage", updateCartCount);
    window.addEventListener("focus", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("focus", updateCartCount);
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    navigate("/login");
  };

  const games = [
    { name: "PUBG Mobile", path: "/marketplace/pubg" },
    { name: "Free Fire", path: "/marketplace/freefire" },
    { name: "Fortnite", path: "/marketplace/fortnite" },
    { name: "Call of Duty", path: "/marketplace/codm" },
    { name: "Apex Legends", path: "/marketplace/apex" },
  ];

  return (
    <header
      className="bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 shadow-2xl sticky top-0 z-50"
      style={{ fontFamily: "Space Grotesk" }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-white">
            <FaGamepad className="text-3xl text-purple-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              BigB
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className="text-white hover:text-purple-300 transition-colors"
            >
              Home
            </Link>

            <div className="relative group">
              <button className="text-white hover:text-purple-300 transition-colors flex items-center">
                Games
                <svg
                  className="ml-1 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                {games.map((game, index) => (
                  <Link
                    key={index}
                    to={game.path}
                    className="block px-4 py-3 text-gray-800 hover:bg-purple-50 hover:text-purple-600 transition-colors first:rounded-t-lg last:rounded-b-lg"
                  >
                    {game.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/marketplace"
              className="text-white hover:text-purple-300 transition-colors"
            >
              Marketplace
            </Link>
            <Link
              to="/sell"
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Sell Account
            </Link>
          </nav>

          {/* Right Side PC */}
          <div className="hidden lg:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link
                  to="/Profile"
                  className="text-white hover:text-purple-300 transition-colors"
                >
                  <FaUser className="text-xl" />
                </Link>

                <Link
                  to="/cart"
                  className="text-white hover:text-purple-300 transition-colors relative"
                >
                  <FaShoppingCart className="text-xl" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 min-w-[20px] flex items-center justify-center px-1">
                      {cartCount}
                    </span>
                  )}
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-white px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-white hover:text-purple-300 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-white text-2xl"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-white hover:text-purple-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/marketplace"
                className="text-white hover:text-purple-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Marketplace
              </Link>
              {games.map((game, index) => (
                <Link
                  key={index}
                  to={game.path}
                  className="text-white hover:text-purple-300 pl-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {game.name}
                </Link>
              ))}
              <Link
                to="/sell"
                className="text-white hover:text-purple-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Sell Account
              </Link>

              {!isLoggedIn && (
                <>
                  <Link
                    to="/login"
                    className="text-white hover:text-purple-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-white hover:text-purple-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}

              {isLoggedIn && (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="text-white bg-red-600 rounded px-4 py-2 hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
