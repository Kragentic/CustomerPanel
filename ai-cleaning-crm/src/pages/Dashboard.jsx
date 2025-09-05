import React, { useRef,useMemo,useState} from 'react'
import { BarChart3 } from 'lucide-react'
import FilterBar from '../components/FilterBar'
import { pointsFromEvents, dashboardStats, calls,makeAppointments } from '../data/mockData'
import HeatMap from '../components/HeatMap.jsx'
import DataTable from '../components/DataTable'
import LineGraph from '../components/LineGraph'
import { useNavigate } from "react-router-dom";
import BarGraph from '../components/BarGraph.jsx'

export default function Dashboard() {
  const navigate = useNavigate();
  const graphRef = useRef(null); // 👈 create a ref for the Graph section
    const [events] = useState(() => makeAppointments())
    const [location, setLocation] = useState('All')

  const filtered = useMemo(() => location === 'All' ? events : events.filter(e => e.location === location), [events, location])
 
    const points = useMemo(() => pointsFromEvents(filtered), [filtered])
    console.log("points",points);
  const handleClick = (label) => {
    if (label === "Inbound Calls" || label === "Outbound Calls") {
      navigate("/conversations/calls");
    } 
    else if (label === "Booked Appointments") {
      navigate("/appointments");
    } 
    else if (label === "Revenue") {
      graphRef.current?.scrollIntoView({ behavior: "smooth" }); // 👈 scroll to graph
    }
  };

  return (
    <div>
      <div className='border-b border-[#d3d3d3] pb-[17px] mb-[15px]' >
        <h2 className='text-[20px] font-semibold  text-[#2c2e31]'>Welcome Baljinder</h2>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {dashboardStats.map((stat, index) => (
          <div
            key={index}
            className=" group bg-white rounded-xl border border-[#f2f3f7] p-6 hover:bg-[#e6effc] hover:border-[#1a6ac9] hover:shadow-[6px_9px_4px_rgb(0,0,0,11%)] transition-shadow duration-200 cursor-pointer"
            onClick={() => handleClick(stat.label)}
          >
            <p className="text-[16px] font-medium text-[#2c2e31]">{stat.label}</p>
            <p className="text-[50px] font-bold text-[#2c2e31] group-hover:text-[#1a6ac9] leading-[55px]">{stat.value}</p>
            <p className={`text-[16px] ${stat.delta.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {stat.delta} vs last week
            </p>
          </div>
        ))}
      </div>

      {/* Map Section */}
      <div className='my-[20px]'>
        <div >
            {/* <MapHeatmap points={points} /> */}
            <DataTable
              columns={[
                { key: 'when', label: 'When' },
                { key: 'dir', label: 'Direction' },
                { key: 'from', label: 'Channel' },
                { key: 'disposition', label: 'Disposition' },
                { key: 'summary', label: 'Summary' },
              ]}
              rows={calls}
              title="Recent activities"
            />
        </div>
      </div>


      <div className='flex gap-3 mt-[12px]'>
        <div className='w-[33.333%]'>
          <div className=" bg-white rounded-[6px] border border-[#d3d3d3] p-[20px]">
            <h2 className="text-[18px] font-semibold text-[#2c2e31] leading-[28px] mb-4">Heatmap</h2>
            <div className="h-[400px] overflow-hidden ">
              <HeatMap points={points} />
            </div>
          </div>
        </div>
        <div className="w-[33.333%] bg-white rounded-[6px] border border-[#d3d3d3] p-[20px]">
          <h2 className="text-[18px] font-semibold text-[#2c2e31] leading-[28px] mb-4">BarGraph</h2>
          <div className="h-[400px] rounded-lg overflow-hidden">
            <BarGraph />
          </div>
        </div>
        <div className="w-[33.333%] bg-white rounded-[6px] border border-[#d3d3d3] p-[20px]">
          <h2 className="text-[18px] font-semibold text-[#2c2e31] leading-[28px] mb-4">LineGraph</h2>
          <div className="h-[400px] rounded-lg overflow-hidden">
            <LineGraph />
          </div>
        </div>
      </div>
    </div>
  )
}
