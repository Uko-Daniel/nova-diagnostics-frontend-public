import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/navbar.css";
import SearchBar from "./SearchBar";
import primaryLogo from "../assets/crest.png";
import secondaryLogo from "../assets/cross.svg";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-[#f3f3fe] navbar relative">
      <div className="container mx-auto flex justify-between items-center py-2 px-4 z-50">
        <NavLink to="/">
          {/* Show primary logo on md+ screens, secondary on small screens */}
          <img
            src={primaryLogo}
            alt="Nova diagnostics Ltd."
            className="hidden md:block logo"
          />
          <img
            src={secondaryLogo}
            alt="Nova diagnostics Ltd."
            className="block md:hidden s-logo"
          />
        </NavLink>
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              About Us
            </NavLink>
          </li>
        </ul>
        <div className="flex items-center space-x-4">
          <SearchBar />
          {/* Mobile Menu Button */}
          <button
            className="md:hidden px-3 py-1 border rounded text-gray-700 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            Menu
          </button>
        </div>
      </div>
      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <ul className="md:hidden absolute top-full left-0 w-full bg-[#f3f3fe] flex flex-col space-y-4 p-4 z-50">
          <li>
            <NavLink
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/services"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : "inactive-link"
              }
            >
              About Us
            </NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
