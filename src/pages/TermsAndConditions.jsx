// src/components/TermsAndConditions.js
import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="font-inter">
      {/* Hero Section */}
      <section className="py-14 lg:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-manrope font-bold text-gray-900 mb-6">
            Terms and Conditions
          </h1>
          <p className="text-base text-gray-500">
            Last Updated: June 28, 2025
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-14 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">1.</span> About Us</h2>
            <p className="text-gray-600 leading-7">
              Nova Diagnostics provides medical laboratory and diagnostic services. Throughout these Terms, “Nova Diagnostics,” “we,” “us,” and “our” refer to Nova Diagnostics, its affiliates, and authorised representatives.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">2.</span> Eligibility</h2>
            <p className="text-gray-600 leading-7">
              You must be 18 years or older to book services independently. If you are under 18 or booking on behalf of a minor or a person lacking legal capacity, you confirm you have obtained consent from a parent, legal guardian, or authorised representative.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">3.</span> Bookings</h2>
            <p className="text-gray-600 leading-7">
              You agree that all information provided during booking is true, accurate, current, and complete. We reserve the right to refuse or cancel a booking at our discretion, including for suspected misuse, fraud, or violation of these Terms.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">4.</span> Payment</h2>
            <p className="text-gray-600 leading-7">
              All fees must be paid in full prior to service delivery unless otherwise agreed in writing. Prices are subject to change without notice but will not affect confirmed bookings. We may engage third-party payment processors. You agree to their terms and conditions.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">5.</span> Refunds and Cancellations</h2>
            <p className="text-gray-600 leading-7">
              You may cancel your booking by notifying us at least 24 hours in advance. If you cancel with at least 24 hours’ notice, we will refund 90% of the payment, retaining a 10% administrative fee to cover processing costs. Cancellations less than 24 hours before your appointment or failure to attend may result in no refund. Refunds will be processed within 7–14 working days. Exceptions may apply for documented medical emergencies or bereavement, at our discretion.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">6.</span> Test Results and Interpretation</h2>
            <p className="text-gray-600 leading-7">
              Results are provided for informational purposes only and are not a substitute for medical advice, diagnosis, or treatment. Always consult your qualified healthcare provider regarding your results.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">7.</span> Use of Services</h2>
            <p className="text-gray-600 leading-7">
              You agree not to misuse our website or services. We reserve the right to suspend or terminate your access if you breach these Terms.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">8.</span> Data Protection and Privacy</h2>
            <p className="text-gray-600 leading-7">
              Your personal and health information will be handled in line with our Privacy Policy. You affirm you have read and understood our Privacy Policy.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">9.</span> Liability</h2>
            <p className="text-gray-600 leading-7">
              To the maximum extent permitted by law, we exclude liability for indirect or consequential loss, loss or corruption of data, and loss arising from your failure to follow medical advice. Nothing in these Terms excludes liability for death or personal injury caused by negligence.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">10.</span> Intellectual Property</h2>
            <p className="text-gray-600 leading-7">
              All content on our website and materials we provide is protected by intellectual property laws. You may not reproduce, distribute, or modify any content without our written consent.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">11.</span> Amendments</h2>
            <p className="text-gray-600 leading-7">
              We may update these Terms periodically. Changes take effect upon publication. Continued use of our services after changes constitutes acceptance.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">12.</span> Governing Law</h2>
            <p className="text-gray-600 leading-7">
              These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes shall be resolved through mediation or arbitration before resorting to court.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2"><span className="text-indigo-700">13.</span> Contact Us</h2>
            <p className="text-gray-600 leading-7">
              For questions, please contact us at{" "}
              <a href="mailto:support@novadiagnostics.com.ng" className="text-indigo-600">
                support@novadiagnostics.com.ng
              </a>{" "}
              or call +234 803 848 4809.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsAndConditions;
