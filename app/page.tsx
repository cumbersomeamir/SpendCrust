import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A2540] via-[#0F3959] to-[#1a4d73]">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          {/* Trust Badge */}
          <div className="flex items-center justify-center gap-2 mb-6 md:mb-8">
            <div className="flex items-center gap-1">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <span className="text-white text-sm md:text-base">2,000+ 5 star reviews</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight">
            Time is money.
            <br />
            Save both.
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 md:mb-12 max-w-3xl mx-auto">
            Easy-to-use corporate cards, bill payments, accounting, and a whole lot more.
            <br className="hidden md:block" />
            All in one place.
          </p>

          {/* CTA Form */}
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <input
                type="email"
                placeholder="What's your work email?"
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <Link
                href="/signup"
                className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors text-center text-base whitespace-nowrap"
              >
                Get started for free
              </Link>
            </div>
            <p className="text-gray-300 text-sm">
              No credit card required • Set up in minutes
            </p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="pb-20 md:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform perspective-1000">
            <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-sm text-gray-600">spendcrust.com</div>
            </div>
            <div className="p-8 md:p-12 bg-gradient-to-br from-gray-50 to-white">
              {/* Dashboard UI Representation */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="text-sm font-semibold text-gray-700 mb-4">MENU</div>
                  <div className="space-y-2">
                    {['Home', 'Insights', 'Reporting', 'Price Intelligence', 'Manage spend', 'Expenses', 'Travel', 'Bill Pay'].map((item) => (
                      <div key={item} className={`text-sm py-2 px-3 rounded ${item === 'Reporting' ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Reporting</h2>
                    <div className="flex gap-2 mb-4 flex-wrap">
                      {['Spending', 'Compliance', 'Process'].map((tab) => (
                        <button
                          key={tab}
                          className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === 'Spending' ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Last 90 days</div>
                      <div className="text-2xl font-bold text-gray-900">$166,585.88</div>
                      <div className="text-sm text-gray-500">Total spending</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Total cashback</div>
                      <div className="text-2xl font-bold text-green-600">$2,242.72</div>
                    </div>
                  </div>

                  {/* Chart Area */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                    <div className="h-48 bg-gradient-to-t from-blue-100 via-green-100 to-purple-100 rounded flex items-end justify-center">
                      <div className="text-gray-400 text-sm">Spending Chart</div>
                    </div>
                  </div>

                  {/* Recent Transactions */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">Open AI</div>
                        <div className="text-sm text-gray-500">Mar 10, 2024</div>
                      </div>
                      <div className="text-lg font-semibold text-gray-900">$28,945.10</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 md:py-32 bg-white px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                The Hidden Cost of Manual Spend Management
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Finance teams waste an average of 8 hours per week on manual expense processing. That's 400 hours per year per employee—time that could be spent on strategic initiatives that drive business growth.
              </p>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                The problem isn't just time. Manual processes lead to errors, compliance issues, and lost receipts. According to a 2024 study by the Association of Finance Professionals, companies using manual expense management report:
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-red-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-700"><strong>23% higher error rates</strong> compared to automated systems</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-red-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-700"><strong>15% of receipts</strong> are lost or misplaced, causing reconciliation headaches</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-red-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-700"><strong>Average 12-day delay</strong> in expense reimbursement, hurting employee satisfaction</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 md:p-12">
              <div className="text-center">
                <div className="text-6xl md:text-7xl font-bold text-red-600 mb-4">$2.3M</div>
                <p className="text-2xl font-semibold text-gray-900 mb-2">Average annual cost</p>
                <p className="text-lg text-gray-600">of manual expense management for mid-size companies (500-1000 employees)</p>
                <div className="mt-8 pt-8 border-t border-red-200">
                  <p className="text-sm text-gray-500 italic">Source: 2024 Finance Operations Benchmark Report</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Everything you need to manage spend
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              One platform for cards, bill pay, expenses, and accounting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                title: 'Corporate Cards',
                description: 'Virtual and physical cards with built-in controls and real-time notifications. Issue unlimited cards instantly, set spending limits by department or project, and get notified of every transaction in real-time.',
                stats: 'Issue cards in under 60 seconds',
              },
              {
                title: 'Bill Pay',
                description: 'Automate vendor payments and eliminate manual work. Schedule recurring payments, set up approval workflows, and pay vendors in their local currency with transparent fees.',
                stats: 'Reduce AP processing time by 80%',
              },
              {
                title: 'Expense Management',
                description: 'Streamline expense reports with automatic categorization. AI-powered receipt capture, policy enforcement, and seamless approval workflows that work on mobile and desktop.',
                stats: '90% reduction in manual data entry',
              },
              {
                title: 'Accounting Integration',
                description: 'Sync automatically with QuickBooks, NetSuite, Xero, and more. Real-time transaction sync, smart categorization, and custom field mapping that matches your chart of accounts.',
                stats: '70% faster month-end close',
              },
              {
                title: 'Real-time Insights',
                description: 'Get visibility into spending patterns and trends. Custom dashboards, department-level analytics, and predictive insights that help you make better financial decisions.',
                stats: 'Real-time data, updated every minute',
              },
              {
                title: 'Compliance & Controls',
                description: 'Set spending limits and approval workflows. Enforce policies automatically, maintain audit trails, and ensure compliance with SOC 2, PCI-DSS, and industry regulations.',
                stats: '100% audit trail for every transaction',
              },
            ].map((feature, index) => (
              <div key={index} className="p-8 border border-gray-200 rounded-xl hover:shadow-lg transition-all bg-white">
                <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <div className="text-sm font-semibold text-[#0A2540]">{feature.stats}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Story Section */}
      <section className="py-20 md:py-32 bg-white px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Real Results from Real Companies
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how companies like yours are transforming their finance operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] rounded-2xl p-8 md:p-12 text-white">
              <div className="mb-6">
                <div className="text-5xl md:text-6xl font-bold mb-2">80%</div>
                <div className="text-2xl font-semibold mb-4">Reduction in Expense Processing Time</div>
              </div>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                TechCorp, a 500-person SaaS company, was spending 40 hours per week processing expenses. Their finance team was drowning in receipts, manual data entry, and approval workflows that took weeks to complete.
              </p>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                After implementing SpendCrust, they reduced expense processing time from 40 hours to just 8 hours per week. The automation eliminated manual receipt matching, auto-categorized expenses, and routed approvals instantly. Their finance team now focuses on strategic analysis instead of data entry.
              </p>
              <div className="border-t border-white/20 pt-6">
                <div className="font-semibold text-xl">Sarah Johnson, CFO</div>
                <div className="text-gray-300">TechCorp</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] rounded-2xl p-8 md:p-12 text-white">
              <div className="mb-6">
                <div className="text-5xl md:text-6xl font-bold mb-2">$500K</div>
                <div className="text-2xl font-semibold mb-4">Saved in First Year</div>
              </div>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                ScaleUp, a fast-growing fintech startup, was struggling with visibility into company spending. They had no idea where money was going, which departments were overspending, or how to optimize vendor relationships.
              </p>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                SpendCrust's real-time insights and price intelligence features helped them identify duplicate subscriptions, negotiate better vendor contracts, and eliminate unnecessary spending. In the first year alone, they saved over $500,000 while gaining complete visibility into their finances.
              </p>
              <div className="border-t border-white/20 pt-6">
                <div className="font-semibold text-xl">Mike Chen, Founder</div>
                <div className="text-gray-300">ScaleUp</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of companies that have transformed their finance operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-16">
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-2">$10B+</div>
              <div className="text-lg text-gray-600 mb-2">In spending managed</div>
              <div className="text-sm text-gray-500">Processed across all customers annually</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-2">15,000+</div>
              <div className="text-lg text-gray-600 mb-2">Companies trust us</div>
              <div className="text-sm text-gray-500">From startups to Fortune 500 enterprises</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-2">5.0</div>
              <div className="text-lg text-gray-600 mb-2">Average rating</div>
              <div className="text-sm text-gray-500">Based on 2,000+ verified reviews</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-2">99.9%</div>
              <div className="text-lg text-gray-600 mb-2">Uptime SLA</div>
              <div className="text-sm text-gray-500">Enterprise-grade reliability</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-2">2.3M+</div>
                <div className="text-gray-600">Transactions processed monthly</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-2">180+</div>
                <div className="text-gray-600">Countries supported</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-2">50+</div>
                <div className="text-gray-600">Accounting integrations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-32 bg-white px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              How SpendCrust Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in minutes, see results in days
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Sign Up & Connect',
                description: 'Create your account in under 2 minutes. Connect your bank account securely using bank-level encryption. No credit checks required for your team members.',
                time: '2 minutes',
              },
              {
                step: '02',
                title: 'Issue Cards',
                description: 'Start issuing virtual cards instantly. Set spending limits, restrict merchant categories, and configure approval workflows. Physical cards arrive in 3-5 business days.',
                time: 'Instant',
              },
              {
                step: '03',
                title: 'Start Spending',
                description: 'Your team can start using cards immediately. Every transaction is captured automatically with receipt matching, categorization, and real-time notifications.',
                time: 'Day 1',
              },
              {
                step: '04',
                title: 'Automate Everything',
                description: 'Connect your accounting software for automatic sync. Set up bill pay automation, configure approval workflows, and watch your finance operations transform.',
                time: 'Week 1',
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] rounded-2xl p-8 text-white h-full">
                  <div className="text-5xl font-bold text-yellow-400 mb-4 opacity-50">{item.step}</div>
                  <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-gray-200 leading-relaxed mb-4">{item.description}</p>
                  <div className="border-t border-white/20 pt-4">
                    <div className="text-sm text-gray-300">Time to value: <span className="font-semibold text-white">{item.time}</span></div>
                  </div>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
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

      {/* Security & Compliance Section */}
      <section className="py-20 md:py-32 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Enterprise-Grade Security & Compliance
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Your financial data is protected by bank-level security. We're SOC 2 Type II certified, PCI-DSS compliant, and follow industry-leading security practices.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">SOC 2 Type II Certified</div>
                    <div className="text-gray-600">Annual audits ensure the highest standards of security, availability, and confidentiality</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">PCI-DSS Level 1 Compliant</div>
                    <div className="text-gray-600">The highest level of payment card industry security standards</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">256-Bit AES Encryption</div>
                    <div className="text-gray-600">All data encrypted at rest and in transit using military-grade encryption</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">GDPR & CCPA Compliant</div>
                    <div className="text-gray-600">Full compliance with data protection regulations worldwide</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Security Certifications</h3>
              <div className="grid grid-cols-2 gap-6">
                {['SOC 2 Type II', 'PCI-DSS Level 1', 'ISO 27001', 'GDPR', 'CCPA', 'HIPAA Ready'].map((cert, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="font-semibold text-gray-900">{cert}</div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="text-sm text-gray-500 text-center">
                  Regular third-party security audits and penetration testing ensure continuous protection
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-20 md:py-32 bg-white px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Calculate Your Savings
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how much time and money you could save with SpendCrust
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">400+</div>
                <div className="text-lg text-gray-200 mb-4">Hours saved per year</div>
                <div className="text-sm text-gray-300">For a typical 50-person company</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">$85K+</div>
                <div className="text-lg text-gray-200 mb-4">Annual cost savings</div>
                <div className="text-sm text-gray-300">Based on reduced processing time and errors</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">12 days</div>
                <div className="text-lg text-gray-200 mb-4">Faster reimbursements</div>
                <div className="text-sm text-gray-300">Average reduction in expense processing time</div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="text-center">
                <p className="text-lg text-gray-200 mb-6">
                  Based on industry benchmarks and customer data. Actual savings may vary.
                </p>
                <Link
                  href="/signup"
                  className="inline-block bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
                >
                  Start Saving Today
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-[#0A2540] px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to transform your finance operations?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Join thousands of companies using SpendCrust to save time, reduce costs, and gain complete visibility into their spending.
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
          <p className="text-gray-300 text-sm mt-4">
            No credit card required • Set up in minutes • Cancel anytime
          </p>
        </div>
      </section>
    </div>
  );
}
