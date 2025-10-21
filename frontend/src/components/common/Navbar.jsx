import { motion } from "framer-motion";
import { Shield, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Report Issue", path: "/report-issue" },
    { name: "Dashboard", path: "/user-dashboard" },
    { name: "Admin Console", path: "/admin" },
    { name: "Explore", path: "/explore" },
    { name: "Civic Community", path: "/civic-community" },
    // { name: "Features", path: "/features" }, // moved to footer
    // { name: "Map", path: "/map" },
    { name: "About", path: "/about" },
  ];

  return (
    <motion.nav
      className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-40 shadow-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link to="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">
                CivicSetu
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-2 py-1 rounded-md transition-all ${location.pathname === item.path
                  ? "text-primary font-semibold shadow-sm bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:shadow-sm"
                  }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex items-center">
              <Link to="/signin">
                <Button variant="outline" size="sm">Sign In</Button>
              </Link>
            </div>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden flex items-center">
            <button
              aria-label="Open menu"
              className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu className="h-7 w-7 text-primary" />
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {menuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-xl shadow-lg py-4 px-6 flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`relative px-2 py-1 rounded-md transition-all ${location.pathname === item.path
                  ? "text-primary font-semibold shadow-sm bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:shadow-sm"
                  }`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/signin" onClick={() => setMenuOpen(false)} className="w-full">
              <Button variant="outline" size="sm" className="w-full">Sign In</Button>
            </Link>
          </div>
        )}
      </div>
    </motion.nav>
  );
}

export default Navbar;
