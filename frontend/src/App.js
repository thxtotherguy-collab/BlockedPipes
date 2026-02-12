import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { Toaster } from "./components/ui/sonner";
import HomePage from "./pages/HomePage";
import BlockedDrainsPage from "./pages/services/BlockedDrainsPage";
import DrainJettingPage from "./pages/services/DrainJettingPage";
import EmergencyPlumbingPage from "./pages/services/EmergencyPlumbingPage";
import LeakRepairsPage from "./pages/services/LeakRepairsPage";
import BurstPipesPage from "./pages/services/BurstPipesPage";
import GeyserRepairsPage from "./pages/services/GeyserRepairsPage";
import ToiletRepairsPage from "./pages/services/ToiletRepairsPage";
import TapRepairsPage from "./pages/services/TapRepairsPage";
import BathroomPlumbingPage from "./pages/services/BathroomPlumbingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ReviewsPage from "./pages/ReviewsPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/blocked-drains" element={<BlockedDrainsPage />} />
          <Route path="/services/drain-jetting" element={<DrainJettingPage />} />
          <Route path="/services/emergency-plumbing" element={<EmergencyPlumbingPage />} />
          <Route path="/services/leak-repairs" element={<LeakRepairsPage />} />
          <Route path="/services/burst-pipes" element={<BurstPipesPage />} />
          <Route path="/services/geyser-repairs" element={<GeyserRepairsPage />} />
          <Route path="/services/toilet-repairs" element={<ToiletRepairsPage />} />
          <Route path="/services/tap-repairs" element={<TapRepairsPage />} />
          <Route path="/services/bathroom-plumbing" element={<BathroomPlumbingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          {/* Kitchen + Commercial pages + Blog coming next */}
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
