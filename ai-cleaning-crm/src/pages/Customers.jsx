import React from 'react'
import FilterBar from '../components/FilterBar.jsx'
import DataTable from '../components/DataTable.jsx'
import { mockCustomers } from '../data/mockData.js'

export default function Customers() {
  const columns = [
    { key: 'id',        label: 'ID' },
    { key: 'name',      label: 'Name' },
    { key: 'contact',   label: 'Contact' },
    { key: 'source',    label: 'Source' },
    { key: 'status',    label: 'Status' },     // not in mock; safe to keep, will show blank
    { key: 'assignee',  label: 'Assignee' },   // not in mock; safe to keep, will show blank
    { key: 'city',      label: 'City' },
    { key: 'zip',       label: 'ZIP' },
    { key: 'firstSeen', label: 'First Seen' },
    { key: 'lastJob',   label: 'Last Job' },
    { key: 'jobs',      label: 'Jobs' },
    { key: 'spend',     label: 'Spend' },
    { key: 'tags',      label: 'Tags' },
  ]

  return (
    <>
      <FilterBar />
      <DataTable title="Customers" rows={mockCustomers} columns={columns} />
    </>
  )
}
