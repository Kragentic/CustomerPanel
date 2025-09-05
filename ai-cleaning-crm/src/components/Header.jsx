import React from 'react'
import { Menu, Search, Settings, User } from 'lucide-react'
import { useUI } from '../context/UIContext.jsx'

export default function Header() {
  const { setSidebarOpen, filters, setFilters } = useUI()

  return (
    <header className="bg-white border-b border-[#d3d3d3]  min-h-[62px] z-10">
      <div className="flex items-center justify-between min-h-[61px]  px-[28px]">
        <div className="flex items-center">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700 mr-3">
            <Menu className="h-6 w-6" />
          </button>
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

        <div className="flex items-center gap-[10px]">
          <div className="flex items-center space-x-2">
            <select className="border border-[#d3d3d3]  rounded-[4px] p-[10px] min-w-[200px] h-[45px] text-sm focus:outline-none focus:border-[#003255]"
              value={filters.location}
              onChange={(e)=>setFilters({...filters, location: e.target.value})}
            >
              <option>TX</option>
              <option>CA</option>
              <option>All</option>
            </select>
          </div>
          <div className="ml-3 flex items-center gap-[6px] cursor-pointer">
            <User className="h-8 w-8 rounded-full bg-gray-200 p-1" /> <span className='font-medium'>Baljinder</span> 
            <svg  className="h-[15px] w-[15px] ml-[5px]" xmlns="http://www.w3.org/2000/svg" xmlns:cc="http://creativecommons.org/ns#" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" xmlns:svg="http://www.w3.org/2000/svg" id="svg8" height="48" viewBox="0 0 96 96" width="48"><g id="layer1" transform="translate(0 -312.067)"><path id="path957" d="m87.989871 336.72877a4.0003998 4.0003998 0 0 0 -2.820312 1.1836l-37.179688 35.92968-37.179688-35.92968a4.0003998 4.0003998 0 0 0 -2.8906244-1.16406 4.0003998 4.0003998 0 0 0 -2.6679688 6.91406l39.9570312 38.61718a4.0003998 4.0003998 0 0 0 5.5625 0l39.957032-38.61718a4.0003998 4.0003998 0 0 0 -2.738282-6.9336z" fill-rule="evenodd" font-variant-ligatures="normal" font-variant-position="normal" font-variant-caps="normal" font-variant-numeric="normal" font-variant-alternates="normal" font-feature-settings="normal" text-indent="0" text-align="start" text-decoration-line="none" text-decoration-style="solid" text-decoration-color="#000000" text-transform="none" text-orientation="mixed" white-space="normal" shape-padding="0" isolation="auto" mix-blend-mode="normal" solid-color="#000000" solid-opacity="1" vector-effect="none"/></g></svg>
          </div>
        </div>
      </div>
    </header>
  )
}
