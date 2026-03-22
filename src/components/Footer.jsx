// src/components/Footer.js
import React from "react";
import logo from "../assets/crest.png";
import "../styles/home.css";
import facebook from "../assets/facebook-svgrepo-com.svg";
import instagram from "../assets/instagram-svgrepo-com.svg";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Column 1: Logo & Tagline */}
        <div>
          <img src={logo} alt="Nova Diagnostics logo" className="h-12 mb-4" />
          <p className="text-sm">
            Trusted diagnostics center in Ilorin offering top-tier lab testing
            and medical imaging services.
          </p>
          <div className="flex space-x-4 mt-4">
            <a
              href="https://facebook.com/profile.php?id=61571729680133"
              target="_blank"
              rel="noreferrer"
            >
              <img src={facebook} alt="Facebook" className="h-6" />
            </a>
            <a
              href="https://instagram.com/novadiagnosticsilorin"
              target="_blank"
              rel="noreferrer"
            >
              <img src={instagram} alt="Instagram" className="h-6" />
            </a>
          </div>
        </div>

        {/* Column 2: Contact */}
        <div>
          <h3 className="font-semibold text-base mb-2">Contact</h3>
          <p className="text-sm">
            No. 1 New Yidi Rd, Gomola Building, Unity, Ilorin, Kwara
          </p>
          <p className="text-sm mt-2">
            +234 806 346 3685<br />
            +234 803 848 4809
          </p>
          <p className="text-sm mt-2">
            <a
              href="mailto:support@novadiagnostics.com.ng"
              className="text-indigo-600 hover:underline"
            >
              support@novadiagnostics.com.ng
            </a>
          </p>
        </div>

        {/* Column 3: Quick Links */}
        <div>
          <h3 className="font-semibold text-base mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="/about" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="/faq" className="hover:underline">
                FAQs
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline">
                Contact
              </a>
            </li>
            <li>
              <a href="/partner-with-us" className="hover:underline">
                Partner with Us
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Hours */}
        <div>
          <h3 className="font-semibold text-base mb-2">Opening Hours</h3>
          <ul className="text-sm mb-4">
            <li>Mon–Fri: 08:00 – 17:00</li>
            <li>Sat: 08:00 – 16:00</li>
            <li>Sun: 09:00 – 16:00</li>
          </ul>
          <div className="space-x-4 text-sm">
            <a href="/privacy" className="text-indigo-600 hover:underline">
              Privacy
            </a>
            <a href="/terms" className="text-indigo-600 hover:underline">
              Terms
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Nova Diagnostics Ltd. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
