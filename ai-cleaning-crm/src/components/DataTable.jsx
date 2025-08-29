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
      
      {selectedRows.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-3 m-4 flex items-center justify-between">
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

      <div className="px-6 pb-[7px] border-b border-gray-200 flex justify-between">
        <h2 className="text-lg font-medium text-gray-900">{title}</h2>
        <div className="flex items-center space-x-2">
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <Plus className="h-4 w-4 mr-1" /> Add New
          </button>
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <FilterIcon className="h-4 w-4 mr-1" /> Columns
          </button>
        </div>
      </div>

      {/* Table with fixed height + scrollable body */}
      <div className="">
        <div className="h-[calc(400px-46px)] overflow-auto">  
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0 z-10">  
              <tr>
                <th className="px-6 py-3">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={(e) => {
                      if (e.target.checked) setSelectedRows(rows.map(r => r.id ?? r.time ?? r.received ?? r.started))
                      else setSelectedRows([])
                    }}
                  />
                </th>
                {columns.map(col => (
                  <th key={col.key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {col.label}
                  </th>
                ))}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rows.map((item, i) => {
                const rowId = item.id ?? item.time ?? item.received ?? item.started ?? `row-${i}`
                return (
                  <tr key={rowId} className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer" onClick={()=>onRowClick?.(item)}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        checked={selectedRows.includes(rowId)}
                        onChange={(e) => toggle(rowId, e.target.checked)}
                      />
                    </td>

                    {columns.map(col => {
                      const val = item[col.key]
                      if (col.key === 'status') {
                        return (
                          <td key={col.key} className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {String(val)}
                            </span>
                          </td>
                        )
                      }
                      return (
                        <td key={col.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {Array.isArray(val) ? val.join(', ') : String(val ?? '')}
                        </td>
                      )
                    })}

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-gray-400 hover:text-gray-600">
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
