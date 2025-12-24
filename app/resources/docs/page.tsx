import Link from 'next/link';

export default function Documentation() {
  const sections = [
    {
      title: 'Getting Started',
      description: 'Quick start guides and setup instructions',
      articles: [
        { title: 'API Overview', description: 'Introduction to the SpendCrust API' },
        { title: 'Authentication', description: 'How to authenticate API requests' },
        { title: 'Rate Limits', description: 'Understanding API rate limits' },
      ],
    },
    {
      title: 'Core APIs',
      description: 'Essential APIs for cards, expenses, and transactions',
      articles: [
        { title: 'Cards API', description: 'Create and manage corporate cards' },
        { title: 'Transactions API', description: 'Retrieve and filter transactions' },
        { title: 'Expenses API', description: 'Submit and manage expenses' },
        { title: 'Bill Pay API', description: 'Automate vendor payments' },
      ],
    },
    {
      title: 'Webhooks',
      description: 'Real-time event notifications',
      articles: [
        { title: 'Webhook Setup', description: 'Configure webhooks for your application' },
        { title: 'Event Types', description: 'Available webhook events' },
        { title: 'Security', description: 'Webhook signature verification' },
      ],
    },
    {
      title: 'SDKs & Libraries',
      description: 'Official SDKs and code examples',
      articles: [
        { title: 'JavaScript SDK', description: 'Node.js and browser support' },
        { title: 'Python SDK', description: 'Python client library' },
        { title: 'Code Examples', description: 'Sample code and tutorials' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              API Documentation
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Build custom integrations and automate workflows with our comprehensive REST API
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sections.map((section, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h2>
                <p className="text-gray-600 mb-6">{section.description}</p>
                <ul className="space-y-3">
                  {section.articles.map((article, articleIndex) => (
                    <li key={articleIndex}>
                      <Link href="#" className="text-[#0A2540] hover:underline font-medium">
                        {article.title}
                      </Link>
                      <p className="text-sm text-gray-500 mt-1">{article.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Need help with integration?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our developer support team can help you build custom integrations
          </p>
          <Link
            href="/resources/contact"
            className="inline-block bg-[#0A2540] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors"
          >
            Contact Developer Support
          </Link>
        </div>
      </section>
    </div>
  );
}

