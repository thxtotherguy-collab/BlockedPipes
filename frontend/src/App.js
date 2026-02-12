import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { Toaster } from "./components/ui/sonner";
import HomePage from "./pages/HomePage";
import BlockedDrainsPage from "./pages/services/BlockedDrainsPage";
import DrainJettingPage from "./pages/services/DrainJettingPage";
import EmergencyPlumbingPage from "./pages/services/EmergencyPlumbingPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/blocked-drains" element={<BlockedDrainsPage />} />
          <Route path="/services/drain-jetting" element={<DrainJettingPage />} />
          <Route path="/services/emergency-plumbing" element={<EmergencyPlumbingPage />} />
          {/* Remaining service pages to be added */}
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
