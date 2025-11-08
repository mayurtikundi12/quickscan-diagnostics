import React from 'react';
import { Shield } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl shadow-xl p-8 lg:p-12 border border-yellow-100">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mr-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
              <p className="text-sm text-gray-600 mt-1">Last Updated: November 2025</p>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              At Quickscan Diagnostics, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
              <p className="text-gray-700 leading-relaxed mb-3">We may collect the following information:</p>
              <ul className="space-y-3">
                <li className="bg-yellow-50 p-4 rounded-lg">
                  <strong className="text-gray-900">Personal Details:</strong>
                  <span className="text-gray-700"> Name, age, gender, contact information, and address.</span>
                </li>
                <li className="bg-yellow-50 p-4 rounded-lg">
                  <strong className="text-gray-900">Medical Information:</strong>
                  <span className="text-gray-700"> Test results, images, prescriptions, and medical history relevant to diagnostics.</span>
                </li>
                <li className="bg-yellow-50 p-4 rounded-lg">
                  <strong className="text-gray-900">Payment Information:</strong>
                  <span className="text-gray-700"> Transaction data (not including card details).</span>
                </li>
                <li className="bg-yellow-50 p-4 rounded-lg">
                  <strong className="text-gray-900">Technical Information:</strong>
                  <span className="text-gray-700"> Browser type, IP address, and usage data for analytics.</span>
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
              <p className="text-gray-700 leading-relaxed mb-3">Your data is used to:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Schedule and manage diagnostic appointments.</li>
                <li>Deliver reports and images electronically (WhatsApp, email, or portal).</li>
                <li>Process payments securely.</li>
                <li>Improve our services and communication.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Consent</h2>
              <p className="text-gray-700 leading-relaxed">
                By providing your details and availing our services, you consent to the collection and use of your information in accordance with this policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Sharing of Information</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                We do not sell or rent personal information. Your data may be shared only with:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Diagnostic and laboratory staff for service delivery.</li>
                <li>Technical partners for payment processing or data hosting (under confidentiality agreements).</li>
                <li>Government or law enforcement agencies when legally required.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Retention</h2>
              <p className="text-gray-700 leading-relaxed">
                We retain reports and data for as long as necessary to fulfill medical, regulatory, and legal requirements. Patients may request copies or deletion of records by contacting us.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Security</h2>
              <p className="text-gray-700 leading-relaxed">
                We use industry-standard security measures to protect your information from unauthorized access, alteration, or destruction.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Patient Rights</h2>
              <p className="text-gray-700 leading-relaxed mb-3">You have the right to:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Request access to your personal data.</li>
                <li>Request correction or deletion of inaccurate information.</li>
                <li>Withdraw consent for non-essential communications.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-3">If you have any privacy-related concerns, contact:</p>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-700"><strong>Dr. Amit Singla</strong></p>
                <p className="text-gray-700">Email: hello.quickscan@gmail.com</p>
                <p className="text-gray-700">Phone: +91 800-800-2205</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;