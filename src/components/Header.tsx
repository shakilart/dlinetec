import React from 'react'

export default function Header() {
  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-20 py-0">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img
              className="w-80 h-16 object-contain"
              src="/header-logo.png"
              alt="D Line Technical Establishment"
            />
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            <a href="#" className="text-lg text-color-azure-14 font-normal hover:text-color-orange-53 transition">
              Home
            </a>
            <button className="px-4 py-2 bg-blue-900 text-white rounded hover:bg-blue-800 transition">
              Call Now
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
