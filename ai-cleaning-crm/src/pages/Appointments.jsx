import React, { useMemo, useRef, useState } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { mockAppointments } from '../data/mockData'
import { Calendar, Filter, Plus, X } from 'lucide-react'
import { useUI } from '../context/UIContext'

// Simple inline modal for create/edit
function EventModal({ open, initial, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(() => initial || {
    title: '',
    start: '',
    end: '',
    tech: '',
    location: '',
    type: ''
  })

  if (!open) return null

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-semibold">{initial?.id ? 'Edit appointment' : 'New appointment'}</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-500" /></button>
        </div>
        <div className="p-4 space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Title</label>
            <input className="w-full border rounded-md px-3 py-2"
              value={form.title} onChange={e=>update('title', e.target.value)} placeholder="Job title" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Start</label>
              <input type="datetime-local" className="w-full border rounded-md px-3 py-2"
                value={form.start} onChange={e=>update('start', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">End</label>
              <input type="datetime-local" className="w-full border rounded-md px-3 py-2"
                value={form.end} onChange={e=>update('end', e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Tech</label>
              <input className="w-full border rounded-md px-3 py-2"
                value={form.tech} onChange={e=>update('tech', e.target.value)} placeholder="Assignee" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Location</label>
              <input className="w-full border rounded-md px-3 py-2"
                value={form.location} onChange={e=>update('location', e.target.value)} placeholder="City / Zone" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Type</label>
              <input className="w-full border rounded-md px-3 py-2"
                value={form.type} onChange={e=>update('type', e.target.value)} placeholder="Deep Clean, etc." />
            </div>
          </div>
        </div>
        <div className="px-4 py-3 border-t flex gap-2 justify-end">
          {initial?.id && (
            <button onClick={()=>onDelete(initial)} className="px-3 py-2 border rounded-md text-red-600">
              Delete
            </button>
          )}
          <button onClick={onClose} className="px-3 py-2 border rounded-md">Cancel</button>
          <button
            onClick={()=>onSave({ ...initial, ...form })}
            className="px-3 py-2 rounded-md bg-blue-600 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Appointments() {
  const { filters } = useUI()
  const calendarRef = useRef(null)
  const [events, setEvents] = useState(mockAppointments)
  const [modal, setModal] = useState({ open: false, initial: null })

  // Optionally filter events by location or search (simple demo)
  const filtered = useMemo(() => {
    return events.filter(e => {
      const matchLoc = filters.location === 'All' || (e.extendedProps?.location || '').toLowerCase().includes(filters.location.toLowerCase())
      const matchSearch = !filters.search || e.title.toLowerCase().includes(filters.search.toLowerCase())
      return matchLoc && matchSearch
    })
  }, [events, filters])

  const openCreate = (start, end) => {
    setModal({
      open: true,
      initial: {
        title: '',
        start: start?.toISOString().slice(0,16),
        end:   end?.toISOString().slice(0,16),
        tech: '',
        location: '',
        type: ''
      }
    })
  }

  const openEdit = (clickInfo) => {
    const ev = clickInfo.event
    setModal({
      open: true,
      initial: {
        id: ev.id,
        title: ev.title,
        start: ev.start?.toISOString().slice(0,16),
        end: ev.end?.toISOString().slice(0,16),
        tech: ev.extendedProps?.tech || '',
        location: ev.extendedProps?.location || '',
        type: ev.extendedProps?.type || ''
      }
    })
  }

  const handleSave = (data) => {
    if (data.id) {
      setEvents(prev => prev.map(e => e.id === data.id ? ({
        ...e,
        title: data.title,
        start: data.start,
        end: data.end,
        extendedProps: { tech: data.tech, location: data.location, type: data.type }
      }) : e))
    } else {
      const id = `ev-${Math.random().toString(36).slice(2,8)}`
      setEvents(prev => [...prev, {
        id,
        title: data.title || 'New appointment',
        start: data.start,
        end: data.end,
        extendedProps: { tech: data.tech, location: data.location, type: data.type }
      }])
    }
    setModal({ open: false, initial: null })
  }

  const handleDelete = (initial) => {
    setEvents(prev => prev.filter(e => e.id !== initial.id))
    setModal({ open: false, initial: null })
  }

  return (
    <div className="space-y-4">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold">Appointments</h2>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={()=>openCreate(new Date(), new Date(Date.now()+60*60*1000))}
            className="inline-flex items-center px-3 py-2 rounded-md border bg-white hover:bg-gray-50">
            <Plus className="w-4 h-4 mr-2" /> New Appointment
          </button>
          <button className="inline-flex items-center px-3 py-2 rounded-md border bg-white hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" /> Filters
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-xl shadow overflow-hidden p-2">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          slotMinTime="07:00:00"
          slotMaxTime="20:00:00"
          nowIndicator={true}
          selectable={true}
          selectMirror={true}
          editable={true}
          eventOverlap={true}
          events={filtered}
          // Create via drag on empty slots
          select={(info) => openCreate(info.start, info.end)}
          // Drag/resize updates
          eventDrop={(info) => {
            setEvents(prev => prev.map(e => e.id === info.event.id ? {
              ...e, start: info.event.start, end: info.event.end
            } : e))
          }}
          eventResize={(info) => {
            setEvents(prev => prev.map(e => e.id === info.event.id ? {
              ...e, start: info.event.start, end: info.event.end
            } : e))
          }}
          // Click to edit
          eventClick={openEdit}
          height="calc(100vh - 220px)"
        />
      </div>

      <EventModal
        open={modal.open}
        initial={modal.initial}
        onClose={() => setModal({ open: false, initial: null })}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  )
}
