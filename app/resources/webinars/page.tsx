import Link from 'next/link';

export default function Webinars() {
  const webinars = [
    {
      title: 'Getting Started with SpendCrust',
      date: 'January 15, 2025',
      time: '2:00 PM EST',
      duration: '45 minutes',
      description: 'Learn the basics of SpendCrust in this comprehensive onboarding webinar. Perfect for new users.',
      type: 'Live',
    },
    {
      title: 'Advanced Expense Management Strategies',
      date: 'On-Demand',
      time: 'Available Now',
      duration: '60 minutes',
      description: 'Discover advanced techniques for managing expenses, enforcing policies, and optimizing workflows.',
      type: 'On-Demand',
    },
    {
      title: 'Automating Accounts Payable',
      date: 'January 22, 2025',
      time: '3:00 PM EST',
      duration: '50 minutes',
      description: 'Learn how to automate vendor payments and eliminate manual AP work.',
      type: 'Live',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A2540] to-[#1a4d73]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Webinars & Training
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Learn from our product experts and industry leaders. Join live sessions or watch on-demand.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webinars.map((webinar, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full ${webinar.type === 'Live' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                    {webinar.type}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{webinar.title}</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">{webinar.description}</p>
                <div className="space-y-2 text-sm text-gray-500 mb-6">
                  <div>📅 {webinar.date}</div>
                  <div>🕐 {webinar.time}</div>
                  <div>⏱️ {webinar.duration}</div>
                </div>
                <button className="w-full bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1a4d73] transition-colors">
                  {webinar.type === 'Live' ? 'Register Now' : 'Watch Now'}
                </button>
              </div>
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
            Get notified about upcoming webinars and new on-demand content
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

