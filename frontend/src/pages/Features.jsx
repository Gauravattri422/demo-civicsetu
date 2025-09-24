import { motion } from "framer-motion";
import { Card, CardContent } from "../components/common/ui/card";
import { CheckCircle } from "lucide-react";

const featuresList = [
  {
    title: "Real-Time Dashboard",
    description: "Monitor live updates, track issues, and stay informed with instant data sync.",
  },
  {
    title: "Advanced Filtering",
    description: "Quickly find issues by status, priority, or category with smart filters.",
  },
  {
    title: "Collaboration Tools",
    description: "Assign tasks, leave comments, and manage your team seamlessly.",
  },
  {
    title: "Secure & Reliable",
    description: "Your data is encrypted and always available when you need it.",
  },
];

export default function Features() {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center"
      >
        Powerful Features
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuresList.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="rounded-2xl shadow hover:shadow-lg transition">
              <CardContent className="p-6 space-y-3 pt-3">
                <CheckCircle className="text-green-500 w-6 h-6" />
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
