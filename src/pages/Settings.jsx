import { useState, useEffect } from "react";
import { Moon, Globe, Download, WifiOff, Bell, User, LogOut, FileDown, ArrowRight, Database } from "lucide-react";
import { useAuth } from "../lib/AuthContext";
import { useLanguage } from "../lib/LanguageContext";
import { useNavigate } from "react-router-dom";
import { seedDemoData } from "../lib/seedData";

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [offlineSync, setOfflineSync] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedStatus, setSeedStatus] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSeedData = async () => {
    setIsSeeding(true);
    setSeedStatus(null);
    try {
      await seedDemoData();
      setSeedStatus({ type: 'success', message: "Successfully seeded 15 demo patients to the database!" });
    } catch (e) {
      setSeedStatus({ type: 'error', message: "Failed to seed data. See console." });
      console.error(e);
    }
    setIsSeeding(false);
    setTimeout(() => setSeedStatus(null), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{t("settings")}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
              <User size={36} />
            </div>
            <h2 className="text-xl font-bold">{user?.name || "Dr. Aravind"}</h2>
            <p className="text-gray-500 mb-6">{user?.role || "PHC Doctor"}</p>
            
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-600 font-medium py-2 rounded-xl transition-colors border border-gray-200 hover:border-red-200 cursor-pointer"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>

          <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
            <div className="flex items-start gap-3">
              <WifiOff className="text-blue-600 shrink-0 mt-0.5" size={20} />
              <div>
                <h3 className="font-semibold text-blue-900">Offline Ready</h3>
                <p className="text-sm text-blue-700 mt-1">
                  RiskSetu is installed and can be used without internet. Data will sync automatically when back online.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-semibold text-gray-700">App Preferences</h3>
            </div>
            <div className="divide-y divide-gray-100">
              <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                    <Globe size={18} />
                  </div>
                  <div>
                    <p className="font-medium">{t("language")}</p>
                    <p className="text-sm text-gray-500">English, Tamil, Hindi</p>
                  </div>
                </div>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-gray-100 border-none rounded-lg text-sm font-medium focus:ring-0 cursor-pointer p-2"
                >
                  <option>English</option>
                  <option>தமிழ்</option>
                  <option>हिन्दी</option>
                </select>
              </div>

              <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                    <Moon size={18} />
                  </div>
                  <div>
                    <p className="font-medium">{t("darkMode")}</p>
                    <p className="text-sm text-gray-500">Toggle dark theme</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                    <Bell size={18} />
                  </div>
                  <div>
                    <p className="font-medium">{t("notifications")}</p>
                    <p className="text-sm text-gray-500">Follow-up reminders</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                    <WifiOff size={18} />
                  </div>
                  <div>
                    <p className="font-medium">Background Sync</p>
                    <p className="text-sm text-gray-500">Sync data automatically</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={offlineSync} onChange={() => setOfflineSync(!offlineSync)} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-semibold text-gray-700">Data Management</h3>
            </div>
            <div className="divide-y divide-gray-100">
              <button 
                onClick={() => navigate("/reports")}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                    <Download size={18} />
                  </div>
                  <div>
                    <p className="font-medium">Export All Patients</p>
                    <p className="text-sm text-gray-500">Download CSV format</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </button>
              
              <button 
                onClick={() => navigate("/reports")}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <FileDown size={18} />
                  </div>
                  <div>
                    <p className="font-medium">Download District Report</p>
                    <p className="text-sm text-gray-500">Detailed PDF report</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-purple-50/50">
              <h3 className="font-semibold text-purple-800">Developer Tools (Hackathon)</h3>
            </div>
            <div className="p-4 space-y-4">
              <button 
                onClick={handleSeedData}
                disabled={isSeeding}
                className="w-full p-4 flex items-center justify-between hover:bg-purple-50 rounded-xl transition-colors text-left border border-purple-100 cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                    <Database size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-purple-900">Seed Demo Data</p>
                    <p className="text-sm text-purple-600">Injects 15 mock patients into Firebase to test features</p>
                  </div>
                </div>
                {isSeeding ? (
                  <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <ArrowRight size={18} className="text-purple-400" />
                )}
              </button>
              
              {seedStatus && (
                <div className={`p-3 rounded-lg text-sm ${seedStatus.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'} animate-fade-in-up`}>
                  {seedStatus.message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
