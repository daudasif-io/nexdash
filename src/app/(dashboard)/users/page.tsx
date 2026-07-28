"use client";

import { useEffect, useState } from "react";
import Topbar from "@/components/dashboard/Topbar";
import Cookies from "js-cookie";
import { ShieldCheck, User } from "lucide-react";

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "MEMBER";
  createdAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);

  const userRole = Cookies.get("userRole");
  const isAdmin = userRole === "ADMIN";

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }
    fetchUsers();
  }, [isAdmin]);

  async function fetchUsers() {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to fetch users");
        return;
      }

      setUsers(data.users);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  async function toggleRole(userId: string, currentRole: string) {
    const newRole = currentRole === "ADMIN" ? "MEMBER" : "ADMIN";
    setUpdating(userId);

    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });

      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId ? { ...u, role: newRole as "ADMIN" | "MEMBER" } : u
          )
        );
      }
    } catch {
      setError("Failed to update role");
    } finally {
      setUpdating(null);
    }
  }

  // Access denied for non-admins
  if (!isAdmin) {
    return (
      <div className="flex flex-col min-h-full">
        <Topbar title="Users" />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck size={32} className="text-red-400" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">
              Access Denied
            </h3>
            <p className="text-zinc-400 text-sm">
              You need Admin privileges to view this page.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <Topbar title="Users" />

      <div className="flex-1 p-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white font-semibold">All Users</h3>
            <p className="text-zinc-500 text-sm mt-0.5">
              {users.length} total users
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl overflow-hidden overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left text-zinc-500 text-xs font-medium px-6 py-4">
                    USER
                  </th>
                  <th className="text-left text-zinc-500 text-xs font-medium px-6 py-4">
                    EMAIL
                  </th>
                  <th className="text-left text-zinc-500 text-xs font-medium px-6 py-4">
                    ROLE
                  </th>
                  <th className="text-left text-zinc-500 text-xs font-medium px-6 py-4">
                    JOINED
                  </th>
                  <th className="text-left text-zinc-500 text-xs font-medium px-6 py-4">
                    ACTION
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors ${
                      index === users.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    {/* Name */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-violet-600/20 flex items-center justify-center">
                          <User size={14} className="text-violet-400" />
                        </div>
                        <span className="text-white text-sm font-medium">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4">
                      <span className="text-zinc-400 text-sm">
                        {user.email}
                      </span>
                    </td>

                    {/* Role badge */}
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                          user.role === "ADMIN"
                            ? "bg-violet-600/20 text-violet-400"
                            : "bg-zinc-700 text-zinc-400"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Joined date */}
                    <td className="px-6 py-4">
                      <span className="text-zinc-400 text-sm">
                        {new Date(user.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </td>

                    {/* Toggle role button */}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleRole(user.id, user.role)}
                        disabled={updating === user.id}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        {updating === user.id
                          ? "Updating..."
                          : user.role === "ADMIN"
                          ? "Make Member"
                          : "Make Admin"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}