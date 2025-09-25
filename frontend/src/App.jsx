import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import ReportIssue from "./pages/ReportIssue";
import AdminApp from "./pages/AdminApp";
import Features from "./pages/Features";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CivicCommunity from "./pages/CivicCommunity";
// import MapPage from "./pages/_______MapPage";
import Explore from "./pages/Explore";
import UserSignup from './pages/auth/UserSignup';
import UserSignin from './pages/auth/UserSignin';
import AdminSignup from './pages/auth/AdminSignup';
import AdminSignin from './pages/auth/AdminSignin';
import UserDashboard from './pages/UserDashboard';

export default function App() {
  const location = useLocation();
  const authPaths = [
    "/signin",
    "/signup",
    "/admin-signin",
    "/admin-signup",
  ];
  const isAuthRoute = authPaths.some((p) => location.pathname.startsWith(p));

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthRoute && <Navbar />}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/report-issue" element={<ReportIssue />} />
            <Route path="/admin" element={<AdminApp />} />
            <Route path="/features" element={<Features />} />
            <Route path="/civic-community" element={<CivicCommunity />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* <Route path="/map" element={<MapPage />} /> */}
            <Route path="/explore" element={<Explore />} />
            <Route path="/signup" element={<UserSignup />} />
            <Route path="/signin" element={<UserSignin />} />
            <Route path="/admin-signup" element={<AdminSignup />} />
            <Route path="/admin-signin" element={<AdminSignin />} />
            <Route path='/user-dashboard' element={<UserDashboard />} />
          </Routes>
        </AnimatePresence>
      </main>
      {!isAuthRoute && <Footer />}
    </div>
  );
}
