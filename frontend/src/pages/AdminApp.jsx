import { useState } from "react";
import Corporations from "../components/admin/Corporations";
import Issues from "../components/admin/Issues";
import Sidebar from "../components/admin/Sidebar";
import Overview from "../components/admin/Overview";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");


  return (
    <div className="flex bg-gray-50">
      {/* Sidebar */}
      <Sidebar setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto md:mx-22">
        {activeTab === "overview" && <Overview />}
        {activeTab === "issues" && <Issues />}
        {activeTab === "corporations" && <Corporations />}
      </main>
    </div>
  );
}

export default AdminDashboard;