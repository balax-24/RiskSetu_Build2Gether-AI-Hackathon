import { NavLink } from "react-router-dom";
import { Activity, LayoutDashboard, Users, BarChart3, Map, Rocket, Settings, LogIn, Grid, Bell, User, Home } from "lucide-react";
import { useAuth } from "../lib/AuthContext";
import { useLanguage } from "../lib/LanguageContext";
import AppLogo from "./AppLogo";

export default function NavBar() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const isPatient = user?.role === "Patient";

  const links = isPatient
    ? [
        { to: "/", label: t("home"), icon: Home, end: true },
        { to: "/patient-dashboard", label: t("dashboard"), icon: User },
        { to: "/apps", label: t("services"), icon: Grid },
      ]
    : [
        { to: "/", label: t("home"), icon: Home, end: true },
        { to: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
        { to: "/patients", label: t("patients"), icon: Users },
        { to: "/analytics", label: t("analytics"), icon: BarChart3 },
        { to: "/map", label: t("map"), icon: Map },
        { to: "/apps", label: t("services"), icon: Grid },
      ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center shrink-0">
          <AppLogo className="w-8 h-8" textClassName="text-lg font-bold" />
        </NavLink>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
          {user && (
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`
              }
            >
              <Settings className="w-4 h-4" />
              {t("settings")}
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <NavLink
              to="/notifications"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-2 relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </NavLink>
          ) : (
            <NavLink
              to="/login"
              className="hidden md:flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-sm font-semibold px-4 py-2"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </NavLink>
          )}
          <NavLink
            to="/screening"
            className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            {t("screening")}
          </NavLink>
        </div>
      </div>
    </header>

      {/* Mobile nav row (Bottom Bar) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex justify-around items-center h-16 pb-safe px-2 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 w-full h-full text-[10px] font-medium transition-colors ${
                isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
        {user && (
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 w-full h-full text-[10px] font-medium transition-colors ${
                isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`
            }
          >
            <Settings className="w-5 h-5" />
            <span className="truncate">{t("settings")}</span>
          </NavLink>
        )}
      </nav>
    </>
  );
}
