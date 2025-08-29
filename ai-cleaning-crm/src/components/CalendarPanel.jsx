import React, { useEffect, useRef, useMemo } from 'react'
import { Calendar } from '@fullcalendar/core'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

export default function CalendarPanel({ events, focusId, onEventClick }) {
  const rootRef = useRef(null)
  const calRef = useRef(null)
  const eventEls = useRef(new Map())

  // 👉 only keep the event with id === focusId
  const visibleEvents = useMemo(() => {
    if (!focusId) return []

    const assigneesEvents = events.find(ev => String(ev.id) === String(focusId)).assignees
    console.log("assigneesEvents",assigneesEvents ,events.filter(ev => String(ev.assignees) === String(assigneesEvents)))
    return events.filter(ev => String(ev.assignees) === String(assigneesEvents))
  }, [events, focusId])

  const highlight = (id) => {
    eventEls.current.forEach((el) => el.classList.remove('fc-event-focus'))
    if (!id) return
    const el = eventEls.current.get(id)
    if (el) {
      el.classList.add('fc-event-focus')
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  useEffect(() => {
    if (!rootRef.current) return

    calRef.current = new Calendar(rootRef.current, {
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      height: 'auto',
      initialView: 'timeGridWeek',
      events: visibleEvents,   // ✅ only focused event here
      eventClick: (info) => onEventClick?.(info.event.id),

       
      
      eventDidMount: (arg) => {
        const id = arg.event.id
        if (id) {
          eventEls.current.set(id, arg.el)
          if (id === focusId) {
            requestAnimationFrame(() => highlight(id))
          }
        }
      },
      eventWillUnmount: (arg) => {
        const id = arg.event.id
        if (id) eventEls.current.delete(id)
      },
    })

    calRef.current.render()
    return () => calRef.current?.destroy()
  }, []) // mount once

  // reload visibleEvents when focusId or events change
  useEffect(() => {
    if (!calRef.current) return
    calRef.current.removeAllEvents()
    calRef.current.addEventSource(visibleEvents)
    requestAnimationFrame(() => {
      if (focusId) highlight(focusId)
    })
  }, [visibleEvents, focusId])

  useEffect(() => {
    if (!calRef.current || !focusId) return
    const ev = calRef.current.getEventById(focusId)
    if (ev?.start) {
      calRef.current.gotoDate(ev.start)
      requestAnimationFrame(() => highlight(focusId))
    }
  }, [focusId])

  return (
    <>
      <style>{`
        .fc-event-focus {
          outline: 3px solid red;
          outline-offset: 2px;
          border-radius: 6px;
          z-index: 1000;
        }
      `}</style>
      <div ref={rootRef} />
    </>
  )
}
