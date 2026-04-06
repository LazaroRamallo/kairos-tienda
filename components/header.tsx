"use client";

import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const productCategories = [
  { id: "lenceria", label: "Lencería" },
  { id: "body", label: "Body" },
  { id: "tops", label: "Tops" },
  { id: "vestidos", label: "Vestidos" },
  { id: "polleras", label: "Polleras" },
];

interface HeaderProps {
  onCategorySelect?: (category: string | null) => void;
}

export function Header({ onCategorySelect }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

  const handleCategoryClick = (categoryId: string) => {
    // 1. Update state FIRST so the grid renders the correct category before scrolling
    onCategorySelect?.(categoryId);
    
    // 2. Instant state closure
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    setIsMobileProductsOpen(false);
    
    // 3. Force instant jump
    setTimeout(() => {
        const productsSection = document.getElementById("productos");
        if (productsSection) {
            window.scrollTo({
                top: productsSection.offsetTop,
                behavior: "auto"
            });
        }
    }, 50); // Small timeout to ensure DOM update
  };

  const handleAllProductsClick = () => {
    // 1. Update state FIRST
    onCategorySelect?.(null);
    
    // 2. Instant state closure
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    setIsMobileProductsOpen(false);
    
    // 3. Force instant jump
    setTimeout(() => {
        const productsSection = document.getElementById("productos");
        if (productsSection) {
            window.scrollTo({
                top: productsSection.offsetTop,
                behavior: "auto"
            });
        }
    }, 50);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#inicio"
            className="text-xl md:text-2xl font-semibold tracking-[0.2em] text-foreground"
          >
            KAIRÓS
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#inicio"
              className="text-sm font-medium tracking-wide text-foreground hover:text-muted-foreground transition-colors duration-200"
            >
              Inicio
            </a>
            
            {/* Products Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium tracking-wide text-foreground hover:text-muted-foreground transition-colors duration-200"
                onClick={handleAllProductsClick}
              >
                Productos
                <ChevronDown 
                  size={14} 
                  className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="fixed top-[80px] left-0 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-2xl z-[9999]"
                  >
                    <div className="max-w-7xl mx-auto px-8 w-full flex justify-center items-center gap-10 py-10">
                      {productCategories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => handleCategoryClick(category.id)}
                          className="relative py-2 text-sm font-medium uppercase tracking-widest text-neutral-900 opacity-100 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-neutral-900 after:transition-all after:duration-300 hover:after:w-full"
                        >
                          {category.label}
                        </button>
                      ))}
                      <button
                        onClick={handleAllProductsClick}
                        className="relative py-2 text-sm font-medium uppercase tracking-widest text-neutral-900 opacity-100 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-neutral-900 after:transition-all after:duration-300 hover:after:w-full"
                      >
                        Ver Todo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <a
              href="#contacto"
              className="text-sm font-medium tracking-wide text-foreground hover:text-muted-foreground transition-colors duration-200"
            >
              Contacto
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              <a
                href="#inicio"
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-sm font-medium tracking-wide text-foreground hover:text-muted-foreground transition-colors duration-200"
              >
                Inicio
              </a>
              
              {/* Mobile Products Accordion */}
              <div>
                <button
                  onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                  className="w-full flex items-center justify-between py-2 text-sm font-medium tracking-wide text-foreground hover:text-muted-foreground transition-colors duration-200"
                >
                  Productos
                  <ChevronDown 
                    size={16} 
                    className={`transition-transform duration-200 ${isMobileProductsOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                
                <AnimatePresence>
                  {isMobileProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 py-2 space-y-1 border-l border-border ml-2">
                        {productCategories.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => handleCategoryClick(category.id)}
                            className="block w-full text-left py-2 text-sm tracking-wide text-muted-foreground hover:text-foreground hover:font-semibold transition-all duration-200"
                          >
                            {category.label}
                          </button>
                        ))}
                        <button
                          onClick={handleAllProductsClick}
                          className="block w-full text-left py-2 text-sm tracking-wide text-muted-foreground hover:text-foreground hover:font-semibold transition-all duration-200"
                        >
                          Ver Todo
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <a
                href="#contacto"
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-sm font-medium tracking-wide text-foreground hover:text-muted-foreground transition-colors duration-200"
              >
                Contacto
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
