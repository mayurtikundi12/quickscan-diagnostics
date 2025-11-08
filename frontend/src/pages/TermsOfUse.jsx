import React from 'react';
import { FileText } from 'lucide-react';

const TermsOfUse = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl shadow-xl p-8 lg:p-12 border border-yellow-100">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mr-4">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Terms of Use</h1>
              <p className="text-sm text-gray-600 mt-1">Last Updated: November 2025</p>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              Welcome to Quickscan Diagnostics ("we," "our," or "us"). By accessing or using our website, booking platform, or any of our online services, you ("you," "your," or "user") agree to comply with and be bound by these Terms of Use.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. General Information</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Quickscan Diagnostics is a medical diagnostics and imaging service provider offering online booking of scans, diagnostic packages, and online report sharing.
              </p>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-700"><strong>Registered Address:</strong> 100A/6, Gautam Nagar, New Delhi, 110049</p>
                <p className="text-gray-700"><strong>Contact Person:</strong> Dr. Amit Singla</p>
                <p className="text-gray-700"><strong>Phone:</strong> +91 800-800-2205</p>
                <p className="text-gray-700"><strong>Email:</strong> hello.quickscan@gmail.com</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Acceptance of Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                By using this website or availing our services, you confirm that you have read, understood, and agreed to these Terms of Use and all applicable laws. If you do not agree, you must not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Services</h2>
              <p className="text-gray-700 leading-relaxed mb-3">We provide facilities for:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Online booking of diagnostic scans and tests</li>
                <li>Online payments for services</li>
                <li>Delivery of reports and images through digital channels (including WhatsApp and email)</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                We reserve the right to modify or discontinue any service temporarily or permanently, without prior notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Eligibility</h2>
              <p className="text-gray-700 leading-relaxed">
                You must be at least 18 years of age to use our services. Minors may use the website only under supervision of a parent or guardian.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Use of Information</h2>
              <p className="text-gray-700 leading-relaxed">
                All content, including text, graphics, logos, and images, is the property of Quickscan Diagnostics and may not be copied or redistributed without written consent.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Health Disclaimer</h2>
              <p className="text-gray-700 leading-relaxed">
                Information provided through the website or reports is for medical diagnostic purposes only and should not be used as a substitute for direct consultation with a qualified physician.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Payments</h2>
              <p className="text-gray-700 leading-relaxed">
                Payments for services booked online must be made via our secure payment gateway. We do not store your card or banking details. All payments are subject to successful transaction confirmation.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cancellation & Refund</h2>
              <p className="text-gray-700 leading-relaxed">
                Cancellations may be accepted up to 24 hours before the scheduled scan time. Refunds are subject to the Refund Policy mentioned separately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                Use of our services implies consent to our Privacy Policy, which governs how we collect and handle your personal information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitation of Liability</h2>
              <p className="text-gray-700 leading-relaxed">
                Quickscan Diagnostics is not responsible for any indirect, incidental, or consequential damages arising from your use of our website or services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Governing Law</h2>
              <p className="text-gray-700 leading-relaxed">
                These Terms shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in New Delhi, India.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-3">For any questions regarding these Terms, please contact:</p>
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

export default TermsOfUse;