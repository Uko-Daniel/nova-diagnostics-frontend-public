// src/components/BookTest.js
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { searchServices } from "../services/api";
import "../styles/booktest.css";

// Discount mapping: test code => discount percentage
const testDiscounts = {

};

const ILORIN_LGAs = ["Ilorin West", "Ilorin East", "Ilorin South", "Asa", "Moro","Baruteen", "Edu", "Oke Ero", "Ifelodun", "Irepodun", "Isin", "Offa", "Oyun", "Pategi"];

const BookTest = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchInputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedTests, setSelectedTests] = useState([]);
  const [homeService, setHomeService] = useState(false);
  const [userLGA, setUserLGA] = useState("");
  const [homeServiceAvailable, setHomeServiceAvailable] = useState(false);

  // Auto-fill the search bar and add preselected test if provided
  useEffect(() => {
    if (location.state?.preSelectedTest) {
      const test = location.state.preSelectedTest;
      setQuery(test.name);

      // Avoid adding duplicate tests
      if (!selectedTests.some((t) => t.testCode === test.testCode)) {
        setSelectedTests([...selectedTests, test]);
      }
    }
    // eslint-disable-next-line
  }, [location.state]);

  useEffect(() => {
    const storedLGA = localStorage.getItem("userLGA") || "";
    setUserLGA(storedLGA);

    setHomeServiceAvailable(ILORIN_LGAs.includes(storedLGA));
  }, []);

  const handleSearch = async (e) => {
    const searchTerm = e.target.value;
    setQuery(searchTerm);

    if (searchTerm.length > 1) {
      try {
        const data = await searchServices(searchTerm);
        // Exclude already-selected tests from search results
        const filteredData = data.filter(
          (test) => !selectedTests.some((t) => t.testCode === test.testCode)
        );
        setResults(filteredData);
      } catch (error) {
        console.error("Search error:", error);
      }
    } else {
      setResults([]);
    }
  };

  const addTest = (test) => {
    if (!selectedTests.some((t) => t.testCode === test.testCode)) {
      setSelectedTests([...selectedTests, test]);
      setResults(results.filter((t) => t.testCode !== test.testCode));
    }
  };

  const removeTest = (testCode) => {
    const removedTest = selectedTests.find((test) => test.testCode === testCode);
    setSelectedTests(selectedTests.filter((test) => test.testCode !== testCode));

    if (removedTest) {
      setResults([...results, removedTest]);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-NG").format(price);
  };

  /**
   * Returns the discounted price for a test if a discount is available.
   */
  const getDiscountedPrice = (test) => {
  const code = test.testCode;

  // First: try exact match
  if (testDiscounts.hasOwnProperty(code)) {
    const discountPercent = testDiscounts[code];
    return {
      discountPercent,
      discountedPrice: test.price * (1 - discountPercent)
    };
  }

  // Then: try prefix patterns (like "H*", "C*", etc.)
  for (const key in testDiscounts) {
    if (key.endsWith("*")) {
      const prefix = key.slice(0, -1);
      if (code.startsWith(prefix)) {
        const discountPercent = testDiscounts[key];
        return {
          discountPercent,
          discountedPrice: test.price * (1 - discountPercent)
        };
      }
    }
  }

  // No discount match
  return {
    discountPercent: 0,
    discountedPrice: test.price
  };
};

  // Calculate original total price (sum of test prices + home service fee if selected)
  const originalTotal =
    selectedTests.reduce((sum, test) => sum + test.price, 0) +
    (homeService && homeServiceAvailable ? 10000 : 0);

  // Calculate total using discounted prices
  const discountedTotal =
    selectedTests.reduce((sum, test) => {
      const { discountedPrice } = getDiscountedPrice(test);
      return sum + discountedPrice;
    }, 0) +
    (homeService && homeServiceAvailable ? 10000 : 0);

  // Check if any discount is applied (i.e., discounted total is lower than original)
  const discountApplied = originalTotal > discountedTotal;

  // Final total is the amount the user will book with.
  const finalTotal = discountApplied ? discountedTotal : originalTotal;

  const handleProceed = () => {
    if (selectedTests.length === 0) {
      // Instead of alert, trigger shake animation on the search input
      if (searchInputRef.current) {
        searchInputRef.current.classList.add("shake");
        // Remove the shake class after the animation completes (0.5s)
        setTimeout(() => {
          searchInputRef.current.classList.remove("shake");
        }, 500);
      }
      // Trigger vibration if available (vibrate for 300ms)
      if (navigator.vibrate) {
        navigator.vibrate(300);
      }
      return;
    }

    if (homeService && !homeServiceAvailable) {
      alert("Home service is only available in Ilorin. Please select a valid LGA.");
      return;
    }
    navigate("/booking", {
      state: {
        selectedTests,
        homeService,
        totalPrice: finalTotal,
      },
    });
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-semibold mb-4">What Brings You Here Today?</h1>

      {/* Search Input */}
      <div className="mb-4">
        <label className="block text-gray-600">Select Test</label>
        <input
          type="text"
          ref={searchInputRef}
          value={query}
          onChange={handleSearch}
          className="w-full p-2 border rounded outline-none fonts input"
          placeholder="Search for a test, scan or service..."
        />
        <ul className="border rounded mt-2 bg-white">
          {results.map((service) => (
            <li
              key={service.testCode}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => addTest(service)}
            >
              {service.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Selected Tests */}
      <div className="mb-4 flex flex-wrap">
        {selectedTests.map((test) => {
          const { discountPercent, discountedPrice } = getDiscountedPrice(test);
          const hasDiscount = discountPercent > 0;
          return (
            <span
              key={test.testCode}
              className="inline-block px-3 py-1 rounded-full m-1 bg-blue-500 text-white"
            >
              <span className="font-semibold mr-2">{test.name}</span>
              {hasDiscount && (
                <>
                  <span className="line-through text-gray-200 mr-1">
                    ₦{formatPrice(test.price)}
                  </span>
                  <span className="text-yellow-200">
                    ₦{formatPrice(discountedPrice)}
                  </span>
                </>
              )}
              <button onClick={() => removeTest(test.testCode)}>✕</button>
            </span>
          );
        })}
      </div>

      {/* Home Service Checkbox */}
      <div className="flex flex-col mb-4">
        <div className="flex items-center mb-2">
          <input
            type="checkbox"
            id="homeService"
            checked={homeService}
            onChange={(e) => {
              const checked = e.target.checked;
              setHomeService(checked);
              if (!checked) {
                setUserLGA("");
                setHomeServiceAvailable(false);
              }
            }}
            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label
            htmlFor="homeService"
            className="ml-2 text-sm text-gray-700"
          >
            Home Service (+₦10,000)
          </label>
        </div>

        {/* Show LGA Dropdown if homeService is checked */}
        {homeService && (
          <>
            <label htmlFor="lga" className="text-sm font-medium text-gray-700 mb-1">
              Select your Local Government Area (LGA):
            </label>
            <select
              id="lga"
              value={userLGA}
              onChange={(e) => {
                const selectedLGA = e.target.value;
                setUserLGA(selectedLGA);
                const available = ILORIN_LGAs.includes(selectedLGA);
                setHomeServiceAvailable(available);
                localStorage.setItem("userLGA", selectedLGA);
              }}
              className="w-full p-2 border border-gray-300 rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select LGA --</option>
              {ILORIN_LGAs.map((lga) => (
                <option key={lga} value={lga}>
                  {lga}
                </option>
              ))}
              <option value="Other">Other (Not in Ilorin)</option>
            </select>

            {/* Conditional Messages */}
            {!homeServiceAvailable && userLGA === "Other" && (
              <p className="text-red-600 text-sm mt-1">
                Home sample collection is currently limited to Ilorin. If you're outside Ilorin,
                please call{" "}
                <a href="tel:+2348063463685" className="underline">
                  +234 806 346 3685
                </a>{" "}
                to check for special arrangements.
              </p>
            )}

            {homeServiceAvailable && (
              <p className="text-green-600 text-sm mt-1">
                Home service is available in <strong>{userLGA}</strong>. A healthcare professional
                will contact you to confirm your address and appointment.
              </p>
            )}
          </>
        )}
      </div>


      {/* Total Price Section */}
      <div className="mb-4">
        <p className="text-lg font-semibold">
          {discountApplied ? (
            <>
              Discounted Total:{" "}
              <span className="line-through text-gray-500">
                ₦{formatPrice(originalTotal)}
              </span>{" "}
              <span className="text-green-600">
                ₦{formatPrice(finalTotal)}
              </span>
            </>
          ) : (
            <>Subtotal: ₦{formatPrice(finalTotal)}</>
          )}
        </p>
        <p className="text-lg font-semibold mt-2">
          Total: ₦{formatPrice(finalTotal)}
        </p>
      </div>


      <div className="relative z-50">
        <button
          onClick={handleProceed}
          className="bg-blue-600 text-white px-4 py-2 rounded-full"
        >
          Proceed to Booking
        </button>
      </div>
    </div>
  );
};

export default BookTest;
