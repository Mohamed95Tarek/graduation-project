import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const links = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Features', to: '/features' },
  { name: 'Target Users', to: '/target-users' },
  { name: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SA</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Smart Advisor</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
              Login
            </Link>
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
              Register
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {!mobileOpen ? <Bars3Icon className="w-6 h-6 text-gray-600" /> : <XMarkIcon className="w-6 h-6 text-gray-600" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t bg-white px-4 pb-4 pt-2 space-y-2">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="block py-2 text-gray-600 hover:text-indigo-600 text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex gap-2 pt-2 border-t">
            <Link to="/login" className="flex-1 text-center px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-600 rounded-lg" onClick={() => setMobileOpen(false)}>Login</Link>
            <Link to="/login" className="flex-1 text-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg" onClick={() => setMobileOpen(false)}>Register</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
