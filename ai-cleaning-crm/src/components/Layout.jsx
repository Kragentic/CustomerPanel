import React from 'react'
import Sidebar from './Sidebar.jsx'
import Header from './Header.jsx'
import { useUI } from '../context/UIContext.jsx'
import Footer from './Footer.jsx'

export default function Layout({ children }) {
  const { sidebarOpen } = useUI()

  return (
    <div className="flex h-screen bg-[#f5f6fb] font-ibm ">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 pb-[70px]">
          {children}
        </main>
          <Footer/>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75"></div>
        </div>
      )}
    
    </div>
  )
}
