import Link from 'next/link';

export default function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for small teams getting started with spend management',
      features: [
        'Up to 5 cards',
        'Basic expense tracking',
        'Receipt capture',
        'Email support',
        'Standard integrations (QuickBooks, Xero)',
        'Basic reporting',
        'Mobile app access',
      ],
      limitations: [
        'Limited to 5 team members',
        'Basic support only',
        'No bill pay automation',
        'No custom approval workflows',
      ],
      cta: 'Get started',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$15',
      period: 'per user/month',
      description: 'For growing teams that need advanced features and automation',
      features: [
        'Unlimited cards (virtual & physical)',
        'Advanced expense management',
        'Bill pay automation',
        'Priority support (24/7)',
        'All accounting integrations',
        'Custom controls & policies',
        'Advanced reporting & analytics',
        'Approval workflows',
        'Multi-currency support',
        'API access',
        '1.5% cashback on all purchases',
      ],
      limitations: [],
      cta: 'Start free trial',
      popular: true,
      savings: 'Save $2,000+ annually vs. point solutions',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large organizations with complex needs and compliance requirements',
      features: [
        'Everything in Pro',
        'Dedicated account manager',
        'Custom integrations',
        'SSO & advanced security',
        'Compliance tools (SOC 2, PCI-DSS)',
        'Training & onboarding',
        'Custom SLA guarantees',
        'White-glove support',
        'Advanced audit trails',
        'Custom reporting & dashboards',
        'Volume discounts',
        'Multi-entity support',
      ],
      limitations: [],
      cta: 'Contact sales',
      popular: false,
    },
  ];

  const faqs = [
    {
      q: 'Can I change plans later?',
      a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any charges. Downgrades take effect at the end of your current billing cycle.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit cards (Visa, Mastercard, American Express) and ACH transfers. Enterprise customers can also set up invoicing with net-30 payment terms.',
    },
    {
      q: 'Is there a setup fee?',
      a: 'No setup fees for Free and Pro plans. Enterprise plans may include setup fees depending on custom requirements, but these are always discussed upfront during the sales process.',
    },
    {
      q: 'Do you offer refunds?',
      a: 'Yes, we offer a 30-day money-back guarantee on all paid plans. If you\'re not satisfied within the first 30 days, we\'ll refund 100% of your payment, no questions asked.',
    },
    {
      q: 'How is billing handled?',
      a: 'Pro plans are billed monthly or annually (save 20% with annual billing). Enterprise plans are typically billed annually with custom payment terms. All plans are charged per active user.',
    },
    {
      q: 'What counts as a user?',
      a: 'A user is anyone who has access to the SpendCrust platform—whether they issue cards, submit expenses, or just view reports. Inactive users (no activity for 90 days) don\'t count toward your user count.',
    },
    {
      q: 'Are there any transaction fees?',
      a: 'No transaction fees on card purchases. Bill pay transactions may have small fees for international payments or expedited processing, but these are always disclosed upfront.',
    },
    {
      q: 'Can I get a discount for annual billing?',
      a: 'Yes! Annual Pro plans receive a 20% discount. Enterprise customers receive volume discounts based on team size and custom pricing for large deployments.',
    },
    {
      q: 'What happens if I exceed my plan limits?',
      a: 'For Free plans, you\'ll be prompted to upgrade when you reach limits. Pro and Enterprise plans include unlimited cards and transactions, so there are no overage charges.',
    },
    {
      q: 'Do you offer non-profit or education discounts?',
      a: 'Yes, we offer special pricing for qualified non-profit organizations and educational institutions. Contact our sales team to learn more about eligibility and discounts.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Simple, transparent pricing
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Choose the plan that's right for your business. All plans include a 30-day free trial. No credit card required.
            </p>
            <div className="flex items-center justify-center gap-2 text-gray-200">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>30-day money-back guarantee</span>
              <span className="mx-2">•</span>
              <span>No setup fees</span>
              <span className="mx-2">•</span>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular
                    ? 'border-2 border-yellow-400 transform md:scale-105 relative'
                    : 'border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                {plan.savings && (
                  <div className="absolute -top-4 right-4">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                      {plan.savings}
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl md:text-5xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-600 ml-2 text-lg">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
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
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations.length > 0 && (
                    <>
                      {plan.limitations.map((limitation, limitationIndex) => (
                        <li key={`limitation-${limitationIndex}`} className="flex items-start opacity-60">
                          <svg
                            className="w-6 h-6 text-gray-400 mr-3 flex-shrink-0 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                          <span className="text-gray-500 text-sm">{limitation}</span>
                        </li>
                      ))}
                    </>
                  )}
                </ul>

                <Link
                  href={plan.name === 'Enterprise' ? '/resources/contact' : '/signup'}
                  className={`block w-full text-center py-4 px-6 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Calculate Your ROI
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how much you could save with SpendCrust
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-2">400+</div>
                <div className="text-lg text-gray-600 mb-2">Hours saved per year</div>
                <div className="text-sm text-gray-500">For a 50-person company</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-2">$85K+</div>
                <div className="text-lg text-gray-600 mb-2">Annual cost savings</div>
                <div className="text-sm text-gray-500">Based on reduced processing time</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-2">12 days</div>
                <div className="text-lg text-gray-600 mb-2">Faster reimbursements</div>
                <div className="text-sm text-gray-500">Average reduction in processing</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-2">90%</div>
                <div className="text-lg text-gray-600 mb-2">Less manual work</div>
                <div className="text-sm text-gray-500">Automated processes</div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Example: 100-person company</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-2">Annual SpendCrust Cost (Pro Plan)</div>
                    <div className="text-3xl font-bold text-gray-900">$18,000</div>
                    <div className="text-sm text-gray-500 mt-1">100 users × $15/month × 12 months</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-2">Estimated Annual Savings</div>
                    <div className="text-3xl font-bold text-green-600">$170,000</div>
                    <div className="text-sm text-gray-500 mt-1">Time savings + error reduction + cashback</div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-blue-200">
                  <div className="text-2xl font-bold text-[#0A2540]">Net Savings: $152,000/year</div>
                  <div className="text-sm text-gray-600 mt-1">ROI: 844% in the first year</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Compare Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See what's included in each plan
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Free</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-yellow-600">Pro</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { feature: 'Corporate Cards', free: '5 cards', pro: 'Unlimited', enterprise: 'Unlimited' },
                    { feature: 'Bill Pay Automation', free: '—', pro: '✓', enterprise: '✓' },
                    { feature: 'Expense Management', free: 'Basic', pro: 'Advanced', enterprise: 'Advanced' },
                    { feature: 'Accounting Integrations', free: '2 (QuickBooks, Xero)', pro: 'All (50+)', enterprise: 'All + Custom' },
                    { feature: 'Support', free: 'Email', pro: '24/7 Priority', enterprise: 'Dedicated Manager' },
                    { feature: 'Cashback', free: '—', pro: '1.5% on all purchases', enterprise: '1.5% on all purchases' },
                    { feature: 'Approval Workflows', free: 'Basic', pro: 'Custom', enterprise: 'Advanced Custom' },
                    { feature: 'API Access', free: '—', pro: '✓', enterprise: '✓ + Custom' },
                    { feature: 'SSO & Security', free: '—', pro: '—', enterprise: '✓' },
                    { feature: 'Custom Integrations', free: '—', pro: '—', enterprise: '✓' },
                    { feature: 'Training & Onboarding', free: 'Self-service', pro: 'Guided', enterprise: 'White-glove' },
                    { feature: 'SLA Guarantees', free: 'Standard', pro: 'Standard', enterprise: 'Custom' },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-600">{row.free}</td>
                      <td className="px-6 py-4 text-sm text-center text-green-600 font-semibold">{row.pro}</td>
                      <td className="px-6 py-4 text-sm text-center text-[#0A2540] font-semibold">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0A2540]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Start your 30-day free trial today. No credit card required. Cancel anytime.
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
              Start Free Trial
            </Link>
          </div>
          <p className="text-gray-300 text-sm mt-4">
            Or <Link href="/resources/contact" className="text-yellow-400 hover:underline">contact sales</Link> for Enterprise pricing
          </p>
        </div>
      </section>
    </div>
  );
}
