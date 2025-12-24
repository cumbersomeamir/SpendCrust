import Link from 'next/link';

export default function Customers() {
  const testimonials = [
    {
      company: 'TechCorp',
      name: 'Sarah Johnson',
      role: 'CFO',
      quote: 'SpendCrust has transformed how we manage our expenses. The automation saves us hours every week, and the real-time visibility into spending has helped us make better financial decisions. Our finance team can now focus on strategic work instead of data entry.',
      industry: 'SaaS',
      employees: '500',
      result: '80% reduction in expense processing time',
    },
    {
      company: 'StartupXYZ',
      name: 'Mike Chen',
      role: 'Founder & CEO',
      quote: 'The best finance tool we\'ve ever used. It just works, and the team loves it. Setting up cards takes seconds, and the automatic categorization saves us so much time. The ROI was immediate.',
      industry: 'Technology',
      employees: '75',
      result: '60% faster expense approvals',
    },
    {
      company: 'GrowthInc',
      name: 'Emily Davis',
      role: 'VP of Finance',
      quote: 'Real-time insights help us make better decisions. The ROI was immediate. We identified $200K in duplicate subscriptions in the first month alone. The platform pays for itself.',
      industry: 'E-commerce',
      employees: '250',
      result: '$200K saved in first year',
    },
    {
      company: 'GlobalCo',
      name: 'David Martinez',
      role: 'Finance Director',
      quote: 'The integrations with our existing systems made onboarding seamless. We were up and running in 3 days, and the accounting sync eliminated all manual reconciliation work. Game changer.',
      industry: 'Manufacturing',
      employees: '1,200',
      result: '100% automated reconciliation',
    },
    {
      company: 'InnovateLab',
      name: 'Lisa Anderson',
      role: 'Operations Manager',
      quote: 'Bill pay automation eliminated so much manual work. We process 200+ vendor payments monthly, and what used to take 2 days now takes 2 hours. Highly recommend!',
      industry: 'Professional Services',
      employees: '180',
      result: '90% reduction in AP processing time',
    },
    {
      company: 'ScaleUp',
      name: 'James Wilson',
      role: 'CEO',
      quote: 'SpendCrust scales with us as we grow. Perfect for fast-growing companies. We\'ve gone from 50 to 500 employees, and the platform has handled everything seamlessly.',
      industry: 'Fintech',
      employees: '500',
      result: 'Seamless scaling from 50 to 500 employees',
    },
  ];

  const stats = [
    { value: '98%', label: 'Customer satisfaction', description: 'Based on annual customer surveys' },
    { value: '4.9/5', label: 'Average rating', description: 'From 2,000+ verified reviews' },
    { value: '15,000+', label: 'Companies', description: 'From startups to Fortune 500' },
    { value: '$10B+', label: 'In spending managed', description: 'Processed annually across all customers' },
  ];

  const caseStudies = [
    {
      title: 'How TechCorp Reduced Expense Processing Time by 80%',
      company: 'TechCorp',
      industry: 'SaaS',
      size: '500 employees',
      challenge: 'TechCorp\'s finance team was spending 40 hours per week processing expenses. Manual receipt matching, data entry, and approval workflows were consuming valuable time that could be spent on strategic analysis.',
      solution: 'SpendCrust automated the entire expense workflow. Receipts are automatically captured and matched to transactions, expenses are auto-categorized, and approvals route instantly through custom workflows.',
      results: [
        'Reduced expense processing from 40 hours to 8 hours per week',
        'Eliminated 100% of manual receipt matching',
        'Cut expense approval time from 2 weeks to 2 days',
        'Freed up finance team to focus on strategic initiatives',
      ],
      quote: 'SpendCrust didn\'t just save us time—it transformed how our finance team works. We can now focus on analysis and strategy instead of data entry.',
      author: 'Sarah Johnson',
      role: 'CFO, TechCorp',
    },
    {
      title: 'ScaleUp Saved $500K in First Year with SpendCrust',
      company: 'ScaleUp',
      industry: 'Fintech',
      size: '500 employees',
      challenge: 'As a fast-growing fintech startup, ScaleUp lacked visibility into company spending. They had no way to track which departments were overspending, identify duplicate subscriptions, or optimize vendor relationships.',
      solution: 'SpendCrust provided real-time visibility into all spending, price intelligence to identify cost-saving opportunities, and automated vendor management to optimize contracts.',
      results: [
        'Identified and eliminated $200K in duplicate SaaS subscriptions',
        'Negotiated better vendor contracts, saving $150K annually',
        'Reduced unnecessary spending by $150K through policy enforcement',
        'Gained complete visibility into spending across all departments',
      ],
      quote: 'The insights we gained in the first month alone paid for the platform. We found cost savings we didn\'t even know existed.',
      author: 'James Wilson',
      role: 'CEO, ScaleUp',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Loved by finance teams everywhere
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Join thousands of companies using SpendCrust to streamline their spend management, reduce costs, and gain complete visibility into their finances.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white -mt-20">
        <div className="container mx-auto max-w-7xl">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg text-gray-600 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-500">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real results from real companies. See how SpendCrust transforms finance operations.
            </p>
          </div>

          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] p-8 md:p-12 text-white">
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-yellow-400 uppercase tracking-wide">{study.industry}</span>
                    <span className="text-sm text-gray-300 mx-2">•</span>
                    <span className="text-sm text-gray-300">{study.size}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">{study.title}</h3>
                  <div className="text-xl text-gray-200">{study.company}</div>
                </div>

                <div className="p-8 md:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">The Challenge</h4>
                      <p className="text-gray-600 leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">The Solution</h4>
                      <p className="text-gray-600 leading-relaxed">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Results</h4>
                      <ul className="space-y-2">
                        {study.results.map((result, resultIndex) => (
                          <li key={resultIndex} className="flex items-start">
                            <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-600">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-8">
                    <p className="text-xl text-gray-700 italic mb-4">"{study.quote}"</p>
                    <div>
                      <div className="font-semibold text-gray-900">{study.author}</div>
                      <div className="text-gray-600">{study.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What our customers say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it—hear from finance teams who've transformed their operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-[#0A2540] rounded-full mb-6 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <div className="font-semibold text-gray-900 text-lg">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-gray-500 mt-1">{testimonial.company} • {testimonial.industry}</div>
                  <div className="mt-3">
                    <div className="text-sm font-semibold text-[#0A2540]">{testimonial.result}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Leaders Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Trusted Across Industries
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From startups to Fortune 500 companies, across every industry
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { name: 'Technology', count: '4,200+ companies' },
              { name: 'Healthcare', count: '2,100+ companies' },
              { name: 'Financial Services', count: '1,800+ companies' },
              { name: 'Retail & E-commerce', count: '1,500+ companies' },
              { name: 'Manufacturing', count: '1,200+ companies' },
              { name: 'Professional Services', count: '1,000+ companies' },
              { name: 'Education', count: '800+ companies' },
              { name: 'Non-profit', count: '600+ companies' },
              { name: 'Real Estate', count: '500+ companies' },
              { name: 'Media & Entertainment', count: '400+ companies' },
              { name: 'Transportation', count: '300+ companies' },
              { name: 'Energy & Utilities', count: '200+ companies' },
            ].map((industry, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-2xl md:text-3xl font-bold text-[#0A2540] mb-2">{industry.count}</div>
                <div className="text-gray-700 font-medium">{industry.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Success Metrics */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The numbers speak for themselves
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-4">80%</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Average time savings</div>
              <div className="text-gray-600">Reduction in expense processing time</div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-4">$2.3M</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Average annual savings</div>
              <div className="text-gray-600">For mid-size companies (500-1000 employees)</div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-4">12 days</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Faster reimbursements</div>
              <div className="text-gray-600">Average reduction in processing time</div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-4">95%</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Customer retention</div>
              <div className="text-gray-600">Companies renew year after year</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0A2540]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Join thousands of happy customers
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Start managing your spend more effectively today. See why finance teams choose SpendCrust.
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
