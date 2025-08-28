import React from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart3, Users, MessageSquare, Phone, Mail, CalendarDays } from 'lucide-react'
import { ChevronDown, Menu, X, Settings } from 'lucide-react'
import { useUI } from '../context/UIContext.jsx'

export default function Sidebar() {
    const { sidebarOpen, setSidebarOpen } = useUI()

    const navItemClass = ({ isActive }) =>
        `w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${isActive ? 'bg-blue-100 text-blue-900' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`

    return (
        <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
                <div className="flex items-center">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8" />
                    <span className="ml-2 text-xl font-semibold">Betty Miller Cleaning</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-700">
                    <X className="h-6 w-6" />
                </button>
            </div>

            <nav className="mt-5 px-2 space-y-1">
                <NavLink to="/dashboard" className={navItemClass}><BarChart3 className="h-5 w-5 mr-3" />Dashboard</NavLink>
                <NavLink to="/leads" className={navItemClass}><Users className="h-5 w-5 mr-3" />Leads</NavLink>
                <NavLink to="/customers" className={navItemClass}><Users className="h-5 w-5 mr-3" />Customers</NavLink>

                <NavLink to="/appointments" className={navItemClass}>
                    <CalendarDays className="h-5 w-5 mr-3" />Appointments
                </NavLink>

                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase mt-2">Conversations</div>
                <div className="ml-2 space-y-1">
                    <NavLink to="/conversations/calls" className={navItemClass}><Phone className="h-4 w-4 mr-3" />Calls</NavLink>
                    <NavLink to="/conversations/chats" className={navItemClass}><MessageSquare className="h-4 w-4 mr-3" />Chats</NavLink>
                    <NavLink to="/conversations/email" className={navItemClass}><Mail className="h-4 w-4 mr-3" />Email</NavLink>
                    <NavLink to="/conversations/sms" className={navItemClass}><MessageSquare className="h-4 w-4 mr-3" />SMS</NavLink>
                </div>
            </nav>
        </div>
    )
}
