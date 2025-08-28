import React from 'react'
import FilterBar from '../components/FilterBar'
import DataTable from '../components/DataTable'
import { mockChats } from '../data/mockData'

export default function Chats() {
  const columns = [
    { key: 'started',  label: 'Started' },
    { key: 'contact',  label: 'Contact' },
    { key: 'channel',  label: 'Channel' },
    { key: 'preview',  label: 'Preview' },
    { key: 'sla',      label: 'SLA' },
    { key: 'status',   label: 'Status' },
    { key: 'assignee', label: 'Assignee' },
  ]
  return (
    <>
      <FilterBar />
      <DataTable title="Chats" rows={mockChats} columns={columns} />
    </>
  )
}
