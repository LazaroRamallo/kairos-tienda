"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

const letters = ["K", "A", "I", "R", "Ó", "S"];

export function Preloader({ onComplete }: PreloaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  // Generate random rotations for each letter (between -10 and 10 degrees)
  const randomRotations = useMemo(
    () => letters.map(() => Math.random() * 20 - 10),
    []
  );

  useEffect(() => {
    // Prevent scrolling during preloader
    document.body.style.overflow = "hidden";

    // Animation timeline:
    // 0-400ms: Fade in text
    // 400-800ms: Text visible (400ms static pause)
    // 800ms: Begin letter breakup animation
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 800);

    // Total duration calculation:
    // 800ms (initial) + 400ms (letter fall) + 200ms (stagger: 5 letters * 40ms) + 500ms (overlay fade)
    // Approximately 1900ms total
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 1900);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const handleAnimationComplete = () => {
    // Already handled by completeTimer
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ backgroundColor: "#000000" }}
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
        >
          <div className="flex items-center justify-center">
            {letters.map((letter, index) => (
              <motion.span
                key={index}
                className="font-serif text-4xl tracking-[0.3em] sm:text-5xl md:text-6xl lg:text-7xl"
                style={{ 
                  color: "#FFFFFF",
                  display: "inline-block",
                }}
                initial={{ opacity: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: isExiting ? 0 : 1,
                  y: isExiting ? 20 : 0,
                  rotate: isExiting ? randomRotations[index] : 0,
                }}
                transition={{
                  opacity: {
                    duration: 0.4,
                    ease: "easeInOut",
                    delay: isExiting ? index * 0.04 : 0,
                  },
                  y: {
                    duration: 0.4,
                    ease: "easeInOut",
                    delay: isExiting ? index * 0.04 : 0,
                  },
                  rotate: {
                    duration: 0.4,
                    ease: "easeInOut",
                    delay: isExiting ? index * 0.04 : 0,
                  },
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
