import React from 'react';
import { ClipboardCheck } from 'lucide-react';

const PatientConsent = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-3xl shadow-xl p-8 lg:p-12 border border-yellow-100">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center mr-4">
              <ClipboardCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Disclaimer & Patient Consent Policy</h1>
              <p className="text-sm text-gray-600 mt-1">Last Updated: November 2025</p>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              At Quickscan Diagnostics, we are committed to transparency, patient confidentiality, and ethical medical practice. This Disclaimer & Consent Policy outlines the terms under which diagnostic services, report delivery, and online communications are provided.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. General Disclaimer</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                All diagnostic services, including scans, imaging, and pathology tests, are conducted using standard protocols and quality-controlled equipment. Reports are based on the information and images available at the time of testing. Interpretation should always be correlated with the referring physician's clinical assessment.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our reports are intended for use by qualified healthcare professionals and must not be used for self-diagnosis or self-treatment.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Diagnostic Limitations</h2>
              <p className="text-gray-700 leading-relaxed mb-3">While every effort is made to ensure accuracy:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Certain findings may require further testing or correlation with other diagnostic modalities.</li>
                <li>No diagnostic test is 100% accurate; false positives or negatives may occur.</li>
                <li>We are not responsible for diagnostic variations arising from patient movement, technical limitations, or biological factors.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Consent for Electronic Communication</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                By providing your contact details and availing our services, you expressly consent to receive your diagnostic reports, images, and related communications via:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                <li>Email</li>
                <li>WhatsApp</li>
                <li>SMS</li>
                <li>or other electronic platforms</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-3">This consent confirms your understanding that:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Electronic communications may involve minimal risk of unauthorized access despite industry-standard safeguards.</li>
                <li>Quickscan Diagnostics shall not be held liable for any unintended disclosure arising from factors beyond reasonable control, such as device compromise or third-party service errors.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security and Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                Your personal and medical information is handled per our Privacy Policy and applicable data protection laws. We use secure systems for data transmission, but absolute security cannot be guaranteed over the internet. By continuing to use our services, you acknowledge and accept these limitations.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Patient Responsibility</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Ensure that the contact details (email/phone number) you provide are correct and belong to you.</li>
                <li>Do not share your diagnostic reports with unauthorized individuals.</li>
                <li>Notify us immediately if you believe your personal data or reports have been accessed without authorization.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Liability Limitation</h2>
              <p className="text-gray-700 leading-relaxed mb-3">Quickscan Diagnostics, its staff, and affiliates shall not be responsible for:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Loss or misuse of data sent via digital channels.</li>
                <li>Misinterpretation or misuse of medical reports by third parties.</li>
                <li>Decisions made by patients without consulting a qualified physician.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Consent Acknowledgment</h2>
              <p className="text-gray-700 leading-relaxed mb-3">By booking any service, making payment, or sharing your contact details with Quickscan Diagnostics, you confirm that:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>You have read and understood this Disclaimer & Consent Policy.</li>
                <li>You consent to receive communications, reports, and medical data through the electronic means specified above.</li>
                <li>You understand and accept the diagnostic limitations and communication risks involved.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-3">For any clarification or to withdraw your consent, contact:</p>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-700"><strong>Dr. Amit Singla</strong></p>
                <p className="text-gray-700">Quickscan Diagnostics</p>
                <p className="text-gray-700">100A/6, Gautam Nagar, New Delhi – 110049</p>
                <p className="text-gray-700">Phone: +91 800-800-2205</p>
                <p className="text-gray-700">Email: hello.quickscan@gmail.com</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientConsent;