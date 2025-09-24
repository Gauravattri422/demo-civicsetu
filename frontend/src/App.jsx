import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import CitizenApp from "./pages/CitizenApp";
import AdminApp from "./pages/AdminApp";
import Features from "./pages/Features";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CivicChampions from "./pages/civichero";
import MapPage from "./pages/MapPage";
import Explore from "./pages/Explore"; // <-- Import Explore page

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/citizen" element={<CitizenApp />} />
            <Route path="/admin" element={<AdminApp />} />
            <Route path="/features" element={<Features />} />
            <Route path="/civichero" element={<CivicChampions />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/explore" element={<Explore />} /> {/* <-- Explore route */}
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
