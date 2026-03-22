// src/components/SearchBar.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchServices } from "../services/api";
import "../styles/searchbar.css";
import icon from "../assets/search.png";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Function to call the search API
  const handleSearch = async (e) => {
    const searchTerm = e.target.value;
    setQuery(searchTerm);

    if (searchTerm.trim() === "") {
      setResults([]);
      setIsDropdownOpen(false);
      setError(null);
      return;
    }

    try {
      const data = await searchServices(searchTerm);
      setResults(data);
      setIsDropdownOpen(true);
      setError(null);
    } catch (err) {
      console.error("Search error:", err);
      setError("Unable to connect to the server. Please try again later.");
      setIsDropdownOpen(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest("#search-container")) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Handle item selection
  const handleTestClick = (test) => {
    navigate("/book-test", { state: { preSelectedTest: test } });
    setIsDropdownOpen(false);
  };

  return (
    <div id="search-container">
      {/* Search Input Box */}
      <div className="relative">
        <img
          src={icon}
          alt="Search"
          className="absolute top-1.5 right-2 h-6 w-6"
        />
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          className="w-full py-2 px-3 border-none text-sm focus:outline-none focus:ring-0 pr-10"
          placeholder="Search tests..."
        />
      </div>
      {/* Error Message */}
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      {/* Search Results Dropdown */}
      {isDropdownOpen && results.length > 0 && (
        <div className="absolute right-0 z-50 w-56 bg-white rounded-lg shadow-lg mt-1 border border-gray-200">
          <div className="max-h-40 overflow-y-auto p-2">
            {results.map((service) => (
              <div
                key={service.testCode}
                onClick={() => handleTestClick(service)}
                className="cursor-pointer p-2 text-sm text-gray-800 hover:bg-gray-100 rounded-lg transition"
              >
                {service.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
