// src/pages/Auth/Login.jsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient"; // Make sure this exists and has your keys

const Modal = ({ message, onClose }) => {
  if (!message) return null; // don't render if no message

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-6 max-w-sm w-full text-center relative">
        <p className="text-white mb-4">{message}</p>
        <button
          onClick={onClose}
          className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
};

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [modalMessage, setModalMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const { email, password } = formData;

    if (!email || !password) {
      setModalMessage("Please enter both email and password.");
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setModalMessage(error.message);
      } else {
        navigate("/Profile");
      }
    } catch (err) {
      setModalMessage("Login failed. " + err.message);
    }
  };

  return (
    <div
      className="min-h-screen bg-gray-900 pt-24 pb-12 flex items-center justify-center"
      style={{ fontFamily: "Space Grotesk" }}
    >
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Login
        </h1>
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-gray-700 text-white p-3 rounded-lg"
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-gray-700 text-white p-3 rounded-lg"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg"
          >
            Login
          </button>
        </form>
        <p className="text-center text-gray-400 mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="text-purple-400">
            Sign up
          </Link>
        </p>
      </div>

      {/* Modal */}
      <Modal message={modalMessage} onClose={() => setModalMessage("")} />
    </div>
  );
};

export default Login;
