const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://nova-diagnostics.onrender.com/api'; // e.g., "https://www.novadiagnostics.com.ng/api"

export const fetchDoctors = async () => {
  try {
    const response = await fetch(`${BASE_URL}/doctors`);
    if (!response.ok) throw new Error("Failed to fetch doctors.");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const searchServices = async (query) => {
  try {
    console.log(`Searching for: ${query}`);
    const response = await fetch(`${BASE_URL}/services/search?query=${query}`);
    if (!response.ok) throw new Error("Failed to search services.");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const fetchBlogs = async () => {
  try {
    const response = await fetch(`${BASE_URL}/blog`);
    if (!response.ok) throw new Error("Failed to fetch blogs.");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const createBooking = async (bookingData) => {
  try {
    console.log('Sending booking data', bookingData);
    const response = await fetch(`${BASE_URL}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData),
    });

    const data = await response.json();
    if (!response.ok) throw new Error("Booking failed.");
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const fetchBlogById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/blog/${id}`);
    if (!response.ok) throw new Error("Failed to fetch blog.");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};
