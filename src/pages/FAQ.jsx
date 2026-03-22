// src/pages/FAQ.jsx

const FAQ = () => { return ( <div className="font-inter"> {/* Hero Section */} <section className="py-14 lg:py-24 bg-gray-50"> <div className="max-w-4xl mx-auto px-4 text-center"> <h1 className="text-4xl md:text-5xl font-manrope font-bold text-gray-900 mb-6"> Frequently Asked Questions </h1> <p className="text-base text-gray-500"> Last Updated: July 20, 2025 </p> </div> </section>

{/* FAQ Content */}
  <section className="py-14 lg:py-24">
    <div className="max-w-4xl mx-auto px-4 space-y-10">
      {[
        {
          question: "1. What services does Nova Diagnostics offer?",
          answer:
            "We offer a wide range of diagnostic services including haematology, clinical chemistry, microbiology, immunology, histopathology, molecular diagnostics, and radiology."
        },
        {
          question: "2. Do I need a doctor’s referral to get tested?",
          answer:
            "Not necessarily. Many tests can be requested directly, but some specialized ones may require a doctor’s referral."
        },
        {
          question: "3. How do I book an appointment?",
          answer:
            "Book online via our website, call us, or walk into our Ilorin branch."
        },
        {
          question: "4. Can I walk in without an appointment?",
          answer:
            "Yes, we accept walk-ins during our working hours."
        },
        {
          question: "5. Where is Nova Diagnostics located?",
          answer:
            "We are in Ilorin, Kwara State, Nigeria. Visit our Contact page for details."
        },
        {
          question: "6. What are your opening hours?",
          answer:
            "We’re open Monday to Saturday, 8:00 AM – 6:00 PM. Closed Sundays and public holidays."
        },
        {
          question: "7. How soon will I get my test results?",
          answer:
            "Basic tests: within 24 hours. Complex ones: 2–5 business days."
        },
        {
          question: "8. How will I receive my results?",
          answer:
            "Via email, in person, or through our secure patient portal."
        },
        {
          question: "9. Do you offer home sample collection in Ilorin?",
          answer:
            "Yes, available by appointment. Call or book online."
        },
        {
          question: "10. What payment options do you accept?",
          answer:
            "Cash, POS, bank transfer, and mobile payments (e.g., USSD, bank apps)."
        },
        {
          question: "11. Does Nova Diagnostics accept health insurance?",
          answer:
            "Yes, with selected HMOs. Contact us to confirm your provider."
        },
        {
          question: "12. Are your tests accredited or certified?",
          answer:
            "Yes, we comply with national/international standards and participate in external QA programs."
        },
        {
          question: "13. Can I consult a doctor at Nova Diagnostics?",
          answer:
            "Yes. Request a consultation through our website to connect with a licensed doctor."
        },
        {
          question: "14. What should I do to prepare for my test?",
          answer:
            "Instructions depend on the test. Fasting may be required. We’ll guide you at booking."
        },
        {
          question: "15. How do I contact Nova Diagnostics?",
          answer:
            "Phone, WhatsApp, email, or our website’s contact form."
        }
      ].map(({ question, answer }, index) => (
        <div key={index}>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            {question}
          </h2>
          <p className="text-gray-600 leading-7">{answer}</p>
        </div>
      ))}
    </div>
  </section>
</div>

); };

export default FAQ;


