import React, { useState, useEffect } from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies, addToWatchlist, removeFromWatchlist, isWatchlist = false }) => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="space-y-8">
      {/* Results Header */}
      {movies.length > 0 && (
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {isWatchlist ? 'Your Watchlist' : 'Search Results'}
            <span className="ml-3 text-lg text-gray-400">({movies.length} movies)</span>
          </h2>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-800 rounded-2xl h-[500px] mb-4"></div>
              <div className="h-4 bg-gray-700 rounded mb-2"></div>
              <div className="h-3 bg-gray-700 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      )}

      {/* Movie Grid */}
      {!isLoading && movies.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {movies.map((movie, index) => (
            <div
              key={movie.imdbID}
              className="animate-fadeInUp"
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'both'
              }}
            >
              <MovieCard
                movie={movie}
                addToWatchlist={addToWatchlist}
                removeFromWatchlist={removeFromWatchlist}
                isWatchlist={isWatchlist}
              />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && movies.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎬</div>
          <h3 className="text-2xl font-bold text-white mb-2">
            {isWatchlist ? 'Your watchlist is empty' : 'No movies found'}
          </h3>
          <p className="text-gray-400 max-w-md mx-auto">
            {isWatchlist 
              ? 'Start adding movies to your watchlist to see them here!'
              : 'Try searching for a different movie or check your spelling.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default MovieList;
