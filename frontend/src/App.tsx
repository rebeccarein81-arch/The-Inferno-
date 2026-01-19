import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Dashboard from "./pages/Dashboard";
import WarIntel from "./pages/WarIntel";
import Notes from "./pages/Notes";
import Payouts from "./pages/Payouts";

export default function App() {
  return (
    <Router>
      <div className="flex h-screen bg-neutral-950 text-neutral-100">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <TopBar />
          <main className="p-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/war" element={<WarIntel />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/payouts" element={<Payouts />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}