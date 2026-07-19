"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Bell, User } from "lucide-react";

export default function Topbar({ title }: { title: string }) {
  const [role, setRole] = useState("");

  useEffect(() => {
    const userRole = Cookies.get("userRole");
    if (userRole) setRole(userRole);
  }, []);

  return (
    <header className="h-16 bg-[#111111] border-b border-zinc-800 flex items-center justify-between px-6">

      {/* Page title */}
      <h2 className="text-white font-semibold text-lg">{title}</h2>

      {/* Right side */}
      <div className="flex items-center gap-4">

        {/* Role badge */}
        {role && (
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
            role === "ADMIN"
              ? "bg-violet-600/20 text-violet-400"
              : "bg-zinc-700 text-zinc-400"
          }`}>
            {role}
          </span>
        )}

        {/* Notification bell */}
        <button className="text-zinc-400 hover:text-white transition-colors">
          <Bell size={20} />
        </button>

        {/* User avatar */}
        <button className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center">
          <User size={16} className="text-white" />
        </button>

      </div>
    </header>
  );
}