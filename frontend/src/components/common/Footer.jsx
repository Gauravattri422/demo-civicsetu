// src/components/Footer.jsx
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gray-100 border-t border-gray-200 pb-6"
    >
      {/* Footer */}
      <div className=" border-t border-border bg-muted/30 pt-9 pb-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">CivicSetu</span>
            </div>

            <nav className="flex items-center space-x-6 text-sm text-muted-foreground" aria-label="Footer">
              <Link to="/features" className="hover:text-foreground transition-colors">Features</Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
              <span className="text-muted-foreground/70 cursor-not-allowed" title="Coming soon">Privacy Policy</span>
              <span className="text-muted-foreground/70 cursor-not-allowed" title="Coming soon">Terms of Service</span>
              <span className="text-muted-foreground/70 cursor-not-allowed" title="Coming soon">Support</span>
            </nav>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 flex justify-center items-center text-sm text-gray-600 flex-wrap-reverse md:flex-nowrap md:justify-between">
        <p>&copy; {new Date().getFullYear()} CivicSetu. All rights reserved.</p>
        <p className="italic mb-3 md:mb-0">Connecting citizens with action ✨</p>
      </div>
    </motion.footer>
  );
}
