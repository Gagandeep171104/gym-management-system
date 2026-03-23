import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, IndianRupee, UserCheck, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import {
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

const GYM_QUOTES = [
  { text: "No pain, no gain.", author: "Benjamin Franklin" },
  { text: "Train insane or remain the same.", author: "Jade Carey" },
  {
    text: "Push harder than yesterday if you want a different tomorrow.",
    author: "Vincent Williams Jr.",
  },
  {
    text: "Your body can stand almost anything. It's your mind that you have to convince.",
    author: "Andrew Murphy",
  },
  { text: "Sweat is just fat crying.", author: "Unknown" },
  {
    text: "The only bad workout is the one that didn't happen.",
    author: "Unknown",
  },
  { text: "Success starts with self-discipline.", author: "Unknown" },
  {
    text: "Champions aren't made in the gyms. They are made from something they have deep inside.",
    author: "Muhammad Ali",
  },
];

const KPI_ITEMS = [
  {
    key: "totalMembers",
    label: "Total Members",
    icon: Users,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    key: "activeMembers",
    label: "Active Members",
    icon: UserCheck,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    key: "expiringSoon",
    label: "Expiring Soon",
    icon: Clock,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    key: "totalRevenue",
    label: "Total Revenue",
    icon: IndianRupee,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
] as const;

export function Dashboard() {
  const { getDashboardStats } = useGymData();
  const stats = useMemo(() => getDashboardStats(), [getDashboardStats]);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % GYM_QUOTES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const kpiValues: Record<string, number | string> = {
    totalMembers: stats.totalMembers,
    activeMembers: stats.activeMembers,
    expiringSoon: stats.expiringSoon,
    totalRevenue: `₹${stats.totalRevenue.toLocaleString("en-IN")}`,
  };

  const currentQuote = GYM_QUOTES[quoteIndex];

  return (
    <div className="flex flex-col">
      <Header title="Dashboard" />
      <div className="p-6 space-y-6">
        {/* Hero Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl p-8"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.62 0.22 45), oklch(0.52 0.25 28), oklch(0.42 0.22 12))",
          }}
        >
          {/* Decorative background circles */}
          <div
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-20"
            style={{ background: "oklch(0.9 0.15 55)" }}
          />
          <div
            className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full opacity-15"
            style={{ background: "oklch(0.7 0.18 35)" }}
          />

          {/* Large decorative quote mark */}
          <div
            className="absolute top-4 left-6 text-8xl leading-none font-serif select-none pointer-events-none"
            style={{ color: "oklch(0.95 0.1 55 / 0.25)" }}
          >
            &#8220;
          </div>

          <div className="relative z-10 text-center px-8 py-2 min-h-[100px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p
                  className="text-xl sm:text-2xl lg:text-3xl font-display font-bold leading-tight"
                  style={{ color: "oklch(0.98 0.02 60)" }}
                >
                  {currentQuote.text}
                </p>
                <p
                  className="mt-3 text-sm font-medium tracking-wide uppercase"
                  style={{ color: "oklch(0.92 0.08 55)" }}
                >
                  — {currentQuote.author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quote indicator dots */}
          <div className="flex justify-center gap-1.5 mt-4 relative z-10">
            {GYM_QUOTES.map((quote, i) => (
              <button
                type="button"
                key={quote.text}
                onClick={() => setQuoteIndex(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === quoteIndex ? "20px" : "6px",
                  height: "6px",
                  background:
                    i === quoteIndex
                      ? "oklch(0.98 0.02 60)"
                      : "oklch(0.98 0.02 60 / 0.4)",
                }}
              />
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_ITEMS.map((item, idx) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
            >
              <Card
                className="bg-card border-border card-glow"
                data-ocid={`dashboard.${item.key}.card`}
              >
                <CardContent className="pt-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">
                        {item.label}
                      </p>
                      <p className="mt-1 text-3xl font-display font-bold text-foreground">
                        {kpiValues[item.key]}
                      </p>
                    </div>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}
                    >
                      <item.icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Monthly Revenue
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
                    <Tooltip
                      contentStyle={{
                        background: "oklch(0.17 0.03 240)",
                        border: "1px solid oklch(0.24 0.04 240)",
                        borderRadius: "8px",
                        color: "oklch(0.93 0.01 240)",
                      }}
                    />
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
            transition={{ delay: 0.35 }}
          >
            <Card className="bg-card border-border card-glow">
              <CardHeader>
                <CardTitle className="font-display text-base">
                  Membership Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={stats.planDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {stats.planDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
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
                    <Tooltip
                      contentStyle={{
                        background: "oklch(0.17 0.03 240)",
                        border: "1px solid oklch(0.24 0.04 240)",
                        borderRadius: "8px",
                        color: "oklch(0.93 0.01 240)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-card border-border card-glow">
            <CardHeader>
              <CardTitle className="font-display text-base">
                Member Status Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    label: "Active",
                    value: stats.activeMembers,
                    color: "text-primary",
                  },
                  {
                    label: "Expiring Soon",
                    value: stats.expiringSoon,
                    color: "text-yellow-400",
                  },
                  {
                    label: "Expired",
                    value: stats.expiredMembers,
                    color: "text-red-400",
                  },
                  {
                    label: "Inactive",
                    value: stats.inactiveMembers,
                    color: "text-muted-foreground",
                  },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-lg bg-secondary p-4 text-center"
                  >
                    <p className={`text-2xl font-display font-bold ${s.color}`}>
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
