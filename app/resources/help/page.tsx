import Link from 'next/link';

export default function HelpCenter() {
  const categories = [
    {
      title: 'Getting Started',
      questions: [
        { q: 'How do I create an account?', a: 'Click "Get Started" on our homepage, enter your work email, and follow the setup wizard. You can be up and running in minutes.' },
        { q: 'What information do I need to sign up?', a: 'You need your company name, work email, and basic company information. No credit card required to start.' },
        { q: 'How long does setup take?', a: 'Initial setup takes about 10 minutes. Full onboarding, including card issuance, typically takes 2-3 business days.' },
      ],
    },
    {
      title: 'Corporate Cards',
      questions: [
        { q: 'How do I request a corporate card?', a: 'Navigate to Cards in your dashboard, click "Request Card", and choose between virtual or physical. Virtual cards are issued instantly.' },
        { q: 'What are the spending limits?', a: 'You can set custom spending limits per card, per user, or per department. Limits can be daily, monthly, or per transaction.' },
        { q: 'How do I lock or cancel a card?', a: 'Go to the card details page and click "Lock Card" or "Cancel Card". Changes take effect immediately.' },
      ],
    },
    {
      title: 'Billing & Payments',
      questions: [
        { q: 'When are payments due?', a: 'Payments are automatically deducted from your linked bank account on the 15th of each month.' },
        { q: 'What payment methods do you accept?', a: 'We accept ACH transfers and wire transfers. Enterprise customers can also set up custom payment terms.' },
        { q: 'How do I update my billing information?', a: 'Go to Settings > Billing and update your payment method or billing address.' },
      ],
    },
    {
      title: 'Integrations',
      questions: [
        { q: 'Which accounting software do you integrate with?', a: 'We integrate with QuickBooks, NetSuite, Xero, Sage, Oracle, SAP, Microsoft Dynamics, and Workday. Custom integrations available for enterprise.' },
        { q: 'How long does integration setup take?', a: 'Most integrations can be set up in under 30 minutes. Our support team can assist with custom configurations.' },
        { q: 'Is data synced in real-time?', a: 'Yes, transactions sync automatically within minutes of occurring. You can also trigger manual syncs from the integrations page.' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Help Center
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Find answers to common questions and learn how to get the most out of SpendCrust.
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search for help articles..."
                  className="w-full px-6 py-4 pl-12 rounded-lg text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-12">
            {categories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">{category.title}</h2>
                <div className="space-y-4">
                  {category.questions.map((item, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.q}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Still need help?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our support team is available 24/7 to assist you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/resources/contact"
              className="bg-[#0A2540] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors text-center"
            >
              Contact Support
            </Link>
            <Link
              href="/signup"
              className="bg-white text-[#0A2540] border-2 border-[#0A2540] px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-center"
            >
              Schedule a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

