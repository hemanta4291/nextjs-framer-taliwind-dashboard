"use client";
import React, { Dispatch, SetStateAction } from "react";
import { NavigationItem } from "@/types/navigation";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftFromLine,
  ArrowRightFromLine,
  House,
  LayoutDashboard,
  StickyNote,
  Users,
} from "lucide-react";

const navItems: NavigationItem[] = [
  { label: "Dashboard", icon: <House size={20} />, href: "/dashboard" },
  { label: "Posts", icon: <StickyNote size={20} />, href: "/posts" },
  { label: "Users", icon: <Users size={20} />, href: "/users" },
];

interface SidebarProps {
  collapsed: boolean;
  toggleHandle: Dispatch<SetStateAction<boolean>>;
  toggleHandleMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  toggleHandle,
  toggleHandleMobile,
}) => {
  const pathname = usePathname();
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 100 : 256 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="h-screen bg-white flex flex-col overflow-hidden">
      <div className="py-[23px] flex items-center gap-2 justify-between border-b border-gray-300">
        <div className="flex items-center gap-2 pl-3">
          <motion.span
            className={`font-semibold text-lg ${!collapsed ? "hidden" : ""}`}
            initial={false}
            animate={{ opacity: !collapsed ? 0 : 1 }}
            transition={{ duration: 0.3 }}>
            <LayoutDashboard size={24} />
          </motion.span>
          <motion.span
            className={`font-semibold text-lg ${collapsed ? "hidden" : ""}`}
            initial={false}
            animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -2 : 0 }}
            transition={{ duration: 0.3 }}>
            Dashboard
          </motion.span>
        </div>
        <motion.button
          className="text-gray-400 hover:text-blue-600 cursor-pointer md:block hidden pr-4"
          onClick={() => toggleHandle(!collapsed)}
          aria-label="Toggle sidebar"
          whileTap={{ scale: 0.85 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}>
          {collapsed ? (
            <ArrowRightFromLine size={20} />
          ) : (
            <ArrowLeftFromLine size={20} />
          )}
        </motion.button>
        <motion.button
          className="text-gray-400 hover:text-blue-600 cursor-pointer block md:hidden pr-4"
          onClick={() => toggleHandleMobile()}
          aria-label="Toggle sidebar"
          whileTap={{ scale: 0.85 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}>
          <ArrowLeftFromLine size={20} />
        </motion.button>
      </div>
      <nav className="flex-1 pt-6">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`flex items-center gap-3  px-6 py-2 hover:bg-blue-50 text-gray-700 ${
                  collapsed ? "justify-center" : ""
                } ${
                  pathname === item.href
                    ? "bg-blue-100 text-blue-600 font-semibold"
                    : ""
                }`}>
                <span className="shrink-0">{item.icon}</span>
                <span
                  className={`transition-all duration-300 ${
                    collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                  }`}>
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </motion.aside>
  );
};

export default Sidebar;
