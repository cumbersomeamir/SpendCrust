import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              About SpendCrust
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              We're building the future of corporate finance—one transaction at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            SpendCrust was founded on a simple belief: managing company spend shouldn't be complicated. We're on a mission to help businesses of all sizes gain complete control over their finances with intelligent tools that save time and money.
          </p>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Every day, finance teams waste countless hours on manual processes that should be automated. Receipts get lost, approvals take weeks, and visibility into spending is limited. We're here to change that.
          </p>
          <p className="text-xl text-gray-600 leading-relaxed">
            Our platform combines cutting-edge technology with deep financial expertise to deliver solutions that work the way finance teams think. We're not just building software—we're transforming how businesses manage their money.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                SpendCrust was born in 2020 from a frustrating experience. Our founders, Alex Chen and Sarah Martinez, were working at a fast-growing startup where the finance team was drowning in manual expense processing. They watched talented finance professionals waste 40+ hours per week on tasks that should have been automated.
              </p>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                After researching existing solutions, they found that most tools were either too expensive, too complex, or didn't integrate well with existing systems. There had to be a better way.
              </p>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                So they built one. Starting with a simple corporate card program, they added expense management, bill pay, and accounting integrations. They focused on what finance teams actually needed: automation, visibility, and control—without the complexity.
              </p>
              <p className="text-xl text-gray-600 leading-relaxed">
                Today, we serve over 15,000 companies worldwide, processing billions in transactions annually. But our mission remains the same: help finance teams spend less time on manual work and more time on what matters.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#0A2540] to-[#1a4d73] rounded-2xl p-8 md:p-12 text-white">
              <div className="text-center">
                <div className="text-6xl md:text-7xl font-bold mb-4">15,000+</div>
                <div className="text-2xl font-semibold mb-2">Companies</div>
                <div className="text-gray-200 mb-8">Trust SpendCrust with their finances</div>
                <div className="border-t border-white/20 pt-8">
                  <div className="text-5xl md:text-6xl font-bold mb-2">$10B+</div>
                  <div className="text-lg text-gray-200">In spending managed annually</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Customer First</h3>
              <p className="text-gray-600 leading-relaxed">
                Every decision we make starts with our customers. We listen, learn, and build features that solve real problems. When our customers succeed, we succeed. This isn't just a slogan—it's how we operate every single day.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Transparency</h3>
              <p className="text-gray-600 leading-relaxed">
                No hidden fees, no surprises. We believe in honest pricing and clear communication at every step. Our customers know exactly what they're paying for and why. Transparency builds trust, and trust is the foundation of every relationship.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                We're constantly pushing the boundaries of what's possible in financial technology, always with security and reliability at the core. We ship fast, iterate based on feedback, and aren't afraid to try new approaches. Innovation isn't just about new features—it's about solving problems in better ways.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Integrity</h3>
              <p className="text-gray-600 leading-relaxed">
                We handle billions in transactions, and our customers trust us with their financial data. That trust is sacred. We maintain the highest standards of security, compliance, and ethical business practices. Integrity means doing the right thing, even when no one is watching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experienced leaders from top companies, building the future of finance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
              <div className="w-24 h-24 bg-gray-200 rounded-full mb-6 mx-auto"></div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2 text-center">Alex Chen</h3>
              <p className="text-gray-600 mb-2 text-center">CEO & Co-Founder</p>
              <p className="text-sm text-gray-500 text-center mb-4">Former VP of Product at Stripe</p>
              <p className="text-gray-600 text-center leading-relaxed">
                Alex brings 15 years of experience building financial products. At Stripe, he led product for corporate cards and helped scale the business to process billions in transactions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
              <div className="w-24 h-24 bg-gray-200 rounded-full mb-6 mx-auto"></div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2 text-center">Sarah Martinez</h3>
              <p className="text-gray-600 mb-2 text-center">CTO & Co-Founder</p>
              <p className="text-sm text-gray-500 text-center mb-4">Former Engineering Lead at Google, Ex-Microsoft</p>
              <p className="text-gray-600 text-center leading-relaxed">
                Sarah has built scalable systems at Google and Microsoft, processing millions of transactions daily. She leads our engineering team in building secure, reliable infrastructure.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
              <div className="w-24 h-24 bg-gray-200 rounded-full mb-6 mx-auto"></div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2 text-center">David Kim</h3>
              <p className="text-gray-600 mb-2 text-center">CFO</p>
              <p className="text-sm text-gray-500 text-center mb-4">Former CFO at Airbnb</p>
              <p className="text-gray-600 text-center leading-relaxed">
                David brings deep finance expertise from scaling Airbnb's finance operations globally. He ensures SpendCrust maintains the highest standards of financial management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              By The Numbers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our growth and impact in numbers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2540] mb-2">15,000+</div>
              <div className="text-lg text-gray-600">Companies</div>
              <div className="text-sm text-gray-500 mt-1">From startups to Fortune 500</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2540] mb-2">$10B+</div>
              <div className="text-lg text-gray-600">Spending Managed</div>
              <div className="text-sm text-gray-500 mt-1">Processed annually</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2540] mb-2">2.3M+</div>
              <div className="text-lg text-gray-600">Transactions</div>
              <div className="text-sm text-gray-500 mt-1">Processed monthly</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2540] mb-2">180+</div>
              <div className="text-lg text-gray-600">Countries</div>
              <div className="text-sm text-gray-500 mt-1">Global presence</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0A2540]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Join Us on Our Mission
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            We're always looking for talented people who share our passion for building great financial products and transforming how businesses manage their spend.
          </p>
          <Link
            href="/resources/contact"
            className="inline-block bg-yellow-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
