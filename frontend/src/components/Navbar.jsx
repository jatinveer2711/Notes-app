import React from 'react'

export default function Navbar() {
  return (
    <div>
  <nav className="bg-black h-12 flex items-center justify-center">
    <ul className="flex gap-6">
      <li>
        <a href="/" className="text-white hover:text-gray-300">
          Home
        </a>
      </li>
      <li>
        <a href="/search" className="text-white hover:text-gray-300">
          Search
        </a>
      </li>
      <li>
        <a href="/title" className="text-white hover:text-gray-300">
          Title
        </a>
      </li>
      <li>
        <a href="/content" className="text-white hover:text-gray-300">
          Content
        </a>
      </li>
    </ul>
  </nav>
</div>

  )
}
