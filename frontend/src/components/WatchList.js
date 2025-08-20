import React from "react";
import { motion } from "framer-motion";
import MovieList from "./MovieList";
import { FaHeart, FaTrash } from "react-icons/fa";

const Watchlist = ({ watchlist, removeFromWatchlist }) => {
  const clearAllWatchlist = () => {
    if (window.confirm("Are you sure you want to clear your entire watchlist?")) {
      localStorage.removeItem("watchlist");
      window.location.reload(); // Simple way to update the state
    }
  };

  return (
    <div className="space-y-8">
      {watchlist.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-16"
        >
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-8xl animate-bounce">💔</div>
            <h2 className="text-3xl font-bold text-white">Your watchlist is empty</h2>
            <p className="text-gray-400 text-lg">
              Start adding movies to your watchlist to see them here!
            </p>
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-purple-400 mb-2">How to add movies:</h3>
              <ol className="text-gray-300 text-left space-y-2">
                <li>1. Search for movies on the home page</li>
                <li>2. Click the heart icon on any movie card</li>
                <li>3. Your favorite movies will appear here</li>
              </ol>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-6">
          {/* Watchlist Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <div className="flex items-center space-x-3">
              <FaHeart className="text-red-400 text-2xl" />
              <div>
                <h2 className="text-2xl font-bold text-white">Your Collection</h2>
                <p className="text-gray-400">
                  {watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} saved for later
                </p>
              </div>
            </div>
            
            <button
              onClick={clearAllWatchlist}
              className="flex items-center space-x-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 hover:border-red-500/50 text-red-400 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105"
            >
              <FaTrash className="text-sm" />
              <span>Clear All</span>
            </button>
          </div>

          {/* Movie Grid */}
          <MovieList 
            movies={watchlist} 
            removeFromWatchlist={removeFromWatchlist} 
            isWatchlist={true} 
          />
        </div>
      )}
    </div>
  );
};

export default Watchlist;




