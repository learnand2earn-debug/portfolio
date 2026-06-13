import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        // Increment of random speed to make it look premium
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ 
          opacity: 0,
          y: -50,
          transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
        }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#12081F]"
      >
        <div className="absolute inset-0 bg-radial-at-t from-rich-violet/15 via-[#12081F] to-[#12081F]" />

        <div className="relative flex flex-col items-center">
          {/* Animated SVG ring loader with brand purple */}
          <div className="relative mb-8 h-24 w-24">
            <svg className="h-full w-full rotate-270 transform" viewBox="0 0 100 100">
              <circle
                className="text-white/5"
                strokeWidth="2"
                stroke="currentColor"
                fill="transparent"
                r="38"
                cx="50"
                cy="50"
              />
              <motion.circle
                className="text-lavender-glow"
                strokeWidth="2"
                strokeDasharray="239" // 2 * PI * 38 approx 238.7
                animate={{ strokeDashoffset: 239 - (239 * progress) / 100 }}
                transition={{ ease: "easeInOut" }}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="38"
                cx="50"
                cy="50"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-semibold tracking-wider text-lavender-glow">
              {progress}%
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-xl font-bold tracking-widest text-[#f3f4f6] uppercase">
              Ibraheem Mughal
            </h1>
            <p className="mt-1 font-mono text-xs tracking-widest text-lavender-glow/60 uppercase">
              Video Editor & VFX Artist
            </p>
          </motion.div>

          <div className="mt-16 h-px w-32 overflow-hidden bg-white/5">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="relative h-full w-full bg-gradient-to-r from-transparent via-lavender-glow to-transparent"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
