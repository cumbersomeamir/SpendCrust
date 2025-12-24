import Link from 'next/link';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Privacy Policy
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
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Introduction</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              SpendCrust ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Information We Collect</h2>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Personal Information</h3>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              We collect personal information that you provide to us, including:
            </p>
            <ul className="list-disc list-inside text-lg text-gray-600 mb-8 space-y-2">
              <li>Name, email address, phone number, and job title</li>
              <li>Company name, address, and tax identification number</li>
              <li>Bank account information and payment details</li>
              <li>Identity verification documents</li>
            </ul>

            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Transaction Information</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We collect information about transactions made using our services, including merchant names, transaction amounts, dates, locations, and receipt images.
            </p>

            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Usage Information</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We collect information about how you use our services, including device information, IP address, browser type, access times, and pages viewed.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">How We Use Your Information</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-lg text-gray-600 mb-8 space-y-2">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send administrative information and updates</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, prevent, and address fraud and other illegal activities</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Information Sharing and Disclosure</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              We do not sell your personal information. We may share your information in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-lg text-gray-600 mb-8 space-y-2">
              <li>With service providers who perform services on our behalf</li>
              <li>With your accounting software providers when you enable integrations</li>
              <li>To comply with legal obligations or respond to lawful requests</li>
              <li>To protect our rights, privacy, safety, or property</li>
              <li>In connection with a business transfer or merger</li>
              <li>With your consent or at your direction</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Data Security</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Your Rights</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc list-inside text-lg text-gray-600 mb-8 space-y-2">
              <li>Access and receive a copy of your personal information</li>
              <li>Rectify inaccurate or incomplete information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to or restrict processing of your information</li>
              <li>Data portability</li>
              <li>Withdraw consent where processing is based on consent</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Contact Us</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <p className="text-lg text-gray-600 mb-2">
              Email: <a href="mailto:privacy@spendcrust.com" className="text-[#0A2540] hover:underline">privacy@spendcrust.com</a>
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

