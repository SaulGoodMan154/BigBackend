import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import {
  FaShield,
  FaBolt,
  FaStar,
  FaUsers,
} from "react-icons/fa6";

const Home = () => {
  // eslint-disable-next-line no-unused-vars
  const heroSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
  };

  const featuredGames = [
    {
      name: "PUBG Mobile",
      image: "/pubg-card.png",
      game: "pubg",
      accounts: "2,500+",
      description:
        "Premium PUBG Mobile accounts with rare skins and high ranks",
    },
    {
      name: "Free Fire",
      image: "/freefire-card.png",
      game: "freefire",
      accounts: "1,800+",
      description:
        "Elite Free Fire accounts with exclusive characters and pets",
    },
    {
      name: "Fortnite",
      image: "/fortnite-card.png",
      game: "fortnite",
      accounts: "3,200+",
      description: "Fortnite accounts with rare OG skins and battle passes",
    },
    {
      name: "Call of Duty Mobile",
      image: "/codm-card.png",
      game: "codm",
      accounts: "1,200+",
      description: "COD Mobile accounts with legendary weapons and skins",
    },
  ];

  const features = [
    {
      icon: <FaShield className="text-4xl text-green-500" />,
      title: "Secure Transactions",
      description:
        "All transactions are protected with escrow system and buyer protection",
    },
    {
      icon: <FaBolt className="text-4xl text-yellow-500" />,
      title: "Instant Delivery",
      description:
        "Get your account details instantly after successful payment",
    },
    {
      icon: <FaStar className="text-4xl text-purple-500" />,
      title: "Premium Accounts",
      description:
        "Hand-picked premium accounts with rare items and high ranks",
    },
    {
      icon: <FaUsers className="text-4xl text-blue-500" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your queries",
    },
  ];

  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "10K+", label: "Accounts Sold" },
    { number: "99.8%", label: "Success Rate" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <div className="home" style={{ fontFamily: "Space Grotesk" }}>
      {/* ── Hero Section with Video Background ── */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Looping gaming video — served locally from public/ folder */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.48 }}
        >
          <source src="/gaming-hero.mp4" type="video/mp4" />
        </video>
        {/* Gradient overlay on top of video — sits between video + content */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"
          style={{ opacity: 0.82 }}
        />
        {/* Extra dark tint for text readability */}
        <div className="absolute inset-0 bg-black" style={{ opacity: 0.3 }} />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="text-center py-20" data-aos="fade-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              BigB
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              The ultimate marketplace for buying and selling premium gaming
              accounts. Get the account of your dreams or monetize your gaming
              achievements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/marketplace"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Buy
              </Link>
              <Link
                to="/sell"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-purple-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                Sell
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular Games Cards ── */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2
            className="text-4xl font-bold text-center text-white mb-16"
            data-aos="fade-up"
          >
            Popular Games
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredGames.map((game, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Game card image */}
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.parentNode.style.background =
                        "linear-gradient(135deg, #7c3aed, #2563eb)";
                      e.target.style.display = "none";
                    }}
                  />
                  {/* Gradient fade at bottom of image into card body */}
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-800 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {game.name}
                  </h3>
                  <p className="text-gray-400 mb-4">{game.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-purple-400 font-semibold">
                      {game.accounts} available
                    </span>
                    <Link
                      to={`/marketplace/${game.game}`}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm transition-colors"
                    >
                      View All
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose BigB ── */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2
            className="text-4xl font-bold text-center text-white mb-16"
            data-aos="fade-up"
          >
            Why Choose BigB?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-blue-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-purple-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto" data-aos="fade-up">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of gamers who trust BigB for their account
              trading needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Create Account
              </Link>
              <Link
                to="/marketplace"
                className="bg-transparent border-2 border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                Browse Accounts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
