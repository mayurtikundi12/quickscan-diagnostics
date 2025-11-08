import React from 'react';
import { DollarSign } from 'lucide-react';

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl shadow-xl p-8 lg:p-12 border border-yellow-100">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mr-4">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Refund and Cancellation Policy</h1>
              <p className="text-sm text-gray-600 mt-1">Last Updated: November 2025</p>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              At Quickscan Diagnostics, we aim to provide our patients with convenient and reliable diagnostic services. This Refund Policy outlines the terms for cancellations and refunds.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Appointment Cancellations</h2>
              <p className="text-gray-700 leading-relaxed">
                Appointments can be cancelled up to 24 hours before the scheduled scan or test. Cancellations made within 24 hours may not be eligible for a full refund.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Refund Eligibility</h2>
              <p className="text-gray-700 leading-relaxed mb-3">Refunds will be processed under the following conditions:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Service not provided due to technical or operational reasons.</li>
                <li>Duplicate payment made for the same booking.</li>
                <li>Appointment cancelled in accordance with cancellation policy.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Refund Process</h2>
              <p className="text-gray-700 leading-relaxed">
                Refunds are processed to the original payment method within 7–10 business days. For payments via third-party gateways, timelines depend on their policies.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. No Refund Conditions</h2>
              <p className="text-gray-700 leading-relaxed mb-3">Refunds will not be provided if:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>The patient does not show up for the appointment.</li>
                <li>The service has already been rendered (scan completed).</li>
                <li>Reports are delayed due to unavoidable technical reasons.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Contact for Refund Queries</h2>
              <p className="text-gray-700 leading-relaxed mb-3">For refund or billing queries, please contact:</p>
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

export default RefundPolicy;