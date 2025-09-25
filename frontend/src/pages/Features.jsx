import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent } from "../components/common/ui/card";
import FeatureCard from "../components/features/FeatureCard";
import { CheckCircle, MapPin, Smartphone, Trophy, TrendingUp, ShieldCheck } from "lucide-react";

// Tailored to CivilSetu app
const featuresList = [
  {
    title: "Report Local Issues with Location",
    description:
      "Pin exact spots on a map, auto-fill address via GPS, and submit detailed reports with category and priority.",
    Icon: MapPin,
  },
  {
    title: "Phone-first Sign Up",
    description:
      "+91 phone normalization and a simple sign-in. OTP flow is prototyped for quick onboarding during demos.",
    Icon: Smartphone,
  },
  {
    title: "Explore & Trending Feed",
    description:
      "Browse community reports by category with likes, shares, and comments; see what's trending in your city.",
    Icon: TrendingUp,
  },
  {
    title: "Civic Hero Gamification",
    description:
      "Earn points and badges for participation; climb the leaderboard and become a Setu Sena Samrat.",
    Icon: Trophy,
  },
  {
    title: "Admin & Corporation Tools",
    description:
      "Admin-only signup/signin and dashboards to triage reports and coordinate resolution with corporations.",
    Icon: ShieldCheck,
  },
  {
    title: "Secure & Reliable",
    description:
      "Modern stack with client-side routing and sensible defaults to keep your session smooth and responsive.",
    Icon: CheckCircle,
  },
];

export default function Features() {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-10 bg-gradient-to-b from-emerald-50/60 to-transparent rounded-2xl">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center text-emerald-700"
      >
        What You Can Do with CivilSetu
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featuresList.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <FeatureCard icon={feature.Icon} title={feature.title} description={feature.description} />
          </motion.div>
        ))}
      </div>

      {/* CTA section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-2"
      >
        <Card className="rounded-xl border border-emerald-100 bg-emerald-50/70 shadow-sm">
          <CardContent className="p-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-emerald-800">Ready to contribute?</h2>
              <p className="text-emerald-900/80">Create an account, explore issues around you, or view them on the map.</p>
            </div>
            <div className="flex gap-3">
              <Link to="/signup" className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">Sign up</Link>
              <Link to="/explore" className="px-4 py-2 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200">Explore</Link>
              <Link to="/map" className="px-4 py-2 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200">Open Map</Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
