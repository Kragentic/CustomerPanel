import React from 'react'
import { Calendar, MapPin, MessageSquare, Filter as FilterIcon, Star } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useUI } from '../context/UIContext.jsx'
import { dateRanges, locations, channels, statuses } from '../data/mockData.js'

export default function FilterBar() {
  const { filters, setFilters } = useUI()
  const { pathname } = useLocation()
  const isDashboard = pathname === '/dashboard'

  if (isDashboard) {
    return (
      <div className="flex flex-wrap gap-4 mb-6 shadow-[0px_0px_3px_rgb(51,51,51,14%)] border-[#f2f3f7] p-2">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-gray-500" />
          <select
            value={filters.dateRange}
            onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
            className="border border-gray-300 rounded-md outline-none px-3 py-1 text-sm focus-visible:outline-none focus:outline-none"
          >
            {dateRanges.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-gray-500" />
          <select
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm"
          >
            {locations.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-4 mb-6 rounded-sm bg-[#fff] shadow-[0px_0px_3px_rgb(51,51,51,14%)] border-[#f2f3f7] p-2">
      <div className="flex items-center space-x-2 relative">
        <Calendar className="h-4 w-4 text-gray-500 absolute left-[17px] top-[7px]" />
        <select
          value={filters.dateRange}
          onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
          className="border border-gray-300 rounded-md pr-3 pl-[30px] py-1 text-sm"
        >
          {dateRanges.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div className="flex items-center space-x-2 relative">
        <MapPin className="h-4 w-4 text-gray-500 absolute left-[17px] top-[7px]" />
        <select
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="border border-gray-300 rounded-md pr-3 pl-[30px] py-1 text-sm"
        >
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      <div className="flex items-center space-x-2 relative">
        <MessageSquare className="h-4 w-4 text-gray-500 absolute left-[17px] top-[7px]" />
        <select
          value={filters.channel}
          onChange={(e) => setFilters({ ...filters, channel: e.target.value })}
          className="border border-gray-300 rounded-md pr-3 pl-[30px] py-1 text-sm"
        >
          {channels.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="flex items-center space-x-2 ml-auto">
        <FilterIcon className="h-4 w-4 text-gray-500" />
        <div className="flex flex-wrap gap-2">
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => {
                if (filters.status.includes(s)) {
                  setFilters({ ...filters, status: filters.status.filter(x => x !== s) })
                } else {
                  setFilters({ ...filters, status: [...filters.status, s] })
                }
              }}
              className={`px-2 py-1 text-xs rounded-full ${
                filters.status.includes(s)
                  ? 'bg-blue-100 text-blue-800 border border-blue-200'
                  : 'bg-gray-100 text-gray-800 border border-gray-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center space-x-2 relative">
        <Star className="h-4 w-4 text-gray-500 absolute left-[17px] top-[7px]" />
        <select className="border border-gray-300 rounded-md pr-3 pl-[30px] py-1 text-sm" defaultValue="Saved Views">
          <option>Saved Views</option>
          <option>CA–Last 7d</option>
          <option>TX–Calls only</option>
        </select>
      </div>
    </div>
  )
}
