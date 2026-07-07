import { MessageCircle, Search, Handshake, Star, Shield, AlertTriangle } from 'lucide-react'

const steps = [
  {
    icon: MessageCircle,
    title: 'Chat on WhatsApp',
    description: 'Message our bot on WhatsApp. No app download needed. Works on any phone.',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Search,
    title: 'Browse or List',
    description: 'Search for items you need or list what you want to sell with photos and price.',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: Handshake,
    title: 'Meet on Campus',
    description: 'Connect with buyers/sellers and meet at verified campus locations.',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    icon: Star,
    title: 'Rate & Build Trust',
    description: 'Leave reviews after transactions to build your reputation on campus.',
    color: 'bg-yellow-100 text-yellow-600'
  }
]

const safetyTips = [
  'Always meet in public campus spots during daylight hours',
  'Inspect the item thoroughly before making payment',
  'Never pay before seeing the item in person',
  'Bring a friend for high-value transactions',
  'Report suspicious listings or behavior immediately',
  'Check seller ratings and verification status before meeting'
]

export default function HowItWorks() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-ksu-green text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">How KSU Market Works</h1>
          <p className="text-xl text-gray-200">The safest way to buy and sell on campus</p>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center`}>
                  <step.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 bg-ksu-green text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <h3 className="font-bold text-gray-900">{step.title}</h3>
                </div>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety */}
      <div className="bg-red-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="w-8 h-8 text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900">Safety First</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {safetyTips.map((tip, i) => (
              <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Score */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Understanding Trust Scores</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🟢</span>
            </div>
            <h3 className="font-bold text-green-800 mb-2">Trusted (70-100)</h3>
            <p className="text-sm text-green-700">Verified student with multiple successful transactions and high ratings.</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🟡</span>
            </div>
            <h3 className="font-bold text-yellow-800 mb-2">Standard (50-69)</h3>
            <p className="text-sm text-yellow-700">Regular user. Exercise normal caution and verify items before payment.</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🔴</span>
            </div>
            <h3 className="font-bold text-red-800 mb-2">Caution (0-49)</h3>
            <p className="text-sm text-red-700">New user or unresolved disputes. Meet in public and inspect carefully.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to get started?</h2>
        <a
          href="https://wa.me/YOUR_BOT_NUMBER?text=START"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Chat with KSU Market Bot
        </a>
      </div>
    </div>
  )
}