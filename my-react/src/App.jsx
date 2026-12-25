import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Explore from "./pages/Explore";
import BookingCalendar from "./BookingCalendar";
import ListProperty from "./pages/ListProperty";
import InteractiveTenantDashboard from "./InteractiveTenantDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import About from "./pages/About";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/booking" element={<BookingCalendar />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/register"
          element={<Login accountType="client" mode="signup" />}
        />
        <Route path="/client/login" element={<Login />} />
        <Route
          path="/client/signup"
          element={<Login accountType="client" mode="signup" />}
        />
        <Route
          path="/client/dashboard"
          element={<InteractiveTenantDashboard />}
        />
        <Route
          path="/owner/login"
          element={<Login accountType="owner" />}
        />
        <Route
          path="/owner/signup"
          element={<Login accountType="owner" mode="signup" />}
        />
        <Route path="/owner/dashboard" element={<OwnerDashboard />} />

        <Route path="/list-property" element={<ListProperty />} />
        <Route
          path="/tenant-dashboard"
          element={<Navigate to="/client/dashboard" replace />}
        />
        <Route
          path="/landlord-dashboard"
          element={<Navigate to="/owner/dashboard" replace />}
        />
        <Route
          path="/property/:id"
          element={<Navigate to="/explore" replace />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Navigate to="/about" replace />} />

        <Route
          path="/popular-locations"
          element={<Navigate to="/explore" replace />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
