import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FaFilter,
  FaStar,
  FaGamepad,
  FaShield,
  FaTrophy,
} from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { supabase } from "../../supabaseClient";

// Login modal now handles Cancel by redirecting to home "/"
const LoginModal = () => {
  const navigate = useNavigate();

  const handleGoToLogin = () => {
    navigate("/login");
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-70">
      <div
        className="bg-gray-900 p-8 rounded-xl shadow-2xl text-center w-full max-w-md"
        style={{ fontFamily: "Space Grotesk" }}
      >
        <h2
          className="text-2xl text-white font-bold mb-4"
          style={{ fontFamily: "Space Grotesk" }}
        >
          Login Required
        </h2>
        <p
          className="text-gray-300 mb-6"
          style={{ fontFamily: "Space Grotesk" }}
        >
          You must log in to view the marketplace.
        </p>
        <button
          className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition"
          onClick={handleGoToLogin}
          style={{ fontFamily: "Space Grotesk" }}
        >
          Go to Login
        </button>
        <button
          className="mt-4 text-gray-400 hover:text-white underline"
          onClick={handleCancel}
          style={{ fontFamily: "Space Grotesk" }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

const Marketplace = () => {
  const { game } = useParams();
  const [user, setUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedGame, setSelectedGame] = useState(game || "all");
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState("newest");
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  const games = [
    { id: "all", name: "All Games" },
    { id: "pubg", name: "PUBG Mobile" },
    { id: "freefire", name: "Free Fire" },
    { id: "fortnite", name: "Fortnite" },
    { id: "codm", name: "Call of Duty Mobile" },
    { id: "apex", name: "Apex Legends" },
  ];

  // Check login status once on mount and listen for auth changes
  useEffect(() => {
    const getUser = async () => {
      try {
        const { data } = await supabase.auth.getUser();
        setUser(data.user);
        if (!data.user) {
          setShowLoginModal(true);
        }
      } catch {
        setShowLoginModal(true);
      }
    };

    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setUser(session.user);
          setShowLoginModal(false);
        } else {
          setUser(null);
          setShowLoginModal(true);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Fetch listings only if logged in
  useEffect(() => {
    if (!user) {
      setListings([]);
      setLoading(false);
      return;
    }

    const fetchListings = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const { data, error } = await supabase
          .from("listings")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          setErrorMsg("Error loading listings: " + error.message);
          setListings([]);
        } else if (data) {
          const normalized = data.map((item) => {
            let rareArray = [];
            if (item.rareItems) {
              if (Array.isArray(item.rareItems)) {
                rareArray = item.rareItems;
              } else if (typeof item.rareItems === "string") {
                rareArray = item.rareItems
                  .split("\n")
                  .map((s) => s.trim())
                  .filter(Boolean);
              }
            }
            return {
              id: item.id,
              username: item.username || "Unknown Seller",
              game: item.game,
              title: item.title,
              price: Number(item.price),
              rank: item.rank || "N/A",
              level: item.level || "N/A",
              rareItems: rareArray,
              image:
                item.images && item.images.length > 0 ? item.images[0] : null,
              seller: item.username || "Unknown Seller",
              rating: 4.5,
              verified: true,
              description: item.description || "",
              created_at: item.created_at,
            };
          });
          setListings(normalized);
        }
      } catch (err) {
        setErrorMsg(
          "Network or Server error while fetching listings: " + err.message
        );
        setListings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [user]);

  // Fix price range filter: swap if min > max
  let [min, max] = priceRange;
  if (min > max) [min, max] = [max, min];

  const filteredListings = listings.filter((item) => {
    const matchesGame = selectedGame === "all" || item.game === selectedGame;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPrice = item.price >= min && item.price <= max;
    return matchesGame && matchesSearch && matchesPrice;
  });

  const sortedListings = filteredListings.sort((a, b) => {
    switch (sortBy) {
      case "newest":
        if (a.created_at && b.created_at)
          return new Date(b.created_at) - new Date(a.created_at);
        if (a.created_at) return -1;
        if (b.created_at) return 1;
        return 0;
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      default:
        return 0;
    }
  });

  if (!user && showLoginModal) {
    return <LoginModal />;
  }

  return (
    <div
      className="marketplace min-h-screen bg-gray-900 pt-24 pb-12"
      style={{ fontFamily: "Space Grotesk" }}
    >
      <div className="container mx-auto px-4">
        <div className="mb-8" data-aos="fade-up">
          <h1
            className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "Space Grotesk" }}
          >
            {selectedGame === "all"
              ? "All Gaming Accounts"
              : `${games.find((g) => g.id === selectedGame)?.name} Accounts`}
          </h1>
          <p className="text-gray-400" style={{ fontFamily: "Space Grotesk" }}>
            Find the perfect gaming account to boost your gaming experience
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter pane */}
          <div
            className="lg:w-1/4 bg-gray-800 rounded-2xl p-6 sticky top-24"
            data-aos="fade-right"
            style={{ fontFamily: "Space Grotesk" }}
          >
            <h3
              className="text-xl font-bold text-white mb-6 flex items-center"
              style={{ fontFamily: "Space Grotesk" }}
            >
              <FaFilter className="mr-2" />
              Filters
            </h3>

            <div className="mb-6">
              <label
                className="block text-gray-400 mb-2"
                style={{ fontFamily: "Space Grotesk" }}
              >
                Search
              </label>
              <div className="relative">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search accounts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ fontFamily: "Space Grotesk" }}
                />
              </div>
            </div>

            <div className="mb-6">
              <label
                className="block text-gray-400 mb-2"
                style={{ fontFamily: "Space Grotesk" }}
              >
                Game
              </label>
              <select
                value={selectedGame}
                onChange={(e) => setSelectedGame(e.target.value)}
                className="w-full bg-gray-700 text-white p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                style={{ fontFamily: "Space Grotesk" }}
              >
                {games.map((game) => (
                  <option key={game.id} value={game.id}>
                    {game.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <label
                className="block text-gray-400 mb-2"
                style={{ fontFamily: "Space Grotesk" }}
              >
                Price Range
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])
                  }
                  className="w-full bg-gray-700 text-white p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ fontFamily: "Space Grotesk" }}
                />
                <span
                  className="text-gray-400"
                  style={{ fontFamily: "Space Grotesk" }}
                >
                  -
                </span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], parseInt(e.target.value) || 10000])
                  }
                  className="w-full bg-gray-700 text-white p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  style={{ fontFamily: "Space Grotesk" }}
                />
              </div>
            </div>

            <div className="mb-6">
              <label
                className="block text-gray-400 mb-2"
                style={{ fontFamily: "Space Grotesk" }}
              >
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-gray-700 text-white p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                style={{ fontFamily: "Space Grotesk" }}
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Listings area */}
          <div className="lg:w-3/4">
            <div
              className="mb-6 flex justify-between items-center"
              data-aos="fade-left"
              style={{ fontFamily: "Space Grotesk" }}
            >
              <p
                className="text-gray-400"
                style={{ fontFamily: "Space Grotesk" }}
              >
                {errorMsg ? errorMsg : `${sortedListings.length} accounts found`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {loading ? (
                <p
                  className="text-gray-400 col-span-full text-center py-16"
                  style={{ fontFamily: "Space Grotesk" }}
                >
                  Loading accounts...
                </p>
              ) : !errorMsg && sortedListings.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-64 text-center mx-auto"
                  data-aos="fade-up"
                  style={{ fontFamily: "Space Grotesk" }}
                >
                  <FaGamepad className="text-6xl text-gray-600 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-400 mb-2">
                    No accounts found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your filters or search terms
                  </p>
                </div>
              ) : (
                sortedListings.map((account, index) => (
                  <div
                    key={account.id}
                    className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    style={{ fontFamily: "Space Grotesk" }}
                  >
                    <div className="h-48 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center relative">
                      {account.image ? (
                        <img
                          src={account.image}
                          alt={account.title}
                          className="object-cover h-full w-full"
                        />
                      ) : (
                        <FaGamepad className="text-6xl text-white" />
                      )}

                      {account.verified && (
                        <div className="absolute top-3 right-3 bg-green-500 rounded-full p-1">
                          <FaShield className="text-white text-sm" />
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {account.title}
                      </h3>

                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm">
                          {games.find((g) => g.id === account.game)?.name ||
                            account.game}
                        </span>
                        <div className="flex items-center text-yellow-500">
                          <FaTrophy className="mr-1" />
                          <span className="text-sm">{account.rank}</span>
                        </div>
                      </div>

                      <p className="text-gray-400 mb-3">
                        Level {account.level}
                      </p>

                      <div className="mb-4">
                        <p className="text-gray-400 text-sm mb-1">
                          Rare Items:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {account.rareItems &&
                            account.rareItems.slice(0, 2).map((item, idx) => (
                              <span
                                key={idx}
                                className="bg-gray-700 text-purple-400 px-2 py-1 rounded text-xs"
                              >
                                {item}
                              </span>
                            ))}
                          {account.rareItems &&
                            account.rareItems.length > 2 && (
                              <span className="text-gray-500 text-xs">
                                +{account.rareItems.length - 2} more
                              </span>
                            )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-gray-400 text-sm">Seller</p>
                          <p className="text-white font-semibold">
                            {account.username || "Unknown Seller"}
                          </p>
                        </div>
                        <div className="flex items-center">
                          <FaStar className="text-yellow-500 mr-1" />
                          <span className="text-white">{account.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-green-500">
                          ₹{account.price}
                        </div>
                        <Link
                          to={`/account/${account.id}`}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-2 rounded-full transition-all duration-300"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;