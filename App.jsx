import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import ReferralList from "./pages/ReferralPie";
import Earnings from "./pages/EarningsGraph";
import Media from "./pages/Media";
import Profile from "./pages/Profile"; // ✅ ADD

function App() {
  return (
  
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/referrals" element={<ReferralList />} />
        <Route path="/earnings" element={<Earnings />} />
        <Route path="/media" element={<Media />} />
        <Route path="/profile" element={<Profile />} /> {/* ✅ ADD */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;

