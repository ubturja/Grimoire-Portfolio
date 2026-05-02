'use client';

import React from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
  initial: { 
    opacity: 0, 
    x: 80, 
    rotateY: 20, 
    transformOrigin: "left center",
    scale: 0.95
  },
  animate: { 
    opacity: 1, 
    x: 0, 
    rotateY: 0, 
    scale: 1,
    transition: { 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1] as const
    } 
  },
  exit: { 
    opacity: 0, 
    x: -80, 
    rotateY: -20, 
    scale: 0.95,
    transition: { 
      duration: 0.8, 
      ease: [0.5, 0, 0, 1] as const
    } 
  },
};

export default function GrimoireTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}
