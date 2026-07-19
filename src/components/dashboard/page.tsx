import Topbar from "@/components/dashboard/Topbar";
import StatsCard from "@/components/dashboard/StatsCard";
import { RevenueChart, UserGrowthChart } from "@/components/dashboard/Charts";
import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$71,200",
    change: "+18.2%",
    positive: true,
    icon: DollarSign,
  },
  {
    title: "Active Users",
    value: "4,893",
    change: "+12.5%",
    positive: true,
    icon: Users,
  },
  {
    title: "Total Orders",
    value: "1,247",
    change: "-3.1%",
    positive: false,
    icon: ShoppingCart,
  },
  {
    title: "Growth Rate",
    value: "24.8%",
    change: "+4.6%",
    positive: true,
    icon: TrendingUp,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-full">
      <Topbar title="Dashboard" />

      <div className="flex-1 p-6 space-y-6">

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <StatsCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <RevenueChart />
          <UserGrowthChart />
        </div>

      </div>
    </div>
  );
}