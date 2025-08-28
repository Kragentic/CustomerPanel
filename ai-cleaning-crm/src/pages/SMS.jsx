import React from 'react'
import FilterBar from '../components/FilterBar'
import DataTable from '../components/DataTable'
import { mockSMS } from '../data/mockData'

export default function SMS() {
  const columns = [
    { key: 'time',     label: 'Time' },
    { key: 'contact',  label: 'Contact' },
    { key: 'preview',  label: 'Preview' },
    { key: 'campaign', label: 'Campaign' },
    { key: 'status',   label: 'Status' },
    { key: 'assignee', label: 'Assignee' },
  ]
  return (
    <>
      <FilterBar />
      <DataTable title="SMS" rows={mockSMS} columns={columns} />
    </>
  )
}
