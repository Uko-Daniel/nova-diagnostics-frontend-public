// src/pages/PrivacyPolicy.jsx

const PrivacyPolicy = () => {
  return (
    <div className="font-inter">
      {/* Hero Section */}
      <section className="py-14 lg:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-manrope font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-base text-gray-500">
            Last Updated: June 28, 2025
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-14 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">1. Consent</h2>
            <p className="text-gray-600 leading-7">
              By using our website or services, you consent to the collection and processing of your personal data in accordance with this Privacy Policy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">2. Age Restriction</h2>
            <p className="text-gray-600 leading-7">
              You affirm you are 18 years or older. If under 18, a parent or legal guardian must provide consent. We reserve the right to verify age and consent at any time.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">3. Information We Collect</h2>
            <p className="text-gray-600 leading-7">
              <strong>A. Information You Provide:</strong> contact details, health data, payment information, and any other information you submit.<br/>
              <strong>B. Information Collected Automatically:</strong> IP address, device type, browser data, usage statistics, and cookies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">4. How We Use Your Information</h2>
            <p className="text-gray-600 leading-7">
              We use your data to manage bookings, verify identity, process payments, communicate appointment details, improve our services, and comply with legal obligations.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">5. Health Information</h2>
            <p className="text-gray-600 leading-7">
              Your health information is confidential and shared only with our medical team, authorised healthcare providers, or regulators as required by law.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">6. Data Sharing and Transfers</h2>
            <p className="text-gray-600 leading-7">
              We do not sell your data. We may share with service providers under contract, or legal authorities when required. For transfers outside Nigeria, we ensure adequate safeguards.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">7. Data Retention</h2>
            <p className="text-gray-600 leading-7">
              We retain your data as long as necessary to fulfill service obligations, comply with legal requirements, or resolve disputes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">8. Security</h2>
            <p className="text-gray-600 leading-7">
              We implement encryption, firewalls, and access controls to protect your information, but no system is completely secure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">9. Your Rights</h2>
            <p className="text-gray-600 leading-7">
              You have the right to access, correct, delete, or restrict processing of your personal data, and to withdraw consent at any time. To exercise these rights, contact us at the details below.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">10. Cookies</h2>
            <p className="text-gray-600 leading-7">
              We use cookies to enhance your experience, analyze site usage, and support security. You may disable cookies in your browser settings, but this may affect functionality.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">11. Changes to This Policy</h2>
            <p className="text-gray-600 leading-7">
              We may update this Privacy Policy from time to time. Changes take effect upon publication, and your continued use signifies acceptance.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">12. Contact Us</h2>
            <p className="text-gray-600 leading-7">
              For questions or to exercise your data rights, email us at{" "}
              <a href="mailto:support@novadiagnostics.com.ng" className="text-indigo-600">
                support@novadiagnostics.com.ng
              </a>{" "}
              or call <a href="tel:+234 816 560 1477" className="text-indigo-600">+234 816 560 1477</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
