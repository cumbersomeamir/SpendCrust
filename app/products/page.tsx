import Link from 'next/link';

export default function Products() {
  const products = [
    {
      title: 'Corporate Cards',
      description: 'Virtual and physical cards with built-in controls and real-time notifications. Issue unlimited cards instantly, set spending limits by department or project, and get notified of every transaction in real-time.',
      features: ['Unlimited cards', 'Real-time notifications', 'Spending controls', 'Instant issuance', '1.5% cashback on all purchases', 'Merchant category restrictions'],
      link: '/products/cards',
      stat: 'Issue cards in under 60 seconds',
    },
    {
      title: 'Bill Pay',
      description: 'Automate vendor payments and eliminate manual work. Schedule recurring payments, set up approval workflows, and pay vendors in their local currency with transparent fees.',
      features: ['Automated payments', 'Vendor management', 'Payment scheduling', 'Multi-currency support', 'Approval workflows', 'Payment analytics'],
      link: '/products/bill-pay',
      stat: 'Reduce AP processing time by 80%',
    },
    {
      title: 'Expense Management',
      description: 'Streamline expense reports with automatic categorization. AI-powered receipt capture, policy enforcement, and seamless approval workflows that work on mobile and desktop.',
      features: ['Receipt capture', 'Auto-categorization', 'Policy enforcement', 'Approval workflows', 'Mobile app', 'Advanced reporting'],
      link: '/products/expenses',
      stat: '90% reduction in manual data entry',
    },
    {
      title: 'Accounting Integration',
      description: 'Sync automatically with QuickBooks, NetSuite, Xero, and more. Real-time transaction sync, smart categorization, and custom field mapping that matches your chart of accounts.',
      features: ['Real-time sync', 'Multiple integrations', 'Custom mapping', 'Error handling', 'Period closing', 'Receipt matching'],
      link: '/products/accounting',
      stat: '70% faster month-end close',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Products that power your business
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Everything you need to manage spend, all in one platform. Built for modern finance teams who demand control, visibility, and automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-center"
              >
                Get Started
              </Link>
              <Link
                href="/demo"
                className="bg-white text-[#0A2540] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
              >
                Schedule Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl p-8 md:p-12 hover:shadow-2xl transition-shadow border border-gray-100"
              >
                <div className="w-16 h-16 bg-[#0A2540] rounded-lg mb-8 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h2>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="text-sm font-semibold text-blue-900 mb-1">Key Benefit</div>
                  <div className="text-lg text-blue-700">{product.stat}</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg
                        className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700 text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={product.link}
                  className="inline-block bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SpendCrust Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Finance Teams Choose SpendCrust
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built by finance professionals, for finance professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">3x</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Faster Implementation</h3>
              <p className="text-gray-600 leading-relaxed">
                Get up and running in days, not months. Our intuitive platform requires minimal training, and our dedicated onboarding team ensures a smooth transition from day one.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">50+</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Accounting Integrations</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect seamlessly with QuickBooks, NetSuite, Xero, Sage, Oracle, SAP, and more. Custom integrations available for enterprise customers with unique requirements.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">24/7</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Support & Monitoring</h3>
              <p className="text-gray-600 leading-relaxed">
                Round-the-clock support from our expert team. Proactive monitoring ensures 99.9% uptime, and our security team works 24/7 to protect your data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Comparison Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              All-in-One vs. Point Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Why choose multiple tools when one platform does it all?
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">SpendCrust</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500">Traditional Solutions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { feature: 'Corporate Cards', spendcrust: '✓ Included', traditional: 'Separate vendor' },
                    { feature: 'Bill Pay', spendcrust: '✓ Included', traditional: 'Separate vendor' },
                    { feature: 'Expense Management', spendcrust: '✓ Included', traditional: 'Separate vendor' },
                    { feature: 'Accounting Sync', spendcrust: '✓ Included', traditional: 'Separate integration' },
                    { feature: 'Real-time Reporting', spendcrust: '✓ Included', traditional: 'Limited or extra cost' },
                    { feature: 'Mobile App', spendcrust: '✓ Included', traditional: 'Varies by vendor' },
                    { feature: 'Setup Time', spendcrust: 'Days', traditional: 'Weeks to months' },
                    { feature: 'Monthly Cost', spendcrust: 'One platform', traditional: 'Multiple subscriptions' },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-center text-green-600 font-semibold">{row.spendcrust}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-600">{row.traditional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-6">
              Save time, reduce costs, and eliminate integration headaches with a unified platform
            </p>
            <Link
              href="/pricing"
              className="inline-block bg-[#0A2540] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Integration Partners Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Works with Your Existing Stack
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Seamlessly integrate with the tools you already use
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {['QuickBooks', 'NetSuite', 'Xero', 'Sage', 'Oracle', 'SAP', 'Microsoft Dynamics', 'Workday', 'Intacct', 'FreshBooks', 'Zoho Books', 'Wave'].map((partner, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 text-center hover:shadow-md transition-shadow">
                <div className="text-gray-700 font-medium">{partner}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-4">
              Don't see your accounting software? We can build a custom integration.
            </p>
            <Link
              href="/resources/contact"
              className="text-[#0A2540] font-semibold hover:underline"
            >
              Contact us to discuss custom integrations →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0A2540]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to see SpendCrust in action?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Schedule a personalized demo and see how our products can transform your finance operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your work email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <Link
              href="/signup"
              className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-center"
            >
              Get started
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
