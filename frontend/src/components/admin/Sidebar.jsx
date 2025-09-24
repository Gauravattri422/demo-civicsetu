import { useState } from 'react'
import { Menu } from "lucide-react";
import { motion } from "framer-motion";

const Sidebar = ({ setActiveTab }) => {
  const [activeTab, bsetActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const components = ["overview", "issues", "corporations"];
  return (
    <>
      {/* Mobile Hamburger */}
      <div className="md:hidden fixed bottom-4 left-4 z-50">
        <button
          aria-label="Open sidebar"
          className="p-2 rounded bg-[#2F7D7C] text-white shadow-lg focus:outline-none focus:ring-2 focus:ring-primary"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu className="h-7 w-7" />
        </button>
      </div>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: sidebarOpen || window.innerWidth >= 768 ? 0 : -300, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed md:static top-0 left-0 h-auto w-64 bg-[#2F7D7C] text-white shadow-lg flex flex-col z-40`}
        style={{ minHeight: "100vh" }}
      >
        <div className="p-6 font-bold text-xl">CivicSetu Admin</div>
        <nav className="flex flex-col gap-2 px-4">
          {components.map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); bsetActiveTab(tab); setSidebarOpen(false); }}
              className={`text-left px-4 py-2 rounded-lg transition ${activeTab === tab
                ? "bg-white text-[#2F7D7C] font-semibold"
                : "hover:bg-[#3E8E8D]"
                }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </motion.aside>

    </>
  )
}

export default Sidebar
