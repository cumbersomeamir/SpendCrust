import Link from 'next/link';

export default function Blog() {
  const posts = [
    {
      title: '10 Ways to Reduce Business Expenses in 2025',
      excerpt: 'Discover proven strategies to cut costs without sacrificing quality or growth. From renegotiating contracts to automating processes.',
      date: 'December 15, 2024',
      category: 'Finance',
      readTime: '5 min read',
    },
    {
      title: 'The Future of Corporate Cards: Trends and Predictions',
      excerpt: 'How corporate card programs are evolving to meet the needs of modern businesses. Virtual cards, AI-powered fraud detection, and more.',
      date: 'December 10, 2024',
      category: 'Product',
      readTime: '7 min read',
    },
    {
      title: 'How to Automate Your Accounts Payable Process',
      excerpt: 'Step-by-step guide to automating vendor payments, reducing manual work, and improving cash flow management.',
      date: 'December 5, 2024',
      category: 'Automation',
      readTime: '6 min read',
    },
    {
      title: 'Expense Policy Best Practices for Growing Companies',
      excerpt: 'Learn how to create expense policies that scale with your business while maintaining control and compliance.',
      date: 'November 28, 2024',
      category: 'Policy',
      readTime: '8 min read',
    },
    {
      title: 'Choosing the Right Accounting Software Integration',
      excerpt: 'A comprehensive guide to integrating your spend management platform with QuickBooks, NetSuite, Xero, and more.',
      date: 'November 20, 2024',
      category: 'Integration',
      readTime: '6 min read',
    },
    {
      title: 'How TechCorp Reduced Expense Processing Time by 80%',
      excerpt: 'Case study: How a fast-growing SaaS company streamlined expense management and saved hundreds of hours per month.',
      date: 'November 15, 2024',
      category: 'Case Study',
      readTime: '10 min read',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              SpendCrust Blog
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Insights, best practices, and stories about finance, spend management, and business growth.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-sm font-medium text-[#0A2540] bg-blue-50 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-[#0A2540] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="text-sm text-gray-500">{post.date}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Subscribe to our newsletter to get the latest articles delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button className="bg-[#0A2540] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

