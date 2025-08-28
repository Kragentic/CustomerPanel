import React from 'react'
import FilterBar from '../components/FilterBar'
import DataTable from '../components/DataTable'
import { mockEmails } from '../data/mockData'

export default function Email() {
  const columns = [
    { key: 'received',  label: 'Received' },
    { key: 'from',      label: 'From' },
    { key: 'subject',   label: 'Subject' },
    { key: 'campaign',  label: 'Campaign' },
    { key: 'status',    label: 'Status' },
    { key: 'lastReply', label: 'Last Reply' },
    { key: 'assignee',  label: 'Assignee' },
  ]
  return (
    <>
      <FilterBar />
      <DataTable title="Email" rows={mockEmails} columns={columns} />
    </>
  )
}
