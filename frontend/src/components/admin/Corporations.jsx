import React from 'react'
import { Button } from "../common/ui/button";
import { Building2 } from "lucide-react";
import { motion } from "framer-motion";

const Corporations = () => {
  const corporations = [
    { id: 1, name: "Nagar Palika Corporation", category: "Municipal Services", status: "Active", tasks: 15, efficiency: 85 },
    { id: 2, name: "District Road Department", category: "Road Infrastructure", status: "Active", tasks: 8, efficiency: 92 },
    { id: 3, name: "State Electricity Board", category: "Power & Utilities", status: "Active", tasks: 12, efficiency: 78 },
    { id: 4, name: "Forest Department", category: "Environmental Issues", status: "Active", tasks: 6, efficiency: 88 },
    { id: 5, name: "Water Supply Corporation", category: "Water & Sanitation", status: "Inactive", tasks: 0, efficiency: 0 },
    { id: 6, name: "Public Works Department", category: "General Infrastructure", status: "Active", tasks: 10, efficiency: 81 },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Corporation Management</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {corporations.map((corp) => (
          <motion.div key={corp.id} whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl shadow p-6 flex flex-col gap-3">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="bg-green-50 p-2 rounded-lg">
                <Building2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">{corp.name}</h3>
                <p className="text-sm text-gray-500">{corp.category}</p>
              </div>
            </div>
            {/* Status */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Status</span>
              <span className={`px-2 py-1 rounded-full text-xs ${corp.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-gray-200 text-gray-700"}`}>
                {corp.status}
              </span>
            </div>
            <p className="text-sm">Active Tasks: {corp.tasks}</p>
            <div className="text-sm flex flex-col">
              <span>Efficiency: {corp.efficiency}%</span>
              <div className="h-2 bg-gray-200 rounded-full mt-1">
                <div className="h-2 bg-green-600 rounded-full" style={{ width: `${corp.efficiency}%` }} />
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <Button variant="outline" className="flex-1">View Details</Button>
              <Button className="flex-1">Assign Task</Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Corporations