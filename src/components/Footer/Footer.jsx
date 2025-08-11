import React from "react";
import { Link } from "react-router-dom";
import {
  FaGamepad,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaDiscord,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-gray-900 border-t border-gray-800"
      style={{ fontFamily: "Space Grotesk" }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link
              to="/"
              className="flex items-center space-x-2 text-white mb-4"
            >
              <FaGamepad className="text-3xl text-purple-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                BigB
              </span>
            </Link>
            <p className="text-gray-400 mb-4">
              The ultimate marketplace for buying and selling premium gaming
              accounts safely and securely.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors"
              >
                <FaTwitter className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors"
              >
                <FaDiscord className="text-xl" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/marketplace"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Marketplace
                </Link>
              </li>
              <li>
                <Link
                  to="/sell"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Sell Account
                </Link>
              </li>
              <li>
                <Link
                  to="/how-it-works"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  to="/safety"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Safety Guide
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Popular Games</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/marketplace/pubg"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  PUBG Mobile
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace/freefire"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Free Fire
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace/fortnite"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Fortnite
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace/codm"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Call of Duty Mobile
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace/apex"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Apex Legends
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center text-gray-400">
                <FaEnvelope className="mr-2" />
                <span>support@bigb.com</span>
              </div>
              <div className="flex items-center text-gray-400">
                <FaPhone className="mr-2" />
                <span>+91 9566708726</span>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-2">Support Hours</h4>
              <p className="text-gray-400 text-sm">24/7 Customer Support</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} BigB - Made by Ranjith Devaraj.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
