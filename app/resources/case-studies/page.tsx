import Link from 'next/link';

export default function CaseStudies() {
  const studies = [
    {
      company: 'TechCorp',
      industry: 'SaaS',
      size: '500 employees',
      challenge: 'Finance team spending 40 hours per week on manual expense processing',
      solution: 'Automated expense workflow with receipt matching and approval automation',
      results: [
        'Reduced expense processing from 40 hours to 8 hours per week',
        'Eliminated 100% of manual receipt matching',
        'Cut approval time from 2 weeks to 2 days',
      ],
      savings: '$85,000 annually',
    },
    {
      company: 'ScaleUp',
      industry: 'Fintech',
      size: '500 employees',
      challenge: 'Lack of visibility into spending and duplicate subscriptions',
      solution: 'Real-time spending visibility and price intelligence',
      results: [
        'Identified $200K in duplicate SaaS subscriptions',
        'Negotiated better vendor contracts, saving $150K',
        'Reduced unnecessary spending by $150K',
      ],
      savings: '$500,000 in first year',
    },
    {
      company: 'GlobalCo',
      industry: 'Manufacturing',
      size: '1,200 employees',
      challenge: 'Complex multi-entity finance operations and manual reconciliation',
      solution: 'Multi-entity support with automated accounting sync',
      results: [
        '100% automated reconciliation',
        'Unified view across 12 entities',
        '70% faster month-end close',
      ],
      savings: '$200,000 annually',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Case Studies
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Real results from real companies. See how SpendCrust transforms finance operations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-12">
            {studies.map((study, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] p-8 md:p-12 text-white">
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-yellow-400 uppercase tracking-wide">{study.industry}</span>
                    <span className="text-sm text-gray-300 mx-2">•</span>
                    <span className="text-sm text-gray-300">{study.size}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-2">{study.company}</h2>
                  <div className="text-2xl md:text-3xl font-bold text-yellow-400 mt-4">{study.savings}</div>
                </div>

                <div className="p-8 md:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">The Challenge</h3>
                      <p className="text-gray-600 leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">The Solution</h3>
                      <p className="text-gray-600 leading-relaxed">{study.solution}</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Results</h3>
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to see similar results?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of companies using SpendCrust to transform their finance operations
          </p>
          <Link
            href="/signup"
            className="inline-block bg-[#0A2540] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}

