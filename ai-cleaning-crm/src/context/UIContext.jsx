import React, { createContext, useContext, useMemo, useState } from 'react'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [drawerOpen, setDrawerOpen]   = useState(false)
  const [selectedRows, setSelectedRows] = useState([])
  const [filters, setFilters] = useState({
    dateRange: '7d',
    location: 'All',
    channel: 'All',
    status: [],
    search: ''
  })

  const value = useMemo(() => ({
    sidebarOpen, setSidebarOpen,
    drawerOpen, setDrawerOpen,
    selectedRows, setSelectedRows,
    filters, setFilters
  }), [sidebarOpen, drawerOpen, selectedRows, filters])

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => useContext(UIContext)
