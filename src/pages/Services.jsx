// src/components/ServicesSection.js
import React from "react";

// Example services array – update with your actual data & local images
const servicesData = [
  {
    title: "Cardiology",
    description:
      "We provide a wide range of non-invasive cardiology tests, including Ultrasound, ECG, and Stress Tests, to ensure early detection and treatment of heart conditions.",
    image: "/cardiology.jpg",
    features: [
      "Ultrasound and Colour Doppler",
      "Cardiac Stress Test",
      "Electrocardiogram Test (ECG)",
      "Spirometry Test/PFT (Pulmonary Function Test)"
    ]
  },
  {
    title: "Molecular Diagnostics",
    description:
      "Our advanced molecular testing services offer precise genetic and protein analysis, paving the way for personalized medicine and early diagnosis.",
    image: "/slide1.jpg",
    features: [
      "DNA/RNA Sequencing",
      "Gene Expression Analysis",
      "Protein Biomarker Identification"
    ]
  },
  {
    title: "Medical Imaging",
    description:
      "State-of-the-art imaging services, including CT scans and MRI, provide high-resolution images for accurate and timely diagnosis.",
    image: "/imaging.jpg",
    features: [
      "High-Resolution CT Scans",
      "Advanced MRI Technology",
      "Digital X-Ray Imaging"
    ]
  }
];

const ServicesSection = () => {
  return (
    <div className="container mx-auto px-4 py-5 mt-12 space-y-8">

      {/* Hero Section */}
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-[#212B36]">Our Services</h1>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
        Efficient and precise handling of molecular laboratory tests (DNA/RNA) and diagnostics.
Accurate and reliable results regarding Haematology, Microbiology and others.
Providing accurate and detailed interpretations of medical imaging studies
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button
            onClick={() => (window.location.href = "/book-test")}
            type="button"
            className="inline-block bg-[#242775] text-white font-medium rounded-full px-6 py-2 hover:bg-[#1f216a] transition duration-300"
          >
            Book a test
          </button>
          <button
            onClick={() => (window.location.href = "/doctors")}
            type="button"
            className="inline-block bg-[red] text-[white] font-medium rounded-full px-6 py-2 transition duration-300"
          >
            Speak to a doctor
          </button>
        </div>
      </div>

      {servicesData.map((service, index) => {
        // Alternate background colors: even index => #FCE8E4, odd index => #F3F3FE
        const bgColor = index % 2 === 0 ? "#FCE8E4" : "#F3F3FE";
        return (
          <div
            key={index}
            className={`p-6 md:p-12 rounded-lg flex flex-col md:flex-row ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            } items-center md:items-start`}
            style={{ backgroundColor: bgColor }}
          >
            {/* Image Section */}
            <div className="md:w-1/2">
              <img
                src={service.image}
                alt={service.title}
                className="rounded-lg shadow-md"
              />
            </div>
            {/* Text Section */}
            <div className="md:w-1/2 md:pl-8 mt-6 md:mt-0">
              <h2 className="text-2xl font-bold text-[#212B36] mb-4">
                {service.title}
              </h2>
              <p className="text-gray-700 mb-4">{service.description}</p>
              {service.features && service.features.length > 0 && (
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ServicesSection;
