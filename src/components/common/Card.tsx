"use client";
import React from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = "", onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={{
        rest: {
          y: 0,
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          backgroundColor: "rgba(255,255,255,0.9)",
        },
        hover: {
          y: -4,
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          backgroundColor: "rgba(255,255,255,1)",
        },
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`relative rounded-2xl border border-gray-100 p-6 ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}>
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50 via-transparent to-purple-50 pointer-events-none"
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1 },
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default Card;
