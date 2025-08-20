import React from "react";
import Watchlist from "../components/WatchList";
import { FaHeart, FaFilm } from "react-icons/fa";

const WatchlistPage = ({ watchlist, removeFromWatchlist }) => {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-red-900/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <div className="space-y-6">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <FaHeart className="text-4xl text-red-400 animate-pulse" />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-red-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Your Watchlist
              </h1>
              <FaFilm className="text-4xl text-purple-400 animate-bounce" />
            </div>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Your carefully curated collection of movies to watch
            </p>

            {watchlist.length > 0 && (
              <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 px-6 py-3 rounded-full">
                <FaHeart className="text-red-400" />
                <span>{watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} in your watchlist</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6">
        <Watchlist watchlist={watchlist} removeFromWatchlist={removeFromWatchlist} />
      </div>
    </div>
  );
};

export default WatchlistPage;
