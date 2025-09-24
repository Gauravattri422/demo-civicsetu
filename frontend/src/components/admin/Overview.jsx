import React from 'react'
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent } from "../../components/common/ui/card";

const Overview = () => {
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA66CC", "#FF4444"];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[{ label: "Total Issues", value: 247, change: "+12%" },
        { label: "Pending", value: 89, change: "-5%" },
        { label: "In Progress", value: 76, change: "+8%" },
        { label: "Resolved", value: 82, change: "+15%" }]
          .map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow p-6 text-center">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="text-2xl font-semibold text-[#2F7D7C]">{s.value}</p>
              <p className="text-xs text-gray-400">{s.change} vs last month</p>
            </motion.div>
          ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Issues Trend */}
        <Card><CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={[
              { month: "Jan", pending: 10, resolved: 20, total: 30 },
              { month: "Feb", pending: 15, resolved: 25, total: 40 },
              { month: "Mar", pending: 20, resolved: 29, total: 49 },
              { month: "Apr", pending: 24, resolved: 33, total: 57 },
              { month: "May", pending: 30, resolved: 42, total: 72 },
              { month: "Jun", pending: 40, resolved: 50, total: 90 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" /><YAxis /><Tooltip /><Legend />
              <Line type="monotone" dataKey="pending" stroke="#FFBB28" />
              <Line type="monotone" dataKey="resolved" stroke="#00C49F" />
              <Line type="monotone" dataKey="total" stroke="#0088FE" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent></Card>

        {/* Issues by Category */}
        <Card><CardContent className="h-72">
          <ResponsiveContainer><PieChart>
            <Pie data={[
              { name: "Roads", value: 19 },
              { name: "Lighting", value: 23 },
              { name: "Environment", value: 16 },
              { name: "Utilities", value: 14 },
              { name: "Sanitation", value: 12 }
            ]} dataKey="value" outerRadius={100} label>
              {COLORS.map((color, index) => (
                <Cell key={index} fill={color} />
              ))}
            </Pie>
          </PieChart></ResponsiveContainer>
        </CardContent></Card>

        {/* Resolution Time Analysis */}
        <Card><CardContent className="h-72">
          <ResponsiveContainer><BarChart data={[
            { category: "Lighting", avgDays: 3, target: 3 },
            { category: "Roads", avgDays: 7, target: 6 },
            { category: "Environment", avgDays: 5, target: 5 },
            { category: "Utilities", avgDays: 2, target: 2 },
            { category: "Sanitation", avgDays: 4, target: 3 },
          ]}>
            <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="category" /><YAxis /><Tooltip /><Legend />
            <Bar dataKey="avgDays" fill="#00C49F" />
            <Bar dataKey="target" fill="#0088FE" />
          </BarChart></ResponsiveContainer>
        </CardContent></Card>

        {/* Corporation Efficiency Trends */}
        <Card><CardContent className="h-72">
          <ResponsiveContainer><LineChart data={[
            { month: "Jan", electricityBoard: 78, forestDept: 30, nagarPalika: 86, roadDept: 92 },
            { month: "Feb", electricityBoard: 80, forestDept: 40, nagarPalika: 88, roadDept: 84 },
            { month: "Mar", electricityBoard: 79, forestDept: 60, nagarPalika: 87, roadDept: 73 },
            { month: "Apr", electricityBoard: 73, forestDept: 80, nagarPalika: 87, roadDept: 53 },
            { month: "May", electricityBoard: 74, forestDept: 85, nagarPalika: 87, roadDept: 43 },
            { month: "Jun", electricityBoard: 72, forestDept: 92, nagarPalika: 87, roadDept: 33 },
          ]}>
            <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Legend />
            <Line type="monotone" dataKey="electricityBoard" stroke="#FF8042" />
            <Line type="monotone" dataKey="forestDept" stroke="#00C49F" />
            <Line type="monotone" dataKey="nagarPalika" stroke="#AA66CC" />
            <Line type="monotone" dataKey="roadDept" stroke="#0088FE" />
          </LineChart></ResponsiveContainer>
        </CardContent></Card>
      </div>
    </div>
  )
}

export default Overview
