import ReportForm from "../components/user/ReportForm";
import ReportList from "../components/user/ReportList";
// import ReportMap from "./components/user/ReportMap";
import { motion } from "framer-motion";

export default function ReportIssue() {
  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Left column: form*/}
      <div className="space-y-6">
        <ReportForm />
      </div>

      {/* Right column: list */}
      <div className=" border-yellow-50">
        <ReportList />
      </div>
    </motion.div>
  );
}
