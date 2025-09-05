import React from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart3, Users, MessageSquare, Phone, Mail, CalendarDays } from 'lucide-react'
import { ChevronDown, Menu, X, Settings } from 'lucide-react'
import { useUI } from '../context/UIContext.jsx'

export default function Sidebar() {
    const { sidebarOpen, setSidebarOpen } = useUI()

    const navItemClass = ({ isActive }) =>
        `w-full flex items-center px-[28px] min-h-[62px] font-medium text-[16px] text-[#fff] border-b border-[#355b76] ${isActive ? 'bg-[#f3f4f9] text-[#003255]' : 'text-gray-600 hover:bg-[#f3f4f9] hover:text-[#003255]'
        }`

    return (
        <div className={`fixed inset-y-0 left-0 bottom-0 z-50 w-64 bg-[#003255]  transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
            <div className="flex items-center justify-between min-h-[62px] px-[28px] border-b border-[#d3d3d3]">
                <div className="flex items-center ">
                    <span className="text-lg font-semibold text-[#fff]">Betty Miller Cleaning</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-700">
                    <X className="h-6 w-6" />
                </button>
            </div>

            <nav className="">
                <NavLink to="/dashboard" className={navItemClass}><BarChart3 className="h-[29px] w-[29px] mr-[6px]" />Dashboard</NavLink>
                <NavLink to="/leads" className={navItemClass}><Users className="h-[29px] w-[29px] mr-[6px]" />Leads</NavLink>
                <NavLink to="/customers" className={navItemClass}><Users className="h-[29px] w-[29px] mr-[6px]" />Customers</NavLink>

                <NavLink to="/appointments" className={navItemClass}>
                    <CalendarDays className="h-[29px] w-[29px] mr-[6px]" />Appointments
                </NavLink>
                <div className='absolute bottom-0 left-0 right-0 px-[28px] border-t border-[#355b76]'>
                    
                    <div className="flex justify-between items-center min-h-[62px] ">
                        <NavLink to="/conversations/calls" ><Phone className="h-[25px] w-[25px] text-[#fff]" /></NavLink>
                        <NavLink to="/conversations/chats" ><MessageSquare className="h-[25px] w-[25px] text-[#fff]" /></NavLink>
                        <NavLink to="/conversations/email" ><Mail className="h-[25px] w-[25px] text-[#fff]" /></NavLink>
                        <NavLink to="/conversations/sms" ><MessageSquare className="h-[25px] w-[25px] text-[#fff]" /></NavLink>
                    </div>
                </div>
            </nav>
        </div>
    )
}
