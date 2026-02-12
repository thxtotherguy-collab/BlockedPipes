import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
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
import KitchenPlumbingPage from "./pages/services/KitchenPlumbingPage";
import CommercialPlumbingPage from "./pages/services/CommercialPlumbingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ReviewsPage from "./pages/ReviewsPage";
// Blog Pages
import BlogPage from "./pages/BlogPage";
import UnblockDrainJohannesburg from "./pages/blog/UnblockDrainJohannesburg";
import BurstPipeSigns from "./pages/blog/BurstPipeSigns";
import CausesOfBlockedDrains from "./pages/blog/CausesOfBlockedDrains";
import DrainJettingVsSnaking from "./pages/blog/DrainJettingVsSnaking";
import PlumberCostJohannesburg from "./pages/blog/PlumberCostJohannesburg";

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* All 11 Service Pages */}
            <Route path="/services/blocked-drains" element={<BlockedDrainsPage />} />
            <Route path="/services/drain-jetting" element={<DrainJettingPage />} />
            <Route path="/services/emergency-plumbing" element={<EmergencyPlumbingPage />} />
            <Route path="/services/leak-repairs" element={<LeakRepairsPage />} />
            <Route path="/services/burst-pipes" element={<BurstPipesPage />} />
            <Route path="/services/geyser-repairs" element={<GeyserRepairsPage />} />
            <Route path="/services/toilet-repairs" element={<ToiletRepairsPage />} />
            <Route path="/services/tap-repairs" element={<TapRepairsPage />} />
            <Route path="/services/bathroom-plumbing" element={<BathroomPlumbingPage />} />
            <Route path="/services/kitchen-plumbing" element={<KitchenPlumbingPage />} />
            <Route path="/services/commercial-plumbing" element={<CommercialPlumbingPage />} />
            {/* Support Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            {/* Blog Pages */}
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/unblock-drain-johannesburg" element={<UnblockDrainJohannesburg />} />
            <Route path="/blog/burst-pipe-signs" element={<BurstPipeSigns />} />
            <Route path="/blog/causes-of-blocked-drains-johannesburg" element={<CausesOfBlockedDrains />} />
            <Route path="/blog/drain-jetting-vs-snaking" element={<DrainJettingVsSnaking />} />
            <Route path="/blog/plumber-cost-johannesburg" element={<PlumberCostJohannesburg />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" />
      </div>
    </HelmetProvider>
  );
}

export default App;
