import Link from 'next/link';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Have questions? We're here to help. Reach out to our team for support, sales inquiries, or partnerships.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Sales</h3>
                  <p className="text-gray-600 mb-1">Interested in learning more about SpendCrust?</p>
                  <a href="mailto:sales@spendcrust.com" className="text-[#0A2540] hover:underline font-medium">
                    sales@spendcrust.com
                  </a>
                  <p className="text-gray-600 mt-2">1-800-SPENDCRUST</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Support</h3>
                  <p className="text-gray-600 mb-1">Need help with your account or have a technical question?</p>
                  <a href="mailto:support@spendcrust.com" className="text-[#0A2540] hover:underline font-medium">
                    support@spendcrust.com
                  </a>
                  <p className="text-gray-600 mt-2">Available 24/7</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Partnerships</h3>
                  <p className="text-gray-600 mb-1">Interested in partnering with us?</p>
                  <a href="mailto:partners@spendcrust.com" className="text-[#0A2540] hover:underline font-medium">
                    partners@spendcrust.com
                  </a>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Press & Media</h3>
                  <p className="text-gray-600 mb-1">Media inquiries and press releases</p>
                  <a href="mailto:press@spendcrust.com" className="text-[#0A2540] hover:underline font-medium">
                    press@spendcrust.com
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  >
                    <option value="">Select a topic</option>
                    <option value="sales">Sales Inquiry</option>
                    <option value="support">Support Request</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0A2540] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Office Locations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">San Francisco</h3>
              <p className="text-gray-600">123 Market Street</p>
              <p className="text-gray-600">San Francisco, CA 94105</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">New York</h3>
              <p className="text-gray-600">456 Broadway</p>
              <p className="text-gray-600">New York, NY 10013</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">London</h3>
              <p className="text-gray-600">789 King's Road</p>
              <p className="text-gray-600">London, UK SW3 4RD</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

