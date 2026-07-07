import { MessageCircle, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <MessageCircle className="w-6 h-6 text-ksu-gold" />
              <span>KSU Market</span>
            </div>
            <p className="text-sm text-gray-400">
              The safest marketplace for Kwara State University students. 
              Buy and sell used items on campus.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/listings" className="hover:text-ksu-gold transition-colors">Browse Items</Link></li>
              <li><Link to="/sell" className="hover:text-ksu-gold transition-colors">Sell an Item</Link></li>
              <li><Link to="/how-it-works" className="hover:text-ksu-gold transition-colors">How It Works</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/listings?category=electronics" className="hover:text-ksu-gold transition-colors">Electronics</Link></li>
              <li><Link to="/listings?category=textbooks" className="hover:text-ksu-gold transition-colors">Textbooks</Link></li>
              <li><Link to="/listings?category=furniture" className="hover:text-ksu-gold transition-colors">Furniture</Link></li>
              <li><Link to="/listings?category=fashion" className="hover:text-ksu-gold transition-colors">Fashion</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-ksu-gold transition-colors">Safety Tips</a></li>
              <li><a href="#" className="hover:text-ksu-gold transition-colors">Report an Issue</a></li>
              <li><a href="#" className="hover:text-ksu-gold transition-colors">Contact Admin</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} KSU Market. Built with <Heart className="w-4 h-4 inline text-red-500" /> for KSU students.
          </p>
          <p className="text-sm text-gray-500">
            Kwara State University, Malete
          </p>
        </div>
      </div>
    </footer>
  )
}