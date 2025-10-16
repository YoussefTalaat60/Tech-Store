import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 pt-12 pb-6 mt-12 border-t border-gray-200">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* 🟦 العمود 1 - البراند */}
        <div>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">TechStore</h2>
          <p className="text-gray-600 leading-relaxed">
            Your one-stop destination for the latest and most reliable tech
            products at unbeatable prices.
          </p>

          <div className="flex gap-4 mt-5">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
              (Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm"
                >
                  <Icon size={16} />
                </a>
              )
            )}
          </div>
        </div>

        {/* 🟦 العمود 2 - روابط مهمة */}
        <div>
          <h3 className="text-xl font-semibold text-blue-600 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <a href="/" className="hover:text-blue-600 transition">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-blue-600 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-blue-600 transition">
                Shop
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-blue-600 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* 🟦 العمود 3 - الدعم */}
        <div>
          <h3 className="text-xl font-semibold text-blue-600 mb-4">Support</h3>
          <ul className="space-y-3">
            <li>
              <a href="#" className="hover:text-blue-600 transition">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600 transition">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600 transition">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* 🟦 العمود 4 - تواصل معنا */}
        <div>
          <h3 className="text-xl font-semibold text-blue-600 mb-4">
            Contact Us
          </h3>
          <ul className="space-y-4 text-gray-600">
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-600" />
              <span>123 Tech Street, New York, USA</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-blue-600" />
              <span>01123466515</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-blue-600" />
              <span>support@techstore.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 🔹 الخط السفلي */}
      <div className="border-t border-gray-200 mt-10 pt-5 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-blue-600">Youssef</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
