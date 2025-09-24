import React from 'react'
import mockData from '../../mockData';
import { Button } from "../common/ui/button";
import { motion } from "framer-motion";

const Issues = () => {
  const PRIORITY_COLORS = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-orange-100 text-orange-700",
    Critical: "bg-red-100 text-red-700",
  };

  const STATUS_COLORS = {
    Pending: "bg-gray-100 text-gray-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
  };

  return (
    <div className="space-y-6">
      {/* Search + Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Search issues..."
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <select className="border rounded-lg px-3 py-2">
          <option>All Status</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
        <select className="border rounded-lg px-3 py-2">
          <option>All Priority</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>

      {/* Issues List */}
      <div className="grid md:grid-cols-3 gap-4 overflow-y-auto thin-scrollbar h-[75vh] px-3">
        {mockData.map((issue) => (
          <motion.div
            key={issue.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl shadow p-4 flex flex-col gap-2"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{issue.title}</h3>
              <span
                className={`px-2 py-1 rounded-full text-xs ${PRIORITY_COLORS[issue.priority] || "bg-gray-100"}`}
              >
                {issue.priority}
              </span>
            </div>
            <p className="text-sm text-gray-500">{issue.category}</p>
            <div className="flex justify-between items-center text-sm">
              <span
                className={`px-2 py-1 rounded-full ${STATUS_COLORS[issue.status] || "bg-gray-100"}`}
              >
                {issue.status}
              </span>
              <Button size="sm">View</Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Issues
