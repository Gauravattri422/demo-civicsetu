// src/citizen/ReportList.jsx
import { useContext } from "react";
import { motion } from "framer-motion";
import mockData from "../../mockData";

export default function ReportList() {
  const reports = mockData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-xl font-semibold text-gray-800 mb-2">Submitted Issues</h1>
      <div className="space-y-4 overflow-y-auto thin-scrollbar h-[80vh] break-words border-red-200 rounded-md border-2 px-4 py-4">
        {reports.length === 0 && (
          <p className="text-gray-500">No issues reported yet.</p>
        )}
        {reports.map((report) => (
          <motion.div
            key={report.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-xl shadow p-4 border break-words"
          >
            <h3 className="font-medium text-blue-600 break-words">{report.title}</h3>
            <p className="text-sm text-gray-600 break-words">{report.description}</p>
            <div className="mt-2 flex gap-2 items-center">
              <span className="px-2 py-0.5 text-xs rounded-full bg-gray-200 text-gray-700">
                {report.category}
              </span>
              <span
                className={`px-2 py-0.5 text-xs rounded-full ${report.status === "Pending"
                  ? "bg-yellow-200 text-yellow-800"
                  : "bg-green-200 text-green-800"
                  }`}
              >
                {report.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

    </motion.div>
  );
}
