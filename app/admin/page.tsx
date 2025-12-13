"use client";

import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const ADMIN_PASSWORD = "admin123"; // change this

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("adminAuth", "true");
      window.location.href = "/admin/messages";
    } else {
      setError("Invalid admin password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-6">
      <div className="w-full max-w-md backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-gray-200 p-8">

        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-600 text-white p-4 rounded-full shadow-lg">
            <Lock size={28} />
          </div>
          <h1 className="text-3xl font-extrabold text-blue-700 mt-4">
            Admin Login
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            Authorized access only
          </p>
        </div>

        <div className="space-y-4">
          <label className="text-gray-700 font-medium">
            Admin Password
          </label>

          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full p-3 pr-10 rounded-xl border border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <p className="text-red-600 text-sm font-medium">{error}</p>
          )}

          <button
            onClick={handleLogin}
            className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl font-bold text-lg
            hover:bg-blue-700 transition shadow-lg active:scale-95"
          >
            Login
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-6">
          TBscan Admin Panel
        </p>
      </div>
    </div>
  );
}
