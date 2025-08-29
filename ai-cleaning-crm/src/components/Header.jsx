import React from 'react'
import { Menu, Search, Settings, User } from 'lucide-react'
import { useUI } from '../context/UIContext.jsx'

export default function Header() {
  const { setSidebarOpen, filters, setFilters } = useUI()

  return (
    <header className="bg-white shadow-sm z-10">
      <div className="flex items-center justify-between h-16 px-4">
        <div className="flex items-center">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700 mr-3">
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex items-center space-x-2">
            <select className="border-0 rounded-md px-0 min-w-[70px] py-1 text-sm"
              value={filters.location}
              onChange={(e)=>setFilters({...filters, location: e.target.value})}
            >
              <option>TX</option>
              <option>CA</option>
              <option>All</option>
            </select>
          </div>
        </div>

        <div className="flex-1 max-w-lg mx-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 bg-rgba(177, 182, 196, 0.1); focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
        </div>

        <div className="flex items-center">
          <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
            <Settings className="h-6 w-6" />
          </button>
          <div className="ml-3">
            <User className="h-8 w-8 rounded-full bg-gray-200 p-1" />
          </div>
        </div>
      </div>
    </header>
  )
}
