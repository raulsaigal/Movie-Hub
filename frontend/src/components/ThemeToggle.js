import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = ({ className = "" }) => {
  const { isDarkMode, toggleTheme, isTransitioning } = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  const iconVariants = {
    initial: { scale: 0, rotate: -180, opacity: 0 },
    animate: { 
      scale: 1, 
      rotate: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        duration: 0.6
      }
    },
    exit: { 
      scale: 0, 
      rotate: 180, 
      opacity: 0,
      transition: {
        duration: 0.3
      }
    },
    hover: {
      scale: 1.1,
      rotate: [0, -10, 10, 0],
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: isDarkMode 
        ? "0 10px 30px rgba(139, 92, 246, 0.3)" 
        : "0 10px 30px rgba(59, 130, 246, 0.3)",
      transition: {
        duration: 0.2
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.1
      }
    }
  };

  const backgroundVariants = {
    dark: {
      background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #7c3aed 100%)",
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    },
    light: {
      background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #93c5fd 100%)",
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.button
      className={`relative group px-6 py-3 rounded-full border backdrop-blur-sm font-medium transition-all duration-300 overflow-hidden ${className} ${
        isDarkMode 
          ? 'bg-white/10 border-white/20 text-white hover:bg-white/20' 
          : 'bg-black/10 border-black/20 text-black hover:bg-black/20'
      }`}
      onClick={toggleTheme}
      disabled={isTransitioning}
      variants={buttonVariants}
      whileHover="hover"
      whileTap="tap"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-20"
        variants={backgroundVariants}
        animate={isDarkMode ? "dark" : "light"}
      />

      {/* Ripple effect on click */}
      <motion.div
        className="absolute inset-0 rounded-full"
        initial={{ scale: 0, opacity: 0.5 }}
        animate={{ scale: isTransitioning ? 1.5 : 0, opacity: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: isDarkMode 
            ? "radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)"
        }}
      />

      <div className="relative flex items-center space-x-3 z-10">
        {/* Animated icon container */}
        <div className="relative w-6 h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={isDarkMode ? 'sun' : 'moon'}
              className="absolute text-xl"
              variants={iconVariants}
              initial="initial"
              animate={isHovered ? "hover" : "animate"}
              exit="exit"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Text with smooth transition */}
        <motion.span
          className="hidden sm:inline-block relative overflow-hidden"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={isDarkMode ? 'light' : 'dark'}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="block"
            >
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </motion.span>
          </AnimatePresence>
        </motion.span>

        {/* Loading indicator */}
        {isTransitioning && (
          <motion.div
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>

      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: isDarkMode
            ? "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(168, 85, 247, 0.2))"
            : "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 197, 253, 0.2))",
          filter: "blur(8px)"
        }}
      />
    </motion.button>
  );
};

export default ThemeToggle;
