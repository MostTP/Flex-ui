import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, Eye, MessageCircle, PlusCircle, Edit, Trash2, CheckCircle } from 'lucide-react'

const mockListings = [
  {
    _id: '1',
    title: 'Infinix Hot 10 - 64GB',
    price: 28000,
    status: 'active',
    views: 45,
    interestedBuyers: 3,
    images: ['https://via.placeholder.com/400x300'],
    createdAt: '2026-07-01'
  },
  {
    _id: '2',
    title: 'GST 101 Textbook',
    price: 1500,
    status: 'sold',
    views: 23,
    interestedBuyers: 1,
    images: ['https://via.placeholder.com/400x300'],
    createdAt: '2026-06-15'
  }
]

const statusColors = {
  active: 'bg-green-100 text-green-700',
  reserved: 'bg-yellow-100 text-yellow-700',
  sold: 'bg-gray-100 text-gray-700',
  expired: 'bg-red-100 text-red-700'
}

export default function MyListings() {
  const [listings] = useState(mockListings)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Listings</h1>
        <Link
          to="/sell"
          className="flex items-center gap-2 bg-ksu-green text-white px-4 py-2 rounded-lg font-semibold hover:bg-ksu-green-dark transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          New Listing
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No listings yet</h3>
          <p className="text-gray-500 mb-6">Start selling your used items to fellow KSU students</p>
          <Link to="/sell" className="btn-primary inline-flex items-center gap-2">
            <PlusCircle className="w-4 h-4" />
            List Your First Item
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((listing) => (
            <div key={listing._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4">
              <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img src={listing.images[0]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 truncate">{listing.title}</h3>
                    <p className="text-xl font-bold text-ksu-green">₦{listing.price.toLocaleString()}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[listing.status]}`}>
                    {listing.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {listing.views} views
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    {listing.interestedBuyers} interested
                  </span>
                  <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {listing.status === 'active' && (
                  <>
                    <button className="p-2 text-gray-400 hover:text-ksu-green transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Mark as Sold">
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}