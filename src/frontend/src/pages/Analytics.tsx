import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "motion/react";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Header } from "../components/Layout/Header";
import { useGymData } from "../hooks/useGymData";

const TOOLTIP_STYLE = {
  background: "oklch(0.17 0.03 240)",
  border: "1px solid oklch(0.24 0.04 240)",
  borderRadius: "8px",
  color: "oklch(0.93 0.01 240)",
};

export function Analytics() {
  const { getDashboardStats } = useGymData();
  const stats = useMemo(() => getDashboardStats(), [getDashboardStats]);

  const statusData = [
    { name: "Active", value: stats.activeMembers, fill: "oklch(0.85 0.2 130)" },
    {
      name: "Expiring Soon",
      value: stats.expiringSoon,
      fill: "oklch(0.82 0.16 60)",
    },
    {
      name: "Expired",
      value: stats.expiredMembers,
      fill: "oklch(0.58 0.22 25)",
    },
    {
      name: "Inactive",
      value: stats.inactiveMembers,
      fill: "oklch(0.58 0.04 240)",
    },
  ];

  return (
    <div className="flex flex-col">
      <Header title="Analytics" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Monthly New Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={stats.monthlyRevenue}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(0.24 0.04 240)"
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "oklch(0.58 0.04 240)", fontSize: 12 }}
                    />
                    <YAxis
                      tick={{ fill: "oklch(0.58 0.04 240)", fontSize: 12 }}
                    />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Bar
                      dataKey="newMembers"
                      fill="oklch(0.65 0.18 200)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Revenue Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={stats.monthlyRevenue}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(0.24 0.04 240)"
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "oklch(0.58 0.04 240)", fontSize: 12 }}
                    />
                    <YAxis
                      tick={{ fill: "oklch(0.58 0.04 240)", fontSize: 12 }}
                    />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="oklch(0.85 0.2 130)"
                      strokeWidth={2.5}
                      dot={{ fill: "oklch(0.85 0.2 130)", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Member Status Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      paddingAngle={3}
                    >
                      {statusData.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Legend
                      formatter={(value) => (
                        <span
                          style={{
                            color: "oklch(0.93 0.01 240)",
                            fontSize: 12,
                          }}
                        >
                          {value}
                        </span>
                      )}
                    />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Active Plan Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={stats.planDistribution} layout="vertical">
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(0.24 0.04 240)"
                    />
                    <XAxis
                      type="number"
                      tick={{ fill: "oklch(0.58 0.04 240)", fontSize: 12 }}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      tick={{ fill: "oklch(0.58 0.04 240)", fontSize: 12 }}
                      width={80}
                    />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {stats.planDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
