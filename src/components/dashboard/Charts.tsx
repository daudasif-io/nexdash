"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 3200 },
  { month: "Feb", revenue: 4100 },
  { month: "Mar", revenue: 3800 },
  { month: "Apr", revenue: 5200 },
  { month: "May", revenue: 4800 },
  { month: "Jun", revenue: 6100 },
  { month: "Jul", revenue: 5700 },
  { month: "Aug", revenue: 7200 },
  { month: "Sep", revenue: 6800 },
  { month: "Oct", revenue: 8100 },
  { month: "Nov", revenue: 7600 },
  { month: "Dec", revenue: 9200 },
];

const userGrowthData = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 185 },
  { month: "Mar", users: 210 },
  { month: "Apr", users: 290 },
  { month: "May", users: 340 },
  { month: "Jun", users: 420 },
  { month: "Jul", users: 390 },
  { month: "Aug", users: 510 },
  { month: "Sep", users: 480 },
  { month: "Oct", users: 620 },
  { month: "Nov", users: 580 },
  { month: "Dec", users: 750 },
];

const tooltipStyle = {
  backgroundColor: "#18181b",
  border: "1px solid #27272a",
  borderRadius: "8px",
  color: "#ffffff",
};

export function RevenueChart() {
  return (
    <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6">
      <h3 className="text-white font-semibold mb-1">Revenue Overview</h3>
      <p className="text-zinc-500 text-sm mb-6">Monthly revenue for 2024</p>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={revenueData}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="month"
            tick={{ fill: "#71717a", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#71717a", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `$${v}`}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#7c3aed"
            strokeWidth={2}
            fill="url(#revenueGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function UserGrowthChart() {
  return (
    <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6">
      <h3 className="text-white font-semibold mb-1">User Growth</h3>
      <p className="text-zinc-500 text-sm mb-6">New users per month</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={userGrowthData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="month"
            tick={{ fill: "#71717a", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#71717a", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar
            dataKey="users"
            fill="#7c3aed"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}