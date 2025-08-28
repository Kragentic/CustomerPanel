import React from 'react'
import FilterBar from '../components/FilterBar.jsx'
import DataTable from '../components/DataTable.jsx'
import { mockLeads } from '../data/mockData.js'

export default function Leads() {
  const columns = [
    { key: 'id',        label: 'ID' },
    { key: 'name',      label: 'Name' },
    { key: 'contact',   label: 'Contact' },
    { key: 'source',    label: 'Source' },
    { key: 'status',    label: 'Status' },
    { key: 'assignee',  label: 'Assignee' },
    { key: 'createdAt', label: 'Created' },
    { key: 'type',      label: 'Type' },
    { key: 'service',   label: 'Service' },
    { key: 'sqFt',      label: 'Sq Ft' },
    { key: 'beds',      label: 'Beds' },
    { key: 'baths',     label: 'Baths' },
    { key: 'zip',       label: 'ZIP' },
    { key: 'price',     label: 'Price' },
    { key: 'lastTouch', label: 'Last Touch' },
    { key: 'age',       label: 'Age' },
  ]

  return (
    <>
      <FilterBar />
      <DataTable title="Leads" rows={mockLeads} columns={columns} />
    </>
  )
}
