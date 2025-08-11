// src/pages/Auth/Register.jsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient"; // Make sure this file exists

const Modal = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-20 backdrop-blur-sm">
      <div className="bg-gray-800 rounded-xl p-6 max-w-sm w-full text-center relative shadow-lg">
        <p className="text-white mb-4">{message}</p>
        <button
          onClick={onClose}
          className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-5 rounded-lg transition"
        >
          ok
        </button>
      </div>
    </div>
  );
};

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [modalMessage, setModalMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setModalMessage("");

    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      setModalMessage("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setModalMessage("Passwords do not match.");
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setModalMessage(error.message);
      } else {
        setModalMessage(
          "Registration successful! Please check your email to confirm your account."
        );
        setFormData({ name: "", email: "", password: "", confirmPassword: "" });
      }
    } catch (err) {
      setModalMessage("Registration failed. " + err.message);
    }
  };

  const handleModalClose = () => {
    // Navigate only if modal message was success
    if (
      modalMessage ===
      "Registration successful! Please check your email to confirm your account."
    ) {
      navigate("/login");
    }
    setModalMessage("");
  };

  return (
    <div
      className="min-h-screen bg-gray-900 pt-24 pb-12 flex items-center justify-center"
      style={{ fontFamily: "Space Grotesk" }}
    >
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Register
        </h1>
        <form className="space-y-6" onSubmit={handleRegister}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-gray-700 text-white p-3 rounded-lg"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-gray-700 text-white p-3 rounded-lg"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-gray-700 text-white p-3 rounded-lg"
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full bg-gray-700 text-white p-3 rounded-lg"
          />
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg"
          >
            Register
          </button>
        </form>
        <p className="text-center text-gray-400 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-400">
            Login
          </Link>
        </p>
      </div>

      {/* Modal */}
      <Modal message={modalMessage} onClose={handleModalClose} />
    </div>
  );
};

export default Register;
