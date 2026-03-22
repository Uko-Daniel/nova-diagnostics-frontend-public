import React from "react";

const PartnerWithUs = () => {
  return (
    <div className="font-inter">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-manrope font-bold text-gray-900 mb-4">
            Partner with Nova Diagnostics
          </h1>
          <p className="text-lg text-gray-600">
            Expand your practice, serve more patients, and grow your impact through meaningful collaboration.
          </p>
          <div className="mt-6">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScEPpEqWqNIph9GTXXSzzAaR2hv3YlRLasHF0hGpWYGTgCqdg/viewform?usp=dialog"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-full transition"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* Section 1 */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4 items-center">
          <div>
            <img
              src="/images/partner_growth.svg"
              alt="Grow Your Practice"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-indigo-600 mb-4">
              Grow Your Reach
            </h2>
            <p className="text-gray-600 leading-7 mb-4">
              Receive patient referrals and connect with individuals who need your expertise. We help you expand your visibility and impact while maintaining full control of your practice.
            </p>
            <ul className="list-disc list-inside text-gray-600 marker:text-indigo-600 space-y-1">
              <li>Access a wider patient base</li>
              <li>Flexible consultation options</li>
              <li>Set your own consultation fees</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-semibold text-indigo-600 mb-4">
              Simplified Collaboration
            </h2>
            <p className="text-gray-600 leading-7 mb-4">
              We handle verification, onboarding, and appointment scheduling so you can focus on delivering care. Our secure platform keeps your information protected and patients informed.
            </p>
            <ul className="list-disc list-inside text-gray-600 marker:text-indigo-600 space-y-1">
              <li>Verified practitioner profiles</li>
              <li>Easy scheduling and coordination</li>
              <li>Secure data and payment handling</li>
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="/images/partner_secure.svg"
              alt="Secure Collaboration"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4 items-center">
          <div>
            <img
              src="/images/partner_support.svg"
              alt="Dedicated Support"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-indigo-600 mb-4">
              Dedicated Support
            </h2>
            <p className="text-gray-600 leading-7 mb-4">
              Our team is here to assist you at every stage, from onboarding to patient referrals. Whether you're an individual specialist or a large organization, we make partnership seamless.
            </p>
            <ul className="list-disc list-inside text-gray-600 marker:text-indigo-600 space-y-1">
              <li>Responsive partner success team</li>
              <li>Guidance on verification and rates</li>
              <li>Continuous collaboration improvements</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 bg-indigo-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-4">
            Ready to Partner with Us?
          </h2>
          <p className="text-lg mb-6">
            Join our network of trusted professionals making diagnostics and care more accessible.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScEPpEqWqNIph9GTXXSzzAaR2hv3YlRLasHF0hGpWYGTgCqdg/viewform?usp=dialog"
            className="inline-block bg-white text-indigo-600 hover:bg-gray-100 font-medium px-6 py-3 rounded-full transition"
          >
            Apply Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default PartnerWithUs;
