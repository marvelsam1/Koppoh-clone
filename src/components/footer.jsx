import React, { useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Add your subscription logic here
    console.log("Subscribing email:", email);
    setEmail("");
  };

  return (
    <footer className="bg-[#2d2f87] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/20">
        <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Subscribe to our Newsletters
              </h2>
              <p className="text-white/90 text-sm md:text-base">
                Get business tips, industry insights, and updates on new
                features delivered straight to your inbox!
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-3"
            >
              <div className="flex-1 lg:min-w-[350px]">
                <label htmlFor="email" className="block text-sm mb-2">
                  Enter your email address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-transparent border-2 border-white/30 text-white placeholder:text-white/50 focus:outline-none focus:border-white transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-6 text-sm py-4 bg-white text-[#2d2f87] rounded-lg font-semibold hover:bg-white/90 transition-colors self-end"
              >
                Subscribe now
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-3xl font-bold">
                <span className="text-white tracking-wider">koppoh</span>
              </div>
            </div>
            <p className="text-white/90 text-sm mb-6 max-w-md">
              Koppoh helps you to prepare fundraising documentation that meets
              prospective investors' needs.
            </p>

            <div className="mb-6">
              <h3 className="font-semibold mb-3">Contact us</h3>
              <div className="space-y-2 text-sm">
                <p>hello@koppoh.com</p>
                <p>+234 (0) 706 083 9202</p>
                <p>100 Lugard Avenue, Ikoyi, Lagos, Nigeria</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-lg" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-lg" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <FaXTwitter className="text-lg" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  About us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Blog/news
                </a>
              </li>
            </ul>
          </div>

          {/* Solution Links */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Solution</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Our Solutions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Apply for Fund
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors"
                >
                  Become an Investor
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-white/70 text-center md:text-left">
            Powered by{" "}
            <a href="#" className="text-white font-semibold hover:underline">
              Alpha African Advisory
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
