import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SA</span>
              </div>
              <span className="font-bold text-lg text-white">Smart Advisor</span>
            </div>
            <p className="text-sm">AI-powered academic advisory system for smarter learning paths.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <Link to="/" className="block hover:text-white transition-colors">Home</Link>
              <Link to="/about" className="block hover:text-white transition-colors">About</Link>
              <Link to="/features" className="block hover:text-white transition-colors">Features</Link>
              <Link to="/contact" className="block hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">For Users</h4>
            <div className="space-y-2 text-sm">
              <Link to="/login" className="block hover:text-white transition-colors">Student Portal</Link>
              <Link to="/login" className="block hover:text-white transition-colors">Instructor Portal</Link>
              <Link to="/login" className="block hover:text-white transition-colors">Admin Panel</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm">
              <p>info@smartadvisor.edu</p>
              <p>+1 (555) 123-4567</p>
              <p>University Campus, Building A</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 Smart Academic Advisor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
