import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { MapPin, Star, Shield, Calendar, Eye, MessageCircle, ArrowLeft, Flag } from 'lucide-react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function ListingDetail() {
  const { id } = useParams()

  const { data, isLoading } = useQuery(
    ['listing', id],
    async () => {
      const res = await axios.get(`${API_URL}/listings/${id}`)
      return res.data
    }
  )

  const listing = data?.data
  const seller = listing?.sellerId

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-ksu-green border-t-transparent rounded-full mx-auto" />
      </div>
    )
  }

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-500">Listing not found</p>
      </div>
    )
  }

  const conditionColors = {
    excellent: 'bg-green-100 text-green-700',
    good: 'bg-blue-100 text-blue-700',
    fair: 'bg-yellow-100 text-yellow-700',
    poor: 'bg-red-100 text-red-700'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/listings" className="flex items-center gap-2 text-gray-500 hover:text-ksu-green mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to listings
      </Link>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
            <img
              src={listing.images?.[0] || '/placeholder.jpg'}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>
          {listing.images?.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {listing.images.slice(1, 5).map((img, i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${conditionColors[listing.condition]}`}>
                {listing.condition}
              </span>
              <h1 className="text-3xl font-bold text-gray-900">{listing.title}</h1>
            </div>
            <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
              <Flag className="w-5 h-5" />
            </button>
          </div>

          <p className="text-4xl font-bold text-ksu-green mb-6">
            ₦{listing.price?.toLocaleString()}
          </p>

          {listing.originalPrice && (
            <p className="text-sm text-gray-500 mb-4">
              New price: ~₦{listing.originalPrice.toLocaleString()} 
              {listing.suggestedPrice && (
                <span className="ml-2 text-green-600">Suggested: ₦{listing.suggestedPrice.toLocaleString()}</span>
              )}
            </p>
          )}

          <div className="flex items-center gap-2 text-gray-600 mb-6">
            <MapPin className="w-5 h-5" />
            <span>Meet at: <strong>{listing.location}</strong></span>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600">{listing.description || 'No description provided.'}</p>
          </div>

          {/* Seller Info */}
          <div className="border border-gray-200 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-ksu-green rounded-full flex items-center justify-center text-white text-xl font-bold">
                {seller?.name?.[0] || '?'}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  {seller?.name || 'Unknown'}
                  {seller?.isVerified && <Shield className="w-4 h-4 text-green-500" />}
                </h3>
                <p className="text-sm text-gray-500">{seller?.department || 'KSU Student'}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    {seller?.rating?.toFixed(1) || 'New'}
                  </span>
                  <span className="text-sm text-gray-400">|</span>
                  <span className="text-sm text-gray-500">{seller?.totalSales || 0} sales</span>
                  <span className="text-sm text-gray-400">|</span>
                  <span className="text-sm text-gray-500">Trust: {seller?.trustScore || 50}/100</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Calendar className="w-4 h-4" />
              Listed {new Date(listing.createdAt).toLocaleDateString()}
              <span className="mx-2">|</span>
              <Eye className="w-4 h-4" />
              {listing.views} views
            </div>

            <a
              href={`https://wa.me/${seller?.phone?.replace('+', '')}?text=Hi%20${encodeURIComponent(seller?.name || '')},%20I%27m%20interested%20in%20your%20${encodeURIComponent(listing.title)}%20on%20KSU%20Market.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Safety Tips */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <h4 className="font-semibold text-yellow-800 mb-2">Safety Tips</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Always meet in public campus spots during daylight</li>
              <li>• Inspect the item before paying</li>
              <li>• Never pay before seeing the item</li>
              <li>• Report suspicious behavior immediately</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}