import { Link } from 'react-router-dom'
import { MessageCircle, Shield, Zap, TrendingUp, BookOpen, Smartphone, Sofa, Shirt } from 'lucide-react'

const categories = [
  { name: 'Electronics', icon: Smartphone, count: '120+ items', color: 'bg-blue-100 text-blue-600' },
  { name: 'Textbooks', icon: BookOpen, count: '350+ items', color: 'bg-green-100 text-green-600' },
  { name: 'Furniture', icon: Sofa, count: '80+ items', color: 'bg-orange-100 text-orange-600' },
  { name: 'Fashion', icon: Shirt, count: '200+ items', color: 'bg-purple-100 text-purple-600' },
]

const features = [
  {
    icon: MessageCircle,
    title: 'WhatsApp Integrated',
    description: 'List, browse, and negotiate entirely through WhatsApp. No app download needed.'
  },
  {
    icon: Shield,
    title: 'Trust Score System',
    description: 'Verified student IDs, ratings, and badges keep transactions safe on campus.'
  },
  {
    icon: Zap,
    title: 'Smart Pricing',
    description: 'Get instant price suggestions based on real market data for used items.'
  },
  {
    icon: TrendingUp,
    title: 'Campus Focused',
    description: 'Meet at verified campus spots. No strangers, no off-campus risks.'
  }
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-ksu-green text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Buy & Sell on <span className="text-ksu-gold">KSU Campus</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8">
              The safest marketplace for Kwara State University students. 
              Textbooks, phones, furniture — find it all or sell what you don't need.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/listings"
                className="bg-ksu-gold text-ksu-green px-8 py-3 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-colors"
              >
                Browse Items
              </Link>
              <a
                href="https://wa.me/YOUR_BOT_NUMBER?text=START"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-ksu-green transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-300">
              No app needed — works on any phone with WhatsApp
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/listings?category=${cat.name.toLowerCase()}`}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className={`w-12 h-12 rounded-lg ${cat.color} flex items-center justify-center mb-4`}>
                <cat.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900">{cat.name}</h3>
              <p className="text-sm text-gray-500">{cat.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-ksu-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-12 text-center">Why KSU Market?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 bg-ksu-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-ksu-gold" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to sell?</h2>
          <p className="text-gray-600 mb-8">
            List your first item in 2 minutes on WhatsApp. No forms, no hassle.
          </p>
          <a
            href="https://wa.me/YOUR_BOT_NUMBER?text=SELL"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Start Selling on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}