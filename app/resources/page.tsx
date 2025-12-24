import Link from 'next/link';

export default function Resources() {
  const resources = [
    {
      title: 'Blog',
      description: 'Latest insights on finance, spend management, and business growth. Learn from industry experts and discover best practices.',
      link: '/resources/blog',
      articles: '50+ articles',
    },
    {
      title: 'Help Center',
      description: 'Find answers to common questions and learn how to use SpendCrust. Comprehensive guides, tutorials, and troubleshooting tips.',
      link: '/resources/help',
      articles: '200+ help articles',
    },
    {
      title: 'Documentation',
      description: 'Technical documentation and API references for developers. Build custom integrations and automate workflows.',
      link: '/resources/docs',
      articles: 'Full API docs',
    },
    {
      title: 'Case Studies',
      description: 'Learn how companies like yours are succeeding with SpendCrust. Real results, real numbers, real stories.',
      link: '/resources/case-studies',
      articles: '15+ case studies',
    },
    {
      title: 'Webinars',
      description: 'Watch on-demand webinars and join live sessions. Learn from product experts and industry leaders.',
      link: '/resources/webinars',
      articles: 'Monthly webinars',
    },
    {
      title: 'Community',
      description: 'Connect with other SpendCrust users and share best practices. Join discussions, ask questions, and learn from peers.',
      link: '/resources/community',
      articles: '5,000+ members',
    },
  ];

  const recentPosts = [
    {
      title: '10 Ways to Reduce Business Expenses in 2025',
      excerpt: 'Discover proven strategies to cut costs without sacrificing quality or growth. From renegotiating contracts to automating processes.',
      date: 'Dec 15, 2024',
      category: 'Finance',
      readTime: '8 min read',
    },
    {
      title: 'The Future of Corporate Cards: Trends and Predictions',
      excerpt: 'How corporate card programs are evolving to meet the needs of modern businesses. Virtual cards, AI-powered fraud detection, and more.',
      date: 'Dec 10, 2024',
      category: 'Product',
      readTime: '10 min read',
    },
    {
      title: 'How to Automate Your Accounts Payable Process',
      excerpt: 'Step-by-step guide to automating vendor payments, reducing manual work, and improving cash flow management.',
      date: 'Dec 5, 2024',
      category: 'Automation',
      readTime: '12 min read',
    },
    {
      title: 'Expense Policy Best Practices for Growing Companies',
      excerpt: 'Learn how to create expense policies that scale with your business while maintaining control and compliance.',
      date: 'Nov 28, 2024',
      category: 'Policy',
      readTime: '9 min read',
    },
    {
      title: 'Choosing the Right Accounting Software Integration',
      excerpt: 'A comprehensive guide to integrating your spend management platform with QuickBooks, NetSuite, Xero, and more.',
      date: 'Nov 20, 2024',
      category: 'Integration',
      readTime: '7 min read',
    },
    {
      title: 'How TechCorp Reduced Expense Processing Time by 80%',
      excerpt: 'Case study: How a fast-growing SaaS company streamlined expense management and saved hundreds of hours per month.',
      date: 'Nov 15, 2024',
      category: 'Case Study',
      readTime: '15 min read',
    },
  ];

  const popularGuides = [
    {
      title: 'Getting Started Guide',
      description: 'Complete walkthrough for new SpendCrust users. From account setup to issuing your first card.',
      link: '/resources/help',
      icon: '🚀',
    },
    {
      title: 'API Documentation',
      description: 'Build custom integrations with our REST API. Complete reference with code examples.',
      link: '/resources/docs',
      icon: '💻',
    },
    {
      title: 'Expense Policy Template',
      description: 'Download our free expense policy template. Customize it for your company and get started today.',
      link: '/resources/blog',
      icon: '📄',
    },
    {
      title: 'ROI Calculator',
      description: 'Calculate your potential savings with SpendCrust. See how much time and money you could save.',
      link: '/pricing',
      icon: '💰',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Resources & Support
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Everything you need to get the most out of SpendCrust. Learn best practices, get help, and connect with our community.
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search for help articles, guides, or documentation..."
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

      {/* Resources Grid */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <Link
                key={index}
                href={resource.link}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="w-16 h-16 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{resource.title}</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">{resource.description}</p>
                <div className="text-sm font-semibold text-[#0A2540]">{resource.articles}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Guides */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Popular Guides & Tools
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Start here to get the most value from SpendCrust
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularGuides.map((guide, index) => (
              <Link
                key={index}
                href={guide.link}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="text-4xl mb-4">{guide.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{guide.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{guide.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Latest from our blog</h2>
              <p className="text-lg text-gray-600">Insights, tips, and best practices from our team</p>
            </div>
            <Link
              href="/resources/blog"
              className="text-[#0A2540] font-semibold hover:underline whitespace-nowrap"
            >
              View all articles →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <Link
                key={index}
                href="/resources/blog"
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm font-semibold text-[#0A2540] bg-blue-50 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 hover:text-[#0A2540] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{post.excerpt}</p>
                <div className="text-sm text-gray-500">{post.date}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Get Support
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Multiple ways to get help when you need it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Help Center</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Browse 200+ help articles covering everything from getting started to advanced features. Find answers instantly.
              </p>
              <Link
                href="/resources/help"
                className="text-[#0A2540] font-semibold hover:underline"
              >
                Visit Help Center →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Contact Support</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Get help from our expert support team. Available 24/7 via email, chat, or phone. Average response time: under 2 hours.
              </p>
              <Link
                href="/resources/contact"
                className="text-[#0A2540] font-semibold hover:underline"
              >
                Contact Support →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
              <div className="w-12 h-12 bg-[#0A2540] rounded-lg mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Connect with 5,000+ SpendCrust users. Share best practices, ask questions, and learn from peers in our active community.
              </p>
              <Link
                href="/resources/community"
                className="text-[#0A2540] font-semibold hover:underline"
              >
                Join Community →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Still need help?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our support team is here to help you succeed. Get in touch and we'll respond within 2 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/resources/contact"
              className="bg-[#0A2540] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors text-center"
            >
              Contact Support
            </Link>
            <Link
              href="/resources/help"
              className="bg-gray-200 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-center"
            >
              Visit Help Center
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
