"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Users, Activity } from "lucide-react";

// BarWithTooltip component for reliable tooltip
function BarWithTooltip({ value, month }: { value: number; month: string }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      className="relative flex items-end justify-center w-10"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "pointer" }}>
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: value }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className={`w-10 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-xl shadow-md ${
          hovered ? "scale-110" : ""
        } transition-transform duration-200`}
        style={{ height: value }}
      />
      {hovered && (
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg shadow-md pointer-events-none whitespace-nowrap z-10">
          <span className="font-bold">{month}</span>: {value}
        </div>
      )}
    </div>
  );
}

const stats = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    label: "Posts",
    value: 120,
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: <Users className="w-6 h-6" />,
    label: "Users",
    value: 45,
    gradient: "from-emerald-500 to-green-500",
  },
  {
    icon: <Activity className="w-6 h-6" />,
    label: "Active Sessions",
    value: 8,
    gradient: "from-amber-500 to-yellow-400",
  },
];

const monthlyData = [60, 100, 80, 120, 90, 40];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export default function Dashboard() {
  return (
    <div className="flex-1 mx-auto py-12 px-4 sm:px-6 ">
      {/* Header */}
      <div className="mb-12 text-center sm:text-left">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-2">
          Welcome Back 👋
        </h1>
        <p className="text-gray-500 text-lg">
          Explore insights and track performance in real-time.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.05,
              rotate: 0.5,
              boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
            }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
            className="relative group rounded-3xl border border-gray-100 bg-white/90 shadow-sm p-6 overflow-hidden cursor-pointer">
            {/* Animated gradient glow */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${item.gradient} opacity-20 blur-2xl pointer-events-none`}
            />
            {/* Content */}
            <div className="relative flex flex-col items-center gap-3">
              <div
                className={`flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} text-white shadow-md`}>
                {item.icon}
              </div>
              <div className="text-4xl font-bold text-gray-900">
                {item.value}
              </div>
              <div className="text-gray-600 font-medium">{item.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Tip */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 25 }}
        className="relative group bg-gradient-to-br from-slate-50 to-white border border-gray-100 rounded-3xl p-8 flex items-center gap-6 mb-12 cursor-pointer">
        <div className="relative z-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            ✨ Pro Tip
          </h2>
          <p className="text-gray-600 max-w-lg">
            Use real API data and add interactive charts for a production-ready
            dashboard experience.
          </p>
        </div>
      </motion.div>

      {/* Animated Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 25 }}
        className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Monthly Activity
        </h2>
        <div className="flex items-end gap-4 h-48">
          {monthlyData.map((value, i) => (
            <BarWithTooltip key={i} value={value} month={months[i]} />
          ))}
        </div>

        <div className="flex justify-between text-sm text-gray-500 mt-4">
          {months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
