
import React, { useMemo, useState } from 'react'
import  DataTable from '../components/DataTable'
import CalendarPanel from '../components/CalendarPanel'
import { makeAppointments, rowsFromEvents, pointsFromEvents } from '../data/mockData'
import { IoIosArrowBack } from "react-icons/io";

export default function Appointments() {
  const [events] = useState(() => makeAppointments())
  const [location, setLocation] = useState('All')
  const [focusId, setFocusId] = useState(null)
  const [show, setShow] = useState(true)

  const filtered = useMemo(() => location === 'All' ? events : events.filter(e => e.location === location), [events, location])
  const rows = useMemo(() => rowsFromEvents(filtered), [filtered])
  

  console.log("filtered",filtered)

  return (
    <div className="">
      {show ? <div className="card" style={{ padding: '12px' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
          <div className="flex items-center gap-3">
            <label>Location</label>
            <select value={location} onChange={e => setLocation(e.target.value)}>
              <option>All</option><option>CA</option><option>TX</option>
            </select>
          </div>
        </div>
        <DataTable
          columns={[
            { key: 'when', label: 'When' },
            { key: 'title', label:'Title' },
            { key: 'location', label: 'Location' },
            { key: 'status', label: 'Status' },
            { key: 'channel', label: 'Channel' },
            { key: 'assignees', label: 'Assignees' },
          ]}
          rows={rows}
          title="Appointments"
          onRowClick={(r) => { setFocusId(r.id); setShow(false) }}
        />
      </div> :( 
        <div className="card" style={{ padding: '12px' }}>
            <div onClick={()=>setShow(!show)} className='cursor-pointer'>
              <span className='flex  items-center gap-[2px]'><IoIosArrowBack size={20}/>BACK</span>
              </div>
          <CalendarPanel events={filtered} focusId={focusId} onEventClick={setFocusId} />
        </div>
      )}


      
    </div>
  )
}
