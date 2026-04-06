"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Preloader } from "./preloader";
import { Header } from "./header";
import { Hero } from "./hero";
import { ProductGrid } from "./product-grid";
import { Footer } from "./footer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 20 
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export function AnimatedPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isLoading ? "hidden" : "visible"}
      >
        <motion.div variants={itemVariants}>
          <Header onCategorySelect={setSelectedCategory} />
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Hero />
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <ProductGrid selectedCategory={selectedCategory} />
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Footer />
        </motion.div>
      </motion.div>
    </>
  );
}
