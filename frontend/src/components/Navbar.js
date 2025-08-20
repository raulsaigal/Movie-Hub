import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { isDarkMode } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
      isScrolled 
        ? `${isDarkMode ? 'bg-black/20' : 'bg-white/20'} backdrop-blur-md border-b ${isDarkMode ? 'border-white/10' : 'border-black/10'} shadow-2xl` 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo with animation */}
          <Link 
            to="/" 
            className={`group flex items-center space-x-2 text-2xl font-bold transition-all duration-300 ${
              isDarkMode ? 'text-white hover:text-blue-400' : 'text-black hover:text-blue-600'
            }`}
          >
            <span className="text-3xl group-hover:rotate-12 transition-transform duration-300">🎬</span>
            <span className="theme-gradient-text group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">
              CineVault
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`relative px-4 py-2 font-medium transition-all duration-300 ${
                isDarkMode ? 'text-white hover:text-blue-400' : 'text-black hover:text-blue-600'
              } ${
                location.pathname === '/' ? (isDarkMode ? 'text-blue-400' : 'text-blue-600') : ''
              }`}
            >
              Home
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transform origin-left transition-transform duration-300 ${
                location.pathname === '/' ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
              }`}></span>
            </Link>
            
            <Link 
              to="/watchlist" 
              className={`relative px-4 py-2 font-medium transition-all duration-300 ${
                isDarkMode ? 'text-white hover:text-blue-400' : 'text-black hover:text-blue-600'
              } ${
                location.pathname === '/watchlist' ? (isDarkMode ? 'text-blue-400' : 'text-blue-600') : ''
              }`}
            >
              Watchlist
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transform origin-left transition-transform duration-300 ${
                location.pathname === '/watchlist' ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
              }`}></span>
            </Link>

            {/* Enhanced Theme Toggle */}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <ThemeToggle className="px-3 py-2" />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden mt-4 pt-4 border-t ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
          <div className="flex flex-col space-y-2">
            <Link 
              to="/" 
              className={`px-4 py-2 font-medium rounded-lg transition-all duration-300 ${
                isDarkMode 
                  ? `text-white hover:bg-white/10 ${location.pathname === '/' ? 'bg-white/10 text-blue-400' : ''}` 
                  : `text-black hover:bg-black/10 ${location.pathname === '/' ? 'bg-black/10 text-blue-600' : ''}`
              }`}
            >
              Home
            </Link>
            <Link 
              to="/watchlist" 
              className={`px-4 py-2 font-medium rounded-lg transition-all duration-300 ${
                isDarkMode 
                  ? `text-white hover:bg-white/10 ${location.pathname === '/watchlist' ? 'bg-white/10 text-blue-400' : ''}` 
                  : `text-black hover:bg-black/10 ${location.pathname === '/watchlist' ? 'bg-black/10 text-blue-600' : ''}`
              }`}
            >
              Watchlist
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
