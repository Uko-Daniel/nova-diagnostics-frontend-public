import React, { useState, useEffect } from "react";  
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";  
import Navbar from "./components/Navbar";  
import Footer from "./components/Footer";  
import Home from "./pages/Home";  
import Services from "./pages/Services";  
import About from "./pages/About";  
import BlogPage from "./pages/BlogPage";  
import BookTest from "./pages/BookTest";  
import BookingForm from "./pages/BookingForm";  
import BlogDetail from "./pages/BlogDetail";  
/*import SubscribeCard from "./components/SubscribeCard";*/  
import Loader from "./components/NovaLoader";  
import NotFound from "./pages/NotFound";  
import ScrollToTop from "./components/ScrollToTop";  
import TermsAndConditions from "./pages/TermsAndConditions"; 
import FAQ from "./pages/FAQ";
import PartnerWithUs from "./pages/PartnerWithUs";  
  
const App = () => {  
  
  const [loading, setLoading] = useState(true);  
  
  useEffect(() => {  
    // Simulate initial loading delay (or actual data fetching)  
    const timer = setTimeout(() => setLoading(false), 2000);  
    return () => clearTimeout(timer);  
  }, []);  
  
  if (loading) {  
    return <Loader />;  
  }  
  
  
  // Once loading is complete, render your actual app  
  return (  
    <Router>  
      <Navbar />  
      <ScrollToTop />  
      <Routes>  
        <Route path="/" element={<Home />} />  
        <Route path="/services" element={<Services />} />  
        <Route path="/blog" element={<BlogPage />} />  
        <Route path="/about" element={<About />} />  
        <Route path="/book-test" element={<BookTest />} />  
        <Route path="/booking" element={<BookingForm />} />  
        <Route path="/blogdetails/:id" element={<BlogDetail />} /> 
        <Route path="/faq" element={<FAQ />} />
        <Route path="/partner-with-us" element={<PartnerWithUs />} /> 
        <Route path="/terms" element={<TermsAndConditions />} />  
        <Route path="*" element={<NotFound />} />  
      </Routes>  
      <Footer />  
    </Router>  
  );  
};  
  
export default App;  
