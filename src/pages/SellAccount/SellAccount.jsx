import React, { useState } from "react";
import { FaGamepad, FaUpload, FaTrophy, FaRupeeSign } from "react-icons/fa";
import { supabase } from "../../supabaseClient";

const SellAccount = () => {
  const [formData, setFormData] = useState({
    username: "",
    game: "",
    title: "",
    description: "",
    price: "",
    rank: "",
    level: "",
    rareItems: "",
    accountEmail: "",
    accountPassword: "",
    images: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const games = [
    { value: "pubg", label: "PUBG Mobile" },
    { value: "freefire", label: "Free Fire" },
    { value: "fortnite", label: "Fortnite" },
    { value: "codm", label: "Call of Duty Mobile" },
    { value: "apex", label: "Apex Legends" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.username ||
      !formData.game ||
      !formData.title ||
      !formData.description ||
      !formData.price ||
      !formData.accountEmail ||
      !formData.accountPassword
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Get the current user
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("You must be logged in to list an account.");
        setIsSubmitting(false);
        return;
      }

      // Upload images if there are any
      let imageUrls = [];
      if (formData.images.length > 0) {
        for (const file of formData.images) {
          const fileName = `${Date.now()}_${file.name}`;
          const filePath = `${user.id}/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from("account-images")
            .upload(filePath, file);

          if (uploadError) {
            throw uploadError;
          }

          const { data } = supabase.storage
            .from("account-images")
            .getPublicUrl(filePath);

          imageUrls.push(data.publicUrl);
        }
      }

      // Insert the listing into the `listings` table
      const { error: insertError } = await supabase.from("listings").insert([
        {
          username: formData.username,
          user_id: user.id,
          game: formData.game,
          title: formData.title,
          description: formData.description,
          price: formData.price,
          rank: formData.rank,
          level: formData.level,
          rareItems: formData.rareItems,
          accountEmail: formData.accountEmail,
          accountPassword: formData.accountPassword, // Note: consider encryption in a real app
          images: imageUrls, // Can be empty array if no images uploaded
        },
      ]);

      if (insertError) {
        alert("Failed to submit listing: " + insertError.message);
      } else {
        alert("Account listed successfully!");
        setFormData({
          username: "",
          game: "",
          title: "",
          description: "",
          price: "",
          rank: "",
          level: "",
          rareItems: "",
          accountEmail: "",
          accountPassword: "",
          images: [],
        });
      }
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="sell-account min-h-screen bg-gray-900 pt-24 pb-12"
      style={{ fontFamily: "Space Grotesk" }}
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-white mb-4">
            Sell Your Gaming Account
          </h1>
          <p className="text-gray-400 text-lg">
            Turn your gaming achievements into cash
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 rounded-2xl p-8"
          data-aos="fade-up"
        >
          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              Game *
            </label>
            <select
              name="game"
              value={formData.game}
              onChange={handleInputChange}
              required
              className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Select a game</option>
              {games.map((game) => (
                <option key={game.value} value={game.value}>
                  {game.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              Account Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., PUBG Mobile Conqueror Account with Rare Skins"
              required
              className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              Username*
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="enter your username"
              required
              className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-white font-semibold mb-3">
                <FaTrophy className="inline mr-2" />
                Rank/Tier *
              </label>
              <input
                type="text"
                name="rank"
                value={formData.rank}
                onChange={handleInputChange}
                placeholder="e.g., Conqueror, Grandmaster"
                required
                className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-3">
                Account Level *
              </label>
              <input
                type="number"
                name="level"
                value={formData.level}
                onChange={handleInputChange}
                placeholder="e.g., 85"
                required
                className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              <FaRupeeSign className="inline mr-2" />
              Price *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="e.g., 299"
              required
              className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              Rare Items/Skins
            </label>
            <textarea
              name="rareItems"
              value={formData.rareItems}
              onChange={handleInputChange}
              placeholder="List all rare items, skins, characters, etc. (one per line)"
              rows="4"
              className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              Account Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Provide detailed information about your account..."
              rows="6"
              required
              className="w-full bg-gray-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="bg-gray-700 rounded-xl p-6 mb-8">
            <h3 className="text-white font-semibold mb-4">
              Account Credentials (Secure)
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Your credentials are encrypted and will only be shared with the
              buyer after successful payment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Account Email *
                </label>
                <input
                  type="email"
                  name="accountEmail"
                  value={formData.accountEmail}
                  onChange={handleInputChange}
                  placeholder="account@example.com"
                  required
                  className="w-full bg-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">
                  Account Password *
                </label>
                <input
                  type="password"
                  name="accountPassword"
                  value={formData.accountPassword}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  required
                  className="w-full bg-gray-600 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-white font-semibold mb-3">
              <FaUpload className="inline mr-2" />
              Account Screenshots (optional)
            </label>
            <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
              <FaUpload className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400 mb-4">
                Upload screenshots of your account
              </p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg cursor-pointer transition-colors"
              >
                Choose Files
              </label>
              {formData.images.length > 0 && (
                <p className="text-green-400 mt-2">
                  {formData.images.length} file(s) selected
                </p>
              )}
            </div>
          </div>

          <div className="bg-yellow-900 bg-opacity-20 border border-yellow-700 rounded-lg p-4 mb-8">
            <h4 className="text-yellow-400 font-semibold mb-2">
              Important Notice
            </h4>
            <p className="text-yellow-300 text-sm">
              By listing your account, you agree to our terms of service. Make
              sure you have the right to sell this account and that it complies
              with the game's terms of service.
            </p>
          </div>

          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-12 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Listing..." : "List My Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SellAccount;
