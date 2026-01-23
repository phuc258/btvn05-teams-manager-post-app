import React from "react"
import { X } from "lucide-react"

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  return (
    <>
      <div
        className={`
          fixed inset-0 bg-black/40 z-40
          transition-opacity duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={onClose}
      />

      <div
        className={`
          fixed top-0 left-0 z-50
          h-screen w-95
          bg-white
          shadow-xl
          transform transition-transform duration-300 ease-out
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
         <div className="flex items-center justify-end px-4 py-4 mt-2">
          <button
            title="Close"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X size={22} />
          </button>  
        </div>
        
        <div className="flex items-center justify-between px-4 py-4">
          <h2 className="text-3xl font-semibold">Search</h2>
          
        </div>

        <div className="p-4">
          <input
            type="text"
            placeholder="Search"
            autoFocus
            className="w-full px-4 py-2 bg-gray-100 rounded-lg focus:outline-none"
          />
        </div>
        <div className="px-4 text-[black] font-semibold">
          Recent
        </div>
        <div className="px-4 text-sm text-gray-500">
          No recent searches.
        </div>
      </div>
    </>
  )
}

export default SearchModal
