import Link from 'next/link';

export default function Solutions() {
  const solutions = [
    {
      title: 'For Startups',
      description: 'Get started quickly with cards, expenses, and basic accounting. Perfect for teams of 1-50 who need to move fast and keep costs low.',
      features: [
        'Fast setup in under 10 minutes',
        'Unlimited virtual cards',
        'Basic expense tracking & reporting',
        'Email support',
        'QuickBooks & Xero integration',
        'Mobile app for on-the-go expenses',
        'Basic approval workflows',
      ],
      useCase: 'Perfect for early-stage startups who need to track spending without the complexity of enterprise tools.',
      stat: 'Average setup time: 8 minutes',
    },
    {
      title: 'For Growing Companies',
      description: 'Scale with advanced features as your team grows. Automate workflows, gain deeper insights, and maintain control as you expand.',
      features: [
        'Bill pay automation',
        'Advanced spending controls & policies',
        'Team & department management',
        'Priority 24/7 support',
        'All accounting integrations (50+)',
        'Advanced reporting & analytics',
        'Custom approval workflows',
        'Multi-currency support',
        '1.5% cashback on all purchases',
      ],
      useCase: 'Ideal for companies with 50-500 employees who need automation and visibility as they scale.',
      stat: 'Average time savings: 15 hours/week',
    },
    {
      title: 'For Enterprises',
      description: 'Enterprise-grade features for large organizations with complex needs, compliance requirements, and global operations.',
      features: [
        'Custom integrations & API access',
        'SSO & advanced security (SOC 2, PCI-DSS)',
        'Dedicated account manager',
        'Compliance tools & audit trails',
        'White-glove training & onboarding',
        'Custom SLA guarantees',
        'Multi-entity support',
        'Advanced fraud detection',
        'Volume discounts',
        'Custom reporting & dashboards',
      ],
      useCase: 'Built for Fortune 500 companies and large enterprises with complex finance operations and strict compliance needs.',
      stat: 'Average ROI: 844% in first year',
    },
    {
      title: 'For Finance Teams',
      description: 'Everything finance teams need in one place. Streamline operations, reduce manual work, and gain complete visibility.',
      features: [
        'Real-time accounting sync',
        'Advanced reporting & dashboards',
        'Complete audit trails',
        'API access for custom workflows',
        'Period closing automation',
        'Receipt matching & reconciliation',
        'Policy enforcement',
        'Spend analytics & forecasting',
      ],
      useCase: 'Designed specifically for finance professionals who need powerful tools without the complexity.',
      stat: '70% faster month-end close',
    },
  ];

  const industries = [
    {
      name: 'Technology & SaaS',
      description: 'Fast-moving tech companies need flexible spend management that scales with growth. From seed-stage startups to public companies, we help tech teams move fast while maintaining financial control.',
      features: ['SaaS subscription tracking', 'Engineering team expenses', 'Conference & travel management', 'Vendor payment automation'],
      customers: '4,200+ tech companies',
    },
    {
      name: 'Healthcare',
      description: 'Healthcare organizations require HIPAA-compliant solutions with robust audit trails. SpendCrust helps healthcare finance teams manage spending while maintaining strict compliance.',
      features: ['HIPAA-ready infrastructure', 'Medical equipment procurement', 'Pharmaceutical vendor payments', 'Compliance reporting'],
      customers: '2,100+ healthcare organizations',
    },
    {
      name: 'Financial Services',
      description: 'Banks, fintech companies, and financial institutions need enterprise-grade security and compliance. Our platform meets the highest standards for financial services.',
      features: ['SOC 2 Type II certified', 'Advanced fraud detection', 'Regulatory compliance tools', 'Multi-entity support'],
      customers: '1,800+ financial services companies',
    },
    {
      name: 'Retail & E-commerce',
      description: 'Retailers manage complex supply chains and vendor relationships. SpendCrust helps optimize procurement, track inventory-related spending, and manage vendor payments.',
      features: ['Supply chain spend tracking', 'Vendor relationship management', 'Inventory-related expenses', 'Multi-location support'],
      customers: '1,500+ retail companies',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Solutions for every business
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Whether you're just starting out or managing a global enterprise, we have a solution that fits your needs and scales with your growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-center"
              >
                Get Started
              </Link>
              <Link
                href="/resources/contact"
                className="bg-white text-[#0A2540] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl p-8 md:p-12 hover:shadow-2xl transition-shadow border border-gray-100"
              >
                <div className="w-16 h-16 bg-[#0A2540] rounded-lg mb-8 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{solution.title}</h2>
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">{solution.description}</p>
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="text-sm font-semibold text-blue-900 mb-1">Key Metric</div>
                  <div className="text-lg text-blue-700">{solution.stat}</div>
                </div>
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-900 mb-2">Use Case:</div>
                  <p className="text-gray-600">{solution.useCase}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {solution.features.map((feature, featureIndex) => (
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
                  href="/resources/contact"
                  className="inline-block bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors"
                >
                  Get started →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Industry-Specific Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored solutions for your industry's unique needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-md border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{industry.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{industry.description}</p>
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Key Features:</div>
                  <ul className="space-y-2">
                    {industry.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="text-sm text-gray-500">{industry.customers}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Timeline */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Fast Implementation, Immediate Value
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get up and running in days, not months
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                week: 'Week 1',
                title: 'Setup & Onboarding',
                description: 'Account creation, bank connection, and initial configuration. Our team guides you through every step.',
                duration: '2-3 days',
              },
              {
                week: 'Week 2',
                title: 'Card Issuance & Training',
                description: 'Issue your first cards, set up policies, and train your team. Start processing expenses immediately.',
                duration: '3-5 days',
              },
              {
                week: 'Week 3',
                title: 'Integration & Automation',
                description: 'Connect your accounting software, set up bill pay, and configure automated workflows.',
                duration: '5-7 days',
              },
              {
                week: 'Week 4',
                title: 'Optimization & Scale',
                description: 'Fine-tune policies, optimize workflows, and scale to your full team. Full value realization.',
                duration: 'Ongoing',
              },
            ].map((phase, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] rounded-xl p-6 text-white h-full">
                  <div className="text-sm font-semibold text-yellow-400 mb-2">{phase.week}</div>
                  <h3 className="text-xl font-bold mb-3">{phase.title}</h3>
                  <p className="text-gray-200 leading-relaxed mb-4">{phase.description}</p>
                  <div className="border-t border-white/20 pt-4">
                    <div className="text-sm text-gray-300">Duration: <span className="font-semibold text-white">{phase.duration}</span></div>
                  </div>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Proven Results Across All Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              No matter which solution you choose, you'll see results fast
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-4">80%</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Time Savings</div>
              <div className="text-gray-600">Average reduction in finance team workload</div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-4">$2.3M</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Annual Savings</div>
              <div className="text-gray-600">Average cost reduction for mid-size companies</div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-4">30 days</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">To Full Value</div>
              <div className="text-gray-600">Most customers see ROI within first month</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0A2540]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Not sure which solution is right for you?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Our team can help you find the perfect fit for your business size, industry, and needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/resources/contact"
              className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-center"
            >
              Talk to Sales
            </Link>
            <Link
              href="/signup"
              className="bg-white text-[#0A2540] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
