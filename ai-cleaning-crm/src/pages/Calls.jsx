import React from 'react'
import FilterBar from '../components/FilterBar.jsx'
import DataTable from '../components/DataTable.jsx'
import { mockCalls } from '../data/mockData.js'

export default function Calls() {
  const columns = [
    { key: 'time',        label: 'Time' },
    { key: 'caller',      label: 'Caller' },
    { key: 'direction',   label: 'Direction' },
    { key: 'source',      label: 'Source' },
    { key: 'duration',    label: 'Duration' },
    { key: 'recording',   label: 'Recording' },
    { key: 'disposition', label: 'Disposition' },
    { key: 'sentiment',   label: 'Sentiment' },
    { key: 'summary',     label: 'Summary' },
    { key: 'assignee',    label: 'Assignee' },
  ]
  return (
    <>
      <FilterBar />
      <DataTable title="Calls" rows={mockCalls} columns={columns} />
    </>
  )
}
