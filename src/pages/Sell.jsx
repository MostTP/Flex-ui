import { useState } from 'react'
import { Upload, DollarSign, MapPin, Camera, Check } from 'lucide-react'

const categories = [
  { value: 'electronics', label: 'Electronics', icon: '📱' },
  { value: 'textbooks', label: 'Textbooks', icon: '📚' },
  { value: 'furniture', label: 'Furniture', icon: '🛋️' },
  { value: 'fashion', label: 'Fashion', icon: '👕' },
  { value: 'appliances', label: 'Appliances', icon: '🔌' },
  { value: 'sports', label: 'Sports', icon: '⚽' },
  { value: 'others', label: 'Others', icon: '📦' },
]

const conditions = [
  { value: 'excellent', label: 'Excellent', desc: 'Like new, no issues' },
  { value: 'good', label: 'Good', desc: 'Minor wear, works well' },
  { value: 'fair', label: 'Fair', desc: 'Visible wear, functional' },
  { value: 'poor', label: 'Poor', desc: 'Heavy wear, needs repair' },
]

const locations = [
  'Library Front',
  'Student Union Building',
  'Gate A (Main Entrance)',
  'College of Pure and Applied Sciences',
  'College of ICT',
  'College of Engineering',
  'College of Education',
  'College of Humanities',
  'College of Management Sciences',
  'School of Postgraduate Studies',
  'Malete Market',
]

export default function Sell() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    condition: '',
    price: '',
    location: '',
    images: []
  })
  const [previewImages, setPreviewImages] = useState([])

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files)
    if (files.length + previewImages.length > 5) {
      alert('Maximum 5 images allowed')
      return
    }

    const newPreviews = files.map(file => URL.createObjectURL(file))
    setPreviewImages([...previewImages, ...newPreviews])
    setFormData({ ...formData, images: [...formData.images, ...files] })
  }

  const removeImage = (index) => {
    setPreviewImages(previewImages.filter((_, i) => i !== index))
    setFormData({ ...formData, images: formData.images.filter((_, i) => i !== index) })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // TODO: API call to create listing
    alert('Listing created! (Connect to backend to complete)')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Sell an Item</h1>
      <p className="text-gray-500 mb-8">List your item in minutes. Buyers will contact you on WhatsApp.</p>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step >= s ? 'bg-ksu-green text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 4 && <div className={`flex-1 h-1 rounded ${step > s ? 'bg-ksu-green' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Category & Details */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat.value })}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      formData.category === cat.value
                        ? 'border-ksu-green bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{cat.icon}</span>
                    <span className="text-sm font-medium">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Item Name</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Infinix Hot 10, GST 101 Textbook"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ksu-green"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your item, mention any defects, how long you've used it..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ksu-green"
              />
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!formData.category || !formData.title}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Condition & Price */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Condition</label>
              <div className="space-y-3">
                {conditions.map((cond) => (
                  <button
                    key={cond.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, condition: cond.value })}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      formData.condition === cond.value
                        ? 'border-ksu-green bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="font-semibold block">{cond.label}</span>
                    <span className="text-sm text-gray-500">{cond.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price (₦)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="e.g., 25000"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ksu-green"
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                💡 Tip: Check similar listings to price competitively
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-gray-200 rounded-lg font-semibold hover:bg-gray-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!formData.condition || !formData.price}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Photos */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Photos ({previewImages.length}/5)</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {previewImages.map((img, i) => (
                  <div key={i} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {previewImages.length < 5 && (
                  <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-ksu-green hover:bg-green-50 transition-colors">
                    <Camera className="w-8 h-8 text-gray-400 mb-1" />
                    <span className="text-xs text-gray-500">Add Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 py-3 border border-gray-200 rounded-lg font-semibold hover:bg-gray-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 btn-primary"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Location & Submit */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <MapPin className="w-4 h-4 inline mr-1" />
                Meetup Location
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {locations.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setFormData({ ...formData, location: loc })}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      formData.location === loc
                        ? 'border-ksu-green bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-sm">{loc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Listing Preview</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p><strong>Item:</strong> {formData.title}</p>
                <p><strong>Category:</strong> {formData.category}</p>
                <p><strong>Condition:</strong> {formData.condition}</p>
                <p><strong>Price:</strong> ₦{Number(formData.price).toLocaleString()}</p>
                <p><strong>Location:</strong> {formData.location}</p>
                <p><strong>Photos:</strong> {previewImages.length} uploaded</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-3 border border-gray-200 rounded-lg font-semibold hover:bg-gray-50"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={!formData.location}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                Post Listing
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}