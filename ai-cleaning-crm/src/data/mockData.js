import { v4 as uuid } from 'uuid'

import dayjs from 'dayjs'

const zips = { CA:['92626','92704','92801'], TX:['75001','75002','75006'] }
const latlng = {
  '92626':[33.677,-117.907], '92704':[33.724,-117.906], '92801':[33.844,-117.953],
  '75001':[32.958,-96.822], '75002':[33.084,-96.669], '75006':[32.968,-96.899],
}

const names = ['John Smith','Maria Garcia','Mike Chen','Ava Patel','Noah Brown','Emma Davis','Oliver Wilson']
export const mockLeads = [
  { id: 'L001', createdAt: '2024-01-15', name: 'John Smith', contact: '***-***-1234', source: 'Google LSA', type: 'Web lead', service: 'Deep Clean', sqFt: 1200, beds: 3, baths: 2, zip: '75001', price: '$180', assignee: 'Sarah Johnson', status: 'New', lastTouch: '2h ago', age: '1d' },
  { id: 'L002', createdAt: '2024-01-14', name: 'Maria Garcia', contact: '***-***-5678', source: 'Yelp', type: 'Inbound call', service: 'Move-in/out', sqFt: 800, beds: 2, baths: 1, zip: '75002', price: '$120', assignee: 'Mike Chen', status: 'Qualified', lastTouch: '1d ago', age: '2d' },
]

export const mockCustomers = [
  { id: 'C001', name: 'John Smith', contact: 'john@email.com', city: 'Dallas', zip: '75001', firstSeen: '2024-01-15', lastJob: '2024-01-20', jobs: 3, spend: '$540', source: 'Google LSA', tags: ['VIP'], owner: 'Sarah Johnson' },
  { id: 'C002', name: 'Maria Garcia', contact: 'maria@email.com', city: 'Austin', zip: '75002', firstSeen: '2024-01-14', lastJob: '2024-01-18', jobs: 2, spend: '$360', source: 'Yelp', tags: ['Repeat'], owner: 'Mike Chen' },
]

export const mockCalls = [
  { time: '2024-01-15 14:30', caller: 'John Smith', direction: 'Inbound', source: 'Google', duration: '3:45', recording: true, disposition: 'Appointment', sentiment: 'Positive', summary: 'Interested in deep clean service', assignee: 'Sarah Johnson' },
  { time: '2024-01-15 13:15', caller: 'Maria Garcia', direction: 'Outbound', source: 'Yelp', duration: '2:20', recording: true, disposition: 'Callback', sentiment: 'Neutral', summary: 'Requested callback for pricing', assignee: 'Mike Chen' },
]

export const mockChats = [
  { started: '2024-01-15 14:00', contact: 'John Smith', channel: 'Website', preview: 'Hi, I need a quote for...', sla: '2h', status: 'Open', assignee: 'Sarah Johnson' },
  { started: '2024-01-15 13:30', contact: 'Maria Garcia', channel: 'Facebook', preview: 'What are your hours?', sla: '1h', status: 'Resolved', assignee: 'Mike Chen' },
]

export const mockEmails = [
  { received: '2024-01-15 12:00', from: 'john@email.com', subject: 'Service Inquiry', campaign: 'Winter Promo', status: 'Open', assignee: 'Sarah Johnson', lastReply: '2024-01-15 12:15' },
  { received: '2024-01-15 11:30', from: 'maria@email.com', subject: 'Follow-up Question', campaign: 'Direct', status: 'Replied', assignee: 'Mike Chen', lastReply: '2024-01-15 11:45' },
]

export const mockSMS = [
  { time: '2024-01-15 10:00', contact: 'John Smith', preview: 'Can you send me the quote?', campaign: 'Service Reminder', status: 'Sent', assignee: 'Sarah Johnson' },
  { time: '2024-01-15 09:30', contact: 'Maria Garcia', preview: 'Yes, that works for me', campaign: 'Appointment Confirmation', status: 'Delivered', assignee: 'Mike Chen' },
]

export const dateRanges = ['Yesterday', 'Today', '7d', '30d', 'Custom']
export const locations  = ['TX', 'CA', 'All']
export const channels   = ['Google', 'Yelp', 'Facebook', 'Website', 'Phone', 'SMS', 'Email', 'All']
export const statuses   = ['New', 'Contacted', 'Qualified', 'Scheduled', 'Won', 'Lost']


export const mockAppointments = [
  {
    id: 'ev-1',
    title: 'Deep Clean – John Smith',
    start: '2025-08-28T10:00:00',
    end:   '2025-08-28T11:30:00',
    extendedProps: { tech: 'Sarah Johnson', location: 'TX / Dallas', type: 'Deep Clean' }
  },
  {
    id: 'ev-2',
    title: 'Move-out – Maria Garcia',
    start: '2025-08-29T14:00:00',
    end:   '2025-08-29T15:00:00',
    extendedProps: { tech: 'Mike Chen', location: 'CA / Austin', type: 'Move-out' }
  }
]

