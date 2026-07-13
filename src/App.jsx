import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Landing from "./pages/Landing.jsx";
import Screening from "./pages/Screening.jsx";
import Result from "./pages/Result.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PatientList from "./pages/PatientList.jsx";
import Analytics from "./pages/Analytics.jsx";
import VillageMap from "./pages/VillageMap.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Admin from "./pages/Admin.jsx";
import Login from "./pages/Login.jsx";
import Settings from "./pages/Settings.jsx";
import Apps from "./pages/Apps.jsx";
import AIAssistant from "./pages/AIAssistant.jsx";
import Emergency from "./pages/Emergency.jsx";
import FollowUp from "./pages/FollowUp.jsx";
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import DistrictDashboard from "./pages/DistrictDashboard.jsx";
import Reports from "./pages/Reports.jsx";
import HealthRecord from "./pages/HealthRecord.jsx";
import HealthEducation from "./pages/HealthEducation.jsx";
import Camera from "./pages/Camera.jsx";
import Notifications from "./pages/Notifications.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import { AuthProvider, useAuth } from "./lib/AuthContext.jsx";
import { getOfflineStatus } from "./lib/patientsApi.js";
import { LanguageProvider } from "./lib/LanguageContext.jsx";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  const [isOffline, setIsOffline] = useState(getOfflineStatus());

  useEffect(() => {
    // Check initial state from the API module if possible, or just wait for the event
    const handleOfflineEvent = () => setIsOffline(true);
    window.addEventListener("offline-mode-changed", handleOfflineEvent);
    return () => window.removeEventListener("offline-mode-changed", handleOfflineEvent);
  }, []);

  return (
    <AuthProvider>
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-gray-50/30 dark:bg-slate-950">
        <NavBar />
        <main className="flex-1 pb-16">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            
            <Route path="/screening" element={<ProtectedRoute><Screening /></ProtectedRoute>} />
            <Route path="/result/:id" element={<ProtectedRoute><Result /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/patient-dashboard" element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>} />
            <Route path="/patients" element={<ProtectedRoute><PatientList /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/map" element={<ProtectedRoute><VillageMap /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            
            {/* New Modules */}
            <Route path="/apps" element={<ProtectedRoute><Apps /></ProtectedRoute>} />
            <Route path="/ai-assistant" element={<ProtectedRoute><AIAssistant /></ProtectedRoute>} />
            <Route path="/emergency" element={<ProtectedRoute><Emergency /></ProtectedRoute>} />
            <Route path="/followup" element={<ProtectedRoute><FollowUp /></ProtectedRoute>} />
            <Route path="/doctor" element={<ProtectedRoute><DoctorDashboard /></ProtectedRoute>} />
            <Route path="/district" element={<ProtectedRoute><DistrictDashboard /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
            <Route path="/record" element={<ProtectedRoute><HealthRecord /></ProtectedRoute>} />
            <Route path="/education" element={<ProtectedRoute><HealthEducation /></ProtectedRoute>} />
            <Route path="/camera" element={<ProtectedRoute><Camera /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
            
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        
        {isOffline && (
          <div className="fixed bottom-16 md:bottom-0 left-0 right-0 bg-red-600 text-white text-sm font-medium py-2 px-4 text-center z-40 flex items-center justify-center gap-2 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Operating in Offline Mode (Database Disconnected). Changes are saved locally.
          </div>
        )}
      </div>
      </LanguageProvider>
    </AuthProvider>
  );
}
