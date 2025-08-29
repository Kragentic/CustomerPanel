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
      <div className="grid grid-cols-4 gap-3">
        {dashboardStats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-[0px_0px_3px_rgb(51,51,51,10%)] border-[#f2f3f7] p-6 hover:shadow-[0px_3px_5px_rgb(51,51,51,8%)] transition-shadow duration-200 cursor-pointer"
            onClick={() => handleClick(stat.label)}
          >
            <p className="text-sm font-medium text-gray-600">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
            <p className={`text-sm mt-1 ${stat.delta.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {stat.delta} vs last week
            </p>
          </div>
        ))}
      </div>

      {/* Map Section */}
      <div className='grid grid-cols-2 gap-3 mt-[12px]'>
        <div className="bg-white rounded-xl shadow-[0px_0px_3px_rgb(51,51,51,14%)] border-[#f2f3f7] p-4 h-[450px]">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Heatmap</h2>
          <div className="h-[380px] rounded-lg overflow-hidden ">
            <HeatMap points={points} />
        
          </div>
        </div>


         <div className="bg-white rounded-xl shadow-[0px_0px_3px_rgb(51,51,51,14%)] border-[#f2f3f7] p-4 h-[450px]">
        <div className="h-[400px] rounded-lg overflow-hidden ">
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
      </div>

    
      {/* <div ref={graphRef} className="bg-white rounded-xl mt-[30px] grid grid-cols-2 gap-6 ">
      
       
      </div> */}



        <div className='flex gap-3 mt-[12px]'>
  {/* Line Graph - 70% Width */}
  <div className="w-[30%] bg-white rounded-xl shadow-[0px_0px_3px_rgb(51,51,51,14%)] border-[#f2f3f7] p-4">
    <div className="h-[400px] rounded-lg overflow-hidden">
      <BarGraph />
    </div>
  </div>
  <div className="w-[70%] bg-white rounded-xl shadow-[0px_0px_3px_rgb(51,51,51,14%)] border-[#f2f3f7] p-4">
    <div className="h-[400px] rounded-lg overflow-hidden">
      <LineGraph />
    </div>
  </div>

  {/* Bar Graph - 30% Width */}
</div>


    </div>
  )
}
