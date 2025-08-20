import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHome, FaFilm } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto px-6"
      >
        <div className="space-y-8">
          {/* Animated 404 */}
          <div className="relative">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="text-9xl font-bold bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 bg-clip-text text-transparent"
            >
              404
            </motion.div>
            
            {/* Floating film icons */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -left-8 text-4xl text-blue-400"
            >
              🎬
            </motion.div>
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute -top-2 -right-8 text-3xl text-purple-400"
            >
              🎭
            </motion.div>
          </div>

          {/* Error Message */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Oops! Page Not Found
            </h1>
            <p className="text-xl text-gray-300 max-w-md mx-auto">
              Looks like this page went to a different cinema. Let's get you back to the main show!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/"
              className="group flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <FaHome className="group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-medium">Back to Home</span>
            </Link>
            
            <Link 
              to="/watchlist"
              className="group flex items-center space-x-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <FaFilm className="group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-medium">My Watchlist</span>
            </Link>
          </div>

          {/* Fun Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mt-8"
          >
            <p className="text-gray-300 italic text-lg">
              "I'm not lost, I'm just exploring alternative routes to entertainment!"
            </p>
            <p className="text-gray-500 text-sm mt-2">- Every movie buff, probably</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