export const points = [
  { lat:33.6846, lng:-117.8265, label:'Irvine Lead', meta:'Deep clean, 3bd/2ba', weight:10 },
  { lat:33.8366, lng:-117.9143, label:'Anaheim Lead', meta:'Move-out clean', weight:8 },
  { lat:30.2672, lng:-97.7431, label:'Austin Lead', meta:'Quote requested', weight:6 },
]
   export const dashboardStats = [
    { label: 'Inbound Calls', value: '142', delta: '+12%' , color: 'bg-blue-500' },
    { label: 'Outbound Calls', value: '89', delta: '-5%',  color: 'bg-green-500' },
    { label: 'Booked Appointments', value: '67', delta: '+8%' , color: 'bg-purple-500' },
    { label: 'Revenue', value: '$12,450', delta: '+15%', color: 'bg-emerald-500' },
    { label: 'Rescheduled', value: '12', delta: '+3%', color: 'bg-yellow-500' },
    { label: 'Cancelled', value: '8', delta: '-2%', color: 'bg-red-500' },
    { label: 'Sync Errors', value: '3', delta: '-1%', color: 'bg-orange-500' }
  ];


export const calls = [
  { id: uuid(), when: '2025-08-24 14:12', dir:'Inbound', from:'YELP', sentiment:'positive', disposition:'Appointment', summary:'Asked for deep clean. Scheduled.', recording:'/recordings/1.mp3' },
  { id: uuid(), when: '2025-08-24 15:30', dir:'Outbound', from:'GOOGLE', sentiment:'neutral', disposition:'Callback', summary:'Requested callback tomorrow.', recording:'/recordings/2.mp3' },
  { id: uuid(), when: '2025-08-25 09:45', dir:'Inbound', from:'WEBSITE', sentiment:'negative', disposition:'Not Interested', summary:'Price too high.', recording:'/recordings/3.mp3' },
  { id: uuid(), when: '2025-08-25 09:45', dir:'Inbound', from:'WEBSITE', sentiment:'negative', disposition:'Not Interested', summary:'Price too high.', recording:'/recordings/3.mp3' },
    { id: uuid(), when: '2025-08-25 09:45', dir:'Inbound', from:'WEBSITE', sentiment:'negative', disposition:'Not Interested', summary:'Price too high.', recording:'/recordings/3.mp3' },
      { id: uuid(), when: '2025-08-25 09:45', dir:'Inbound', from:'WEBSITE', sentiment:'negative', disposition:'Not Interested', summary:'Price too high.', recording:'/recordings/3.mp3' },
        { id: uuid(), when: '2025-08-25 09:45', dir:'Inbound', from:'WEBSITE', sentiment:'negative', disposition:'Not Interested', summary:'Price too high.', recording:'/recordings/3.mp3' },
  
]

export function pointsFromEvents(events){
  return events.map(e=>({ lat: e.lat, lng: e.lng, label: `${e.title} (${e.zip})` }))
}

export function makeAppointments(seedDate=dayjs()){
  const arr = []
  for(let i=0;i<18;i++){
    const loc = Math.random()>.5?'CA':'TX'
    const zip = zips[loc][Math.floor(Math.random()*zips[loc].length)]
    const [lat,lng] = latlng[zip]
    const start = seedDate.hour(9).minute(0).add(Math.floor(Math.random()*480),'minute')
    const dur = [60,90,120][Math.floor(Math.random()*3)]
    arr.push({
      id: `evt-${101+i}`,
      title: `${['Deep Clean','Move-out','Regular'][Math.floor(Math.random()*3)]} - ${names[Math.floor(Math.random()*names.length)]}`,
      start: start.toISOString(),
      end: start.add(dur,'minute').toISOString(),
      location: loc,
      status: ['NEW','CONFIRMED','COMPLETED','CANCELLED'][Math.floor(Math.random()*4)],
      person: Math.random()>.5?'LEAD':'CUSTOMER',
      zip,
      lat, lng,
      channel: channels[Math.floor(Math.random()*channels.length)],
      assignees:  ['Jessica','Vicki','TeamA','TeamB'][Math.floor(Math.random()*4)] 
    })
  }
  return arr
}

export function rowsFromEvents(events){
  return events.map(e=>({
    id: e.id,
    when: dayjs(e.start).format('YYYY-MM-DD HH:mm'),
    title: e.title,
    location: e.location,
    status: e.status,
    channel: e.channel,
    assignees: e.assignees
  }))
}



