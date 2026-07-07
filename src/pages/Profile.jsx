import { useState } from 'react'
import { Star, Shield, Package, ShoppingBag, Edit, Upload, Award } from 'lucide-react'

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false)

  // Mock data - replace with API call
  const user = {
    name: 'Adebayo Tunde',
    department: 'Computer Science',
    level: '400',
    phone: '+2348101234567',
    isVerified: true,
    rating: 4.5,
    totalReviews: 12,
    totalSales: 8,
    totalBuys: 5,
    trustScore: 85,
    badges: ['verified', 'top_seller'],
    joinedDate: 'September 2024'
  }

  const trustColor = user.trustScore >= 70 ? 'text-green-600' : 
                     user.trustScore >= 50 ? 'text-yellow-600' : 'text-red-600'
  const trustLabel = user.trustScore >= 70 ? 'Trusted Seller' : 
                     user.trustScore >= 50 ? 'Standard' : 'Caution'

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Column - Profile Card */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-24 h-24 bg-ksu-green rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
              {user.name[0]}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-gray-500 text-sm">{user.department}, {user.level} Level</p>

            <div className="flex items-center justify-center gap-1 mt-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{user.rating}</span>
              <span className="text-gray-400 text-sm">({user.totalReviews} reviews)</span>
            </div>

            <div className={`mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 ${trustColor}`}>
              <Shield className="w-4 h-4" />
              {trustLabel} ({user.trustScore}/100)
            </div>

            {user.isVerified && (
              <div className="mt-2 inline-flex items-center gap-1 text-green-600 text-sm">
                <Award className="w-4 h-4" />
                Verified Student
              </div>
            )}

            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {user.badges.map((badge) => (
                <span key={badge} className="px-2 py-1 bg-ksu-gold text-ksu-green text-xs font-bold rounded">
                  {badge === 'verified' ? '✓ VERIFIED' : badge === 'top_seller' ? '⭐ TOP SELLER' : badge.toUpperCase()}
                </span>
              ))}
            </div>

            <button
              onClick={() => setIsEditing(!isEditing)}
              className="mt-4 w-full flex items-center justify-center gap-2 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-4">
            <h3 className="font-semibold text-gray-900 mb-4">Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-600">
                  <Package className="w-4 h-4" />
                  <span className="text-sm">Items Sold</span>
                </div>
                <span className="font-bold text-lg">{user.totalSales}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-600">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="text-sm">Items Bought</span>
                </div>
                <span className="font-bold text-lg">{user.totalBuys}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2 space-y-6">
          {/* Verification */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Account Verification</h3>
            {user.isVerified ? (
              <div className="flex items-center gap-3 text-green-600 bg-green-50 p-4 rounded-lg">
                <Shield className="w-6 h-6" />
                <div>
                  <p className="font-semibold">You are verified!</p>
                  <p className="text-sm text-green-700">Your matric card has been approved. Verified sellers get 3x more views.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-600">Upload your matric card to get verified and increase trust with buyers.</p>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-ksu-green hover:bg-green-50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Click to upload matric card photo</p>
                </div>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Listings</h3>
            <div className="text-center py-8 text-gray-500">
              <Package className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No active listings yet</p>
              <a href="/sell" className="text-ksu-green font-medium hover:underline">List your first item</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}