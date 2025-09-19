"use client";

import React from "react";
import { motion } from "motion/react";

const MotionText = () => {
  return (
    <div>
      MotionText
      <motion.div
        className="bg-blue-500 w-16 h-16 mt-4 rounded-lg"
        animate={{
          scale: 2,
          transition: { duration: 10 },
        }}>
        Animated
      </motion.div>
    </div>
  );
};

export default MotionText;
