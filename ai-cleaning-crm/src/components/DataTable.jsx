import React from 'react'
import { MoreVertical, Download, Plus, Filter as FilterIcon } from 'lucide-react'
import { useUI } from '../context/UIContext.jsx'

export default function DataTable({ title, rows, columns,onRowClick }) {
  const { selectedRows, setSelectedRows } = useUI()

  const toggle = (id, checked) => {
    if (checked) setSelectedRows([...selectedRows, id])
    else setSelectedRows(selectedRows.filter(x => x !== id))
  }

  return (
    <div className="">

      <div className=" flex justify-between pb-[15px] items-center">
        <h2 className="text-[20px] font-semibold  text-[#2c2e31]">{title}</h2>
        <div className="flex items-center space-x-2">
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <Plus className="h-4 w-4 mr-1" /> Add New
          </button>
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <FilterIcon className="h-4 w-4 mr-1" /> Columns
          </button>
        </div>
      </div>
      {selectedRows.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-3 pb-[15px] flex items-center justify-between mb-[15px]">
          <div className="text-sm text-blue-800">{selectedRows.length} row(s) selected</div>
          <div className="flex space-x-2">
            <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              <Download className="h-4 w-4 mr-1" /> Export CSV
            </button>
            <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Assign</button>
            <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Merge</button>
            <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Tag</button>
          </div>
        </div>
      )}
      {/* Table with fixed height + scrollable body */}
      <div className="pb-[20px]">
        <div className="rounded-[6px] border border-[#eaecf2]">  
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[#d6dce3] border-b border-[#f36c21]">  
              <tr>
                <th className="py-[14px] px-[15px] w-[50px]">
                  <input
                    type="checkbox"
                    className="w-[18px] h-[18px] border border-[#eaecf2] text-[#eaecf2] focus:bg-[#1a6ac9] mt-[6px]"
                    onChange={(e) => {
                      if (e.target.checked) setSelectedRows(rows.map(r => r.id ?? r.time ?? r.received ?? r.started))
                      else setSelectedRows([])
                    }}
                  />
                </th>
                {columns.map(col => (
                  <th key={col.key} className="py-[14px] px-[24px] text-left text-[15px] font-semibold text-[#2c2e31] leading-[29px]">
                    {col.label}
                  </th>
                ))}
                <th className=" w-[100px] px-6 py-3 text-left text-[15px] font-semibold text-[#2c2e31] leading-[29px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200 tablegroup">
              {rows.map((item, i) => {
                const rowId = item.id ?? item.time ?? item.received ?? item.started ?? `row-${i}`
                return (
                  <tr key={rowId} className="border-b border-gray-200 cursor-pointer even:bg-[#efefef]" onClick={()=>onRowClick?.(item)}>
                    <td className="py-[14px] px-[15px] w-[50px] whitespace-nowrap">
                      <input
                        type="checkbox"
                        className="w-[18px] h-[18px] border border-[#eaecf2] text-[#eaecf2] focus:bg-[#1a6ac9] mt-[6px]"
                        checked={selectedRows.includes(rowId)}
                        onChange={(e) => toggle(rowId, e.target.checked)}
                      />
                    </td>

                    {columns.map(col => {
                      const val = item[col.key]
                      if (col.key === 'status') {
                        return (
                          <td key={col.key} className="py-[14px] px-[24px] whitespace-nowrap">
                            <span className="text-[16px] font-semibold text-[#2c2e31] leading-[29px]">
                              {String(val)}
                            </span>
                          </td>
                        )
                      }
                      return (
                        <td key={col.key} className="py-[14px] px-[24px] text-left text-[15px] text-[#2c2e31] leading-[29px]">
                          {Array.isArray(val) ? val.join(', ') : String(val ?? '')}
                        </td>
                      )
                    })}

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                      <button className="text-gray-400 hover:text-[#1a6ac9]">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
