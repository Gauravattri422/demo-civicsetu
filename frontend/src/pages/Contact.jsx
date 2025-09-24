import { motion } from "framer-motion";
import { Button } from "../components/common/ui/button";

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-10">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center"
      >
        Contact Us
      </motion.h1>

      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6 bg-white shadow rounded-2xl p-6"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            className="w-full border rounded-lg px-4 py-2 mt-1"
            placeholder="Your Name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            className="w-full border rounded-lg px-4 py-2 mt-1"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Message</label>
          <textarea
            rows="4"
            className="w-full border rounded-lg px-4 py-2 mt-1"
            placeholder="Write your message here..."
          />
        </div>

        <Button className="w-full">Send Message</Button>
      </motion.form>
    </div>
  );
}
