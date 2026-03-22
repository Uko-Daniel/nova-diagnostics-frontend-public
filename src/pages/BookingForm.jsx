import React, { useState, useEffect } from "react"; 
import { useLocation } from "react-router-dom";
import { createBooking } from "../services/api";
import logo from "../assets/crest.png"; // Ensure correct logo path
import "../styles/booking.css"

const BookingForm = () => {
  const location = useLocation();
  const [selectedTests, setSelectedTests] = useState([]);
  const [homeService, setHomeService] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  useEffect(() => {
    if (location.state) {
      setSelectedTests(location.state.selectedTests || []);
      setHomeService(location.state.homeService || false);
      setTotalPrice(location.state.totalPrice || 0);
    }
  }, [location.state]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    gender: "",
    appointmentDate: "",
    appointmentTime: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRemoveTest = (testCode) => {
    const updatedTests = selectedTests.filter((test) => test.testCode !== testCode);
    const removedTest = selectedTests.find((test) => test.testCode === testCode);

    setSelectedTests(updatedTests);
    setTotalPrice(totalPrice - removedTest.price);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }
  
    if (totalPrice <= 0) {
      setAlert({ type: "error", message: "Cannot proceed with zero amount." });
      return;
    }
  
    try {
      setIsSubmitting(true);

      const bookingData = {
        tenantId: "nova-diagnostics",
        clientName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        gender: formData.gender,
        age: formData.age,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        testCodes: selectedTests.map((t) => t.testCode),
        homeService,
        totalPrice,
        status: "pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const bookingResponse = await createBooking(bookingData);

      if (!bookingResponse) {
        throw new Error("Booking failed.");
      }

      setAlert({
        type: "success",
        message: "Booking request received. A confirmation email will be sent if available.",
      });
      setBookingConfirmed(true);

      setTimeout(() => (window.location.href = "/book-test"), 3000);
    } catch (error) {
      console.error(error);
      setAlert({
        type: "error",
        message: "Failed to confirm booking. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const minDate = `${yyyy}-${mm}-${dd}`;

 /**
 * Returns the earliest appointment time as a string in HH:MM format.
 * Ensures no earlier than opening time (08:00).
 */
  const getMinAppointmentTime = () => {
    const now = new Date();
    const selectedDate = new Date(formData.appointmentDate);

    // If no date selected yet, default to 08:00
    if (!formData.appointmentDate) {
      return "08:00";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    const openingHour = 9; // 8 AM
    const closingHour = 16; // 4 PM

    // If date is today
    if (selectedDate.getTime() === today.getTime()) {
      const inTwoHours = new Date(now.getTime() + 2 * 60 * 60 * 1000);
      const todayOpening = new Date(now);
      todayOpening.setHours(openingHour, 0, 0, 0);

      if (inTwoHours < todayOpening) {
        return "08:00";
      }

      if (inTwoHours.getHours() >= closingHour) {
        return "16:00";
      }

      const hours = inTwoHours.getHours().toString().padStart(2, "0");
      const minutes = inTwoHours.getMinutes().toString().padStart(2, "0");
      return `${hours}:${minutes}`;
    } else {
      // For future dates, always enforce opening hour
      return "08:00";
    }
  };



  // Max time is 16:00
  const maxTime = "16:00";

  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-blue-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mt-[-70px] pt-[-10px] h-[300px]">
          <img src={logo} alt="Nova Diagnostics Ltd." className="b-logo" />
        </div>

        <h2 className="text-xl font-semibold mb-4 text-center mt-[-60px]">Complete Your Booking</h2>

        {/* Alert Messages */}
        {alert.message && (
          <div className="space-y-5 mb-4">
            <div
              {...(alert.type === "error"
                ? { tabIndex: -1, "aria-labelledby": "hs-bordered-red-style-label" }
                : {})}
              className={`p-4 rounded-lg ${
                alert.type === "success"
                  ? "bg-teal-50 border-t-2 border-teal-500"
                  : "bg-red-50 border-s-4 border-red-500 dark:bg-red-800/30"
              }`}
              role="alert"
            >
              <div className="flex">
                <div className="shrink-0">
                  <span
                    className={`inline-flex justify-center items-center size-8 rounded-full border-4 ${
                      alert.type === "success"
                        ? "border-teal-100 bg-teal-200 text-teal-800"
                        : "border-red-100 bg-red-200 text-red-800 dark:border-red-900 dark:bg-red-800 dark:text-red-400"
                    }`}
                  >
                    {alert.type === "success" ? (
                      <svg
                        className="shrink-0 size-4"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                        <path d="m9 12 2 2 4-4"></path>
                      </svg>
                    ) : (
                      <svg
                        className="shrink-0 size-4"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 6 6 18"></path>
                        <path d="m6 6 12 12"></path>
                      </svg>
                    )}
                  </span>
                </div>
                <div className="ms-3">
                  <h3
                    id={alert.type === "error" ? "hs-bordered-red-style-label" : undefined}
                    className={`${alert.type === "error" ? "text-white font-semibold" : "text-gray-800 font-semibold"}`}
                  >
                    {alert.type === "success" ? "Success!" : "Error!"}
                  </h3>
                  <p className={`${alert.type === "error" ? "text-white text-sm" : "text-sm text-gray-700"}`}>
                    {alert.message}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Selected Items Display (only shown if booking is NOT confirmed) */}
        {!bookingConfirmed && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">Selected Items:</h3>
            <div className="flex flex-wrap gap-2">
              {selectedTests.map((test) => (
                <span
                  key={test.testCode}
                  className="px-3 py-1 rounded-full bg-blue-500 text-white flex items-center"
                >
                  {test.name}
                  <button className="ml-2" onClick={() => handleRemoveTest(test.testCode)}>
                    ✕
                  </button>
                </span>
              ))}
              {homeService && (
                <span className="px-3 py-1 rounded-full bg-green-500 text-white flex items-center">
                  Home Service
                </span>
              )}
            </div>
          </div>
        )}

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            className="w-full p-2 border rounded"
            placeholder="First Name"
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            className="w-full p-2 border rounded"
            placeholder="Last Name"
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            className="w-full p-2 border rounded"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="phone"
            className="w-full p-2 border rounded"
            placeholder="Phone number"
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="age"
            className="w-full p-2 border rounded"
            placeholder="Age"
            onChange={handleChange}
            required
          />
          <select name="gender" className="w-full p-2 border rounded" onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            type="date"
            name="appointmentDate"
            className="w-full p-2 border rounded"
            onChange={handleChange}
            required
            min={minDate}
          />
          <input
            type="time"
            name="appointmentTime"
            className="w-full p-2 border rounded"
            onChange={handleChange}
            required
            min={getMinAppointmentTime()}
            max={maxTime}
          />

          {/* Total Price */}
          <p className="text-lg font-semibold col-span-2">
            Total Price: ₦{new Intl.NumberFormat("en-NG").format(totalPrice)}
          </p>

          {/* Disclaimer */}
          <p className="text-gray-600 text-sm col-span-2">
            By confirming this booking, you agree to our terms and conditions and agree
            that all provided details are accurate.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 text-white px-4 py-2 rounded col-span-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Confirming..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
