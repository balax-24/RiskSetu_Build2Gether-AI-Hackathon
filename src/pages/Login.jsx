import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";
import { ShieldCheck, Activity, User, Lock, Mail, Users } from "lucide-react";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState("Healthcare Worker");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role === "Patient") {
      login({ email, name: isRegister ? "New Patient" : "Ramesh Kumar", role: "Patient" });
      navigate("/patient-dashboard");
    } else {
      login({ email, name: isRegister ? "New User" : "Dr. Aravind", role: "PHC Doctor" });
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-blue-600 p-8 text-center text-white">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            {role === "Patient" ? <Users size={32} /> : <ShieldCheck size={32} />}
          </div>
          <h2 className="text-2xl font-bold mb-1">
            {isRegister ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-blue-100 text-sm">
            {isRegister
              ? `Join the network as a ${role}`
              : `Sign in to access your ${role} portal`}
          </p>
        </div>

        <div className="flex bg-gray-50 border-b border-gray-100 p-2">
          <button
            type="button"
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${role === 'Healthcare Worker' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setRole("Healthcare Worker")}
          >
            Health Worker
          </button>
          <button
            type="button"
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${role === 'Patient' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setRole("Patient")}
          >
            Patient
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User size={18} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                  placeholder={role === "Patient" ? "e.g. Ramesh Kumar" : "e.g. Dr. Aravind"}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="text-gray-400" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                placeholder="doctor@phc.gov.in"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="text-gray-400" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                placeholder="••••••••"
              />
            </div>
            {!isRegister && (
              <div className="text-right mt-1">
                <button type="button" className="text-xs text-blue-600 font-medium hover:underline">
                  Forgot password?
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-xl hover:bg-blue-700 transition-colors"
          >
            {isRegister ? "Register" : "Sign In"}
          </button>
        </form>

        <div className="px-8 pb-8 text-center text-sm text-gray-600 border-t border-gray-100 pt-5">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-600 font-medium hover:underline focus:outline-none"
          >
            {isRegister ? "Sign In" : "Register Now"}
          </button>
        </div>
      </div>
    </div>
  );
}
