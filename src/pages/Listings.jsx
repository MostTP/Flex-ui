import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Filter, MapPin, Star, ChevronDown } from 'lucide-react'
import { useQuery } from 'react-query'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const categories = ['All', 'Electronics', 'Textbooks', 'Furniture', 'Fashion', 'Appliances', 'Sports']
const conditions = ['All', 'Excellent', 'Good', 'Fair', 'Poor']
const sortOptions = [
  { value: 'createdAt:desc', label: 'Newest First' },
  { value: 'price:asc', label: 'Price: Low to High' },
  { value: 'price:desc', label: 'Price: High to Low' },
  { value: 'views:desc', label: 'Most Viewed' },
]

const locations = [
  'All Locations',
  'Library Front',
  'Student Union Building',
  'Gate A (Main Entrance)',
  'College of Pure and Applied Sciences',
  'College of ICT',
  'Malete Market',
]

function ListingCard({ listing }) {
  const seller = listing.sellerId
  const verified = seller?.isVerified

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative">
        <img
          src={listing.images?.[0] || '/placeholder.jpg'}
          alt={listing.title}
          className="w-full h-48 object-cover"
        />
        {listing.isFeatured && (
          <span className="absolute top-2 left-2 bg-ksu-gold text-ksu-green text-xs font-bold px-2 py-1 rounded">
            FEATURED
          </span>
        )}
        <span className={`absolute top-2 right-2 text-xs font-medium px-2 py-1 rounded ${
          listing.condition === 'excellent' ? 'bg-green-100 text-green-700' :
          listing.condition === 'good' ? 'bg-blue-100 text-blue-700' :
          listing.condition === 'fair' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {listing.condition}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 truncate">{listing.title}</h3>
        <p className="text-2xl font-bold text-ksu-green mb-2">
          ₦{listing.price?.toLocaleString()}
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4" />
          {listing.location}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium">
              {seller?.name?.[0] || '?'}
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-700">{seller?.name || 'Unknown'}</p>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-gray-500">{seller?.rating?.toFixed(1) || 'New'}</span>
                {verified && <span className="text-green-500 text-xs">✓</span>}
              </div>
            </div>
          </div>
          <span className="text-xs text-gray-400">
            {listing.views} views
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  const category = searchParams.get('category') || 'All'
  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || 'createdAt:desc'

  const { data, isLoading } = useQuery(
    ['listings', { category, search, sort }],
    async () => {
      const params = new URLSearchParams()
      if (category !== 'All') params.append('category', category.toLowerCase())
      if (search) params.append('search', search)
      params.append('sortBy', sort.split(':')[0])
      params.append('order', sort.split(':')[1])

      const res = await axios.get(`${API_URL}/listings?${params}`)
      return res.data
    }
  )

  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams)
    if (value === 'All') {
      newParams.delete(key)
    } else {
      newParams.set(key, value)
    }
    setSearchParams(newParams)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Browse Items</h1>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search items..."
              value={search}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ksu-green"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <Filter className="w-5 h-5" />
            Filters
          </button>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="appearance-none px-4 py-3 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ksu-green bg-white"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilter('category', cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-ksu-green text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {showFilters && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
              <select className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                {conditions.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                {locations.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <div className="flex gap-2">
                <input type="number" placeholder="Min" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                <input type="number" placeholder="Max" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin w-8 h-8 border-4 border-ksu-green border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-500">Loading items...</p>
        </div>
      ) : data?.data?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No items found</p>
          <p className="text-gray-400">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data?.data?.map((listing) => (
            <ListingCard key={listing._id} listing={listing} />
          ))}
        </div>
      )}

      {data?.pages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(data.pages)].map((_, i) => (
            <button
              key={i}
              className={`w-10 h-10 rounded-lg font-medium ${
                data.page === i + 1
                  ? 'bg-ksu-green text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}