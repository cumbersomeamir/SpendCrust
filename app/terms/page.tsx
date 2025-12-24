import Link from 'next/link';

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Terms of Service
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Last updated: December 24, 2024
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Agreement to Terms</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              By accessing or using SpendCrust's services, you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use our services.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Description of Services</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              SpendCrust provides corporate card services, expense management, bill payment, and related financial technology services. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Account Registration</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              To use our services, you must:
            </p>
            <ul className="list-disc list-inside text-lg text-gray-600 mb-8 space-y-2">
              <li>Be at least 18 years old and have the legal capacity to enter into contracts</li>
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and update your information as necessary</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Acceptable Use</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              You agree not to:
            </p>
            <ul className="list-disc list-inside text-lg text-gray-600 mb-8 space-y-2">
              <li>Use our services for any illegal purpose or in violation of any laws</li>
              <li>Violate any third-party rights, including intellectual property rights</li>
              <li>Transmit any harmful code, viruses, or malicious software</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt our services or servers</li>
              <li>Use automated systems to access our services without permission</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Fees and Payment</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our fees are set forth in your service agreement or on our pricing page. All fees are non-refundable unless otherwise stated. You authorize us to charge your designated payment method for all fees incurred. Late payments may result in service suspension or termination.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Intellectual Property</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              All content, features, and functionality of our services, including software, text, graphics, logos, and trademarks, are owned by SpendCrust or its licensors and are protected by copyright, trademark, and other intellectual property laws.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Limitation of Liability</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, SPENDCRUST SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Termination</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We may terminate or suspend your account and access to our services immediately, without prior notice, for any reason, including breach of these Terms. Upon termination, your right to use our services will cease immediately.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Governing Law</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Changes to Terms</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify you of any material changes by posting the new Terms on this page and updating the "Last updated" date. Your continued use of our services after such modifications constitutes your acceptance of the updated Terms.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Contact Us</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              If you have questions about these Terms, please contact us at:
            </p>
            <p className="text-lg text-gray-600 mb-2">
              Email: <a href="mailto:legal@spendcrust.com" className="text-[#0A2540] hover:underline">legal@spendcrust.com</a>
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Address: SpendCrust, 123 Market Street, San Francisco, CA 94105
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

