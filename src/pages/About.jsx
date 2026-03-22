// src/components/About.js
import React from "react";
import CountUp from "../components/CountUp";

const About = () => {
  return (
    <div className="font-inter">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pioneering Diagnostics for a Healthier Tomorrow
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            At Nova Diagnostics, our mission is to empower individuals and healthcare providers with cutting-edge diagnostic solutions that improve lives.
          </p>
        </div>
      </section>

      {/* Image and Intro */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-4 items-center">
          <img
            src="http://localhost:3000/slide1.jpg"
            alt="Nova Diagnostics"
            className="rounded-xl object-cover w-full"
          />
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <p className="text-gray-600 text-lg">
              Founded on the principles of innovation, accuracy, and trust, Nova Diagnostics Ltd. is committed to delivering exceptional diagnostic services tailored to the unique needs of every patient and partner.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div className="bg-gray-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To redefine diagnostics in Nigeria by combining technology, expertise, and compassion to deliver accessible, reliable, and timely healthcare insights.
            </p>
          </div>
          <div className="bg-gray-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600">
              A world where everyone has the knowledge and tools to make informed health decisions through accurate diagnostics.
            </p>
          </div>
        </div>
      </section>

      {/* Values / Pillars */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
              <h4 className="text-xl font-semibold text-indigo-600 mb-2">
                Innovation
              </h4>
              <p className="text-gray-600">
                We leverage the latest technology to stay ahead and deliver precision diagnostics.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
              <h4 className="text-xl font-semibold text-indigo-600 mb-2">
                Integrity
              </h4>
              <p className="text-gray-600">
                Transparency and trust guide every decision we make.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
              <h4 className="text-xl font-semibold text-indigo-600 mb-2">
                Excellence
              </h4>
              <p className="text-gray-600">
                Our team is committed to quality and exceeding expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Our Impact in Numbers
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-4xl font-bold text-indigo-600">
                <CountUp target={20} suffix="+" />
              </p>
              <p className="text-gray-600 mt-2">Years of Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-indigo-600">
                <CountUp target={33600} suffix="+" />
              </p>
              <p className="text-gray-600 mt-2">Satisfied Clients</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-indigo-600">
                <CountUp target={300} suffix="+" />
              </p>
              <p className="text-gray-600 mt-2">Diagnostic Services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-indigo-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Partner with Us?
          </h2>
          <p className="text-lg mb-8">
            Join hundreds of organizations and individuals benefiting from advanced diagnostics.
          </p>
          <a
            href="/partner-with-us"
            className="inline-block bg-white text-indigo-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition"
          >
            Partner With Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
