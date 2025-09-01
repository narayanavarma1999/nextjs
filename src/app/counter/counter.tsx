"use client"

import { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-md w-full">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Counter App</h1>
          <p className="text-gray-600 mb-6">A simple counter built with Next.js and Tailwind CSS</p>
          
          <div className="bg-indigo-50 rounded-lg p-6 mb-8">
            <div className="text-5xl font-bold text-indigo-700">{count}</div>
            <p className="text-sm text-indigo-500 mt-2">Current Count</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="px-5 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
              onClick={() => setCount(count => count - 1)}
            >
              Decrement
            </button>
            
            <button 
              className="px-5 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
              onClick={() => setCount(0)}
            >
              Reset
            </button>
            
            <button 
              className="px-5 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
              onClick={() => setCount(count => count + 1)}
            >
              Increment
            </button>
          </div>
          
          <div className="mt-8 text-xs text-gray-500">
            <p>Click the buttons to change the counter value</p>
          </div>
        </div>
      </div>
    </div>
  )
}