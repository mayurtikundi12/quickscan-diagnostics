import React from 'react';
import { FileCheck } from 'lucide-react';

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl shadow-xl p-8 lg:p-12 border border-yellow-100">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mr-4">
              <FileCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Terms and Conditions</h1>
              <p className="text-sm text-gray-600 mt-1">Last Updated: November 2025</p>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              These Terms and Conditions ("Terms") govern all interactions between you and Quickscan Diagnostics, including online booking, payment, report delivery, and use of our diagnostic services.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Booking and Confirmation</h2>
              <p className="text-gray-700 leading-relaxed">
                Online bookings are confirmed only after successful payment. Appointment slots are subject to availability. We reserve the right to reschedule or cancel appointments due to equipment maintenance, emergencies, or technical issues.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Payments</h2>
              <p className="text-gray-700 leading-relaxed">
                Payments can be made through our online payment gateway. Quickscan Diagnostics does not store or process payment information directly; all transactions are processed through secure third-party providers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Packages and Offers</h2>
              <p className="text-gray-700 leading-relaxed">
                Promotional packages and offers may change without prior notice. Discounts or offers are applicable only at the time of booking and cannot be claimed retrospectively.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Delivery of Reports</h2>
              <p className="text-gray-700 leading-relaxed">
                Reports and diagnostic images will be shared online via WhatsApp, email, or our secure digital portal. We make reasonable efforts to deliver reports within the communicated time frame, but delays may occur due to technical or quality assurance processes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Accuracy and Responsibility</h2>
              <p className="text-gray-700 leading-relaxed">
                While every care is taken to ensure accuracy, Quickscan Diagnostics is not liable for typographical errors or inadvertent data discrepancies in reports or website content.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Patient Conduct</h2>
              <p className="text-gray-700 leading-relaxed">
                Users agree to provide accurate personal and medical information. Any misuse of the website or false representation may result in denial of service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Intellectual Property</h2>
              <p className="text-gray-700 leading-relaxed">
                All materials on our website, including text, design, images, and software, are owned by Quickscan Diagnostics. You may not reproduce or use them without written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-700 leading-relaxed mb-3">We shall not be liable for:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Errors caused by incorrect information provided by the user.</li>
                <li>Delays or failures caused by external factors like network issues or natural disasters.</li>
                <li>Any loss of data or unauthorized access beyond our reasonable control.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Indemnity</h2>
              <p className="text-gray-700 leading-relaxed">
                You agree to indemnify Quickscan Diagnostics, its employees, and partners against any claims arising from your misuse of the website or violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Dispute Resolution</h2>
              <p className="text-gray-700 leading-relaxed">
                In case of any disputes, efforts shall be made to resolve them amicably. If unresolved, the matter shall fall under the jurisdiction of courts in New Delhi, India.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;