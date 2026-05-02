'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Home() {
  const router = useRouter();

  const handleOpenGrimoire = () => {
    setTimeout(() => {
      router.push('/index-page');
    }, 600);
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Book Cover Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.img
          src="/cover.jpg"
          alt="Grimoire Cover"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-64 md:w-80 lg:w-96 rounded-r-xl drop-shadow-[0_20px_50px_rgba(0,0,0,0.7)] object-cover"
        />

        {/* Action Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpenGrimoire}
          className="mt-10 group relative px-10 py-5 bg-grim-dark/80 text-gray-200 border-2 border-gray-500 uppercase tracking-widest overflow-hidden font-cinzel font-bold transition-all duration-300 hover:bg-gray-800 hover:text-white hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] rounded-sm"
        >
          <span className="relative flex items-center gap-3">
            Open Grimoire
            <motion.span 
              className="inline-block"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}

