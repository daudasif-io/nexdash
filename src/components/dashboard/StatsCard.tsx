import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
}

export default function StatsCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
}: StatsCardProps) {
  return (
    <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-zinc-400 text-sm font-medium">{title}</p>
        <div className="w-10 h-10 rounded-xl bg-violet-600/10 flex items-center justify-center">
          <Icon size={20} className="text-violet-400" />
        </div>
      </div>
      <p className="text-white text-3xl font-bold mb-1">{value}</p>
      <p className={`text-sm font-medium ${positive ? "text-emerald-400" : "text-red-400"}`}>
        {change} vs last month
      </p>
    </div>
  );
}