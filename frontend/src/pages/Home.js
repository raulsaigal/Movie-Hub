import React, { useEffect, useState } from "react";  
import axios from "axios";
import MovieList from "../components/MovieList";
import LoadingSpinner from "../components/LoadingSpinner";
import SkeletonCard from "../components/SkeletonCard";
import { FaSearch, FaFilm, FaStar, FaTheaterMasks } from "react-icons/fa";
import Filter from "../components/Filter";
import { genreSearch } from "../utils/genreSearch";
import { useTheme } from "../contexts/ThemeContext";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY || "b9b1fc3f"; // OMDB API key from environment

const Home = ({ addToWatchlist }) => {
  const { isDarkMode } = useTheme();
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("Batman"); // Default search term
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchMode, setSearchMode] = useState("title"); // "title" or "genre"
  const [currentGenre, setCurrentGenre] = useState(null);

  useEffect(() => {
    fetchMovies(query);
  }, [query]);

  // ✅ Movie search function
  const fetchMovies = async (searchQuery) => {
    setLoading(true);
    setError(null);
    
    try {
      let response;
      let searchResults = [];

      if (searchMode === "genre") {
        // Use genre search utility
        console.log("🎭 Starting genre search for:", searchQuery);
        const genreResults = await genreSearch(searchQuery, API_KEY);
        console.log("🎬 Genre search results:", genreResults);
        
        if (genreResults.movies && genreResults.movies.length > 0) {
          searchResults = genreResults.movies;
          setCurrentGenre(genreResults.detectedGenre || searchQuery);
          console.log("✅ Genre search successful, found", searchResults.length, "movies");
        } else {
          console.log("⚠️ Genre search failed, falling back to regular search");
          // Fallback to regular search if genre search fails
          response = await axios.get(`https://www.omdbapi.com/?s=${searchQuery}&apikey=${API_KEY}`);
          if (response.data.Response === "True") {
            searchResults = response.data.Search;
            console.log("✅ Fallback search successful");
          }
        }
      } else {
        // Regular title search
        response = await axios.get(`https://www.omdbapi.com/?s=${searchQuery}&apikey=${API_KEY}`);
        if (response.data.Response === "True") {
          searchResults = response.data.Search;
          setCurrentGenre(null);
        }
      }
      
      if (searchResults.length > 0) {
        setMovies(searchResults);
        setFilteredMovies(searchResults);
        setError(null); // Clear any previous errors
      } else if (response && response.data.Error === "Invalid API key!") {
        setError("OMDB API key is invalid or expired. Please check your API key configuration.");
        setMovies([]);
        setFilteredMovies([]);
      } else if (response && response.data.Error === "Request limit reached!") {
        setError("API request limit reached. Please try again later or upgrade your API plan.");
        setMovies([]);
        setFilteredMovies([]);
      } else {
        setError(response?.data?.Error || "No movies found");
        setMovies([]);
        setFilteredMovies([]);
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
      console.error("Error details:", {
        message: err.message,
        status: err.response?.status,
        statusText: err.response?.statusText,
        data: err.response?.data
      });
      
      if (err.response?.status === 401) {
        setError("OMDB API key is invalid or expired. Please check your API key configuration.");
      }
      // else if (err.response?.status === 429) {
      //   setError("Too many requests. Please wait a moment and try again.");
      // } 
      else if (!navigator.onLine) {
        setError("No internet connection. Please check your network and try again.");
      } else {
        setError("Failed to fetch movies. Please try again later.");
      }
      setMovies([]);
      setFilteredMovies([]);
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center">
        <div className={`absolute inset-0 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20'
            : 'bg-gradient-to-br from-blue-100/40 via-purple-100/40 to-pink-100/40'
        }`}></div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <FaFilm className={`text-4xl animate-pulse ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`} />
              <h1 className="text-5xl md:text-6xl font-bold theme-gradient-text">
                Discover Movies
              </h1>
              <FaStar className={`text-4xl animate-bounce ${
                isDarkMode ? 'text-yellow-400' : 'text-yellow-500'
              }`} />
            </div>
            
            <p className={`text-xl max-w-2xl mx-auto ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Explore thousands of movies, watch trailers, and build your perfect watchlist
            </p>

            {/* Enhanced Search Bar with Mode Toggle */}
            <div className="max-w-2xl mx-auto mt-8">
              {/* Search Mode Toggle */}
              <div className="flex justify-center mb-4">
                <div className={`backdrop-blur-xl border rounded-xl p-1 flex ${
                  isDarkMode 
                    ? 'bg-black/40 border-white/10' 
                    : 'bg-white/40 border-black/10'
                }`}>
                  <button
                    onClick={() => setSearchMode("title")}
                    className={`px-6 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
                      searchMode === "title" 
                        ? "bg-blue-600 text-white" 
                        : `${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`
                    }`}
                  >
                    <FaSearch size={16} />
                    <span>Title Search</span>
                  </button>
                  <button
                    onClick={() => setSearchMode("genre")}
                    className={`px-6 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
                      searchMode === "genre" 
                        ? "bg-purple-600 text-white" 
                        : `${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`
                    }`}
                  >
                    <FaTheaterMasks size={16} />
                    <span>Genre Search</span>
                  </button>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className={`relative backdrop-blur-xl border rounded-2xl p-2 flex items-center space-x-3 ${
                  isDarkMode 
                    ? 'bg-black/40 border-white/10' 
                    : 'bg-white/40 border-black/10'
                }`}>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder={
                        searchMode === "genre" 
                          ? "Search by genre (action, comedy, drama) or movie title to find similar movies..."
                          : "Search for movies, actors, directors..."
                      }
                      className={`w-full bg-transparent px-6 py-4 text-lg outline-none ${
                        isDarkMode 
                          ? 'text-white placeholder-gray-400' 
                          : 'text-black placeholder-gray-500'
                      }`}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && fetchMovies(query)}
                    />
                  </div>
                  <button
                    onClick={() => fetchMovies(query)}
                    disabled={loading}
                    className={`p-4 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 group ${
                      searchMode === "genre"
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {searchMode === "genre" ? (
                      <FaTheaterMasks size={20} className={`${loading ? 'animate-spin' : 'group-hover:rotate-12'} transition-transform duration-300`} />
                    ) : (
                      <FaSearch size={20} className={`${loading ? 'animate-spin' : 'group-hover:rotate-12'} transition-transform duration-300`} />
                    )}
                  </button>
                </div>
              </div>

              {/* Search Mode Info */}
              <div className="mt-3 text-center">
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {searchMode === "genre" ? (
                    <>
                      <FaTheaterMasks className="inline mr-1" />
                      Genre mode: Find movies of the same genre/type
                    </>
                  ) : (
                    <>
                      <FaSearch className="inline mr-1" />
                      Title mode: Search for specific movies
                    </>
                  )}
                </p>
              </div>

              {/* Current Genre Display */}
              {currentGenre && searchMode === "genre" && (
                <div className="mt-4 text-center">
                  <span className="inline-flex items-center px-4 py-2 bg-purple-600/20 border border-purple-500/30 text-purple-400 rounded-full text-sm">
                    <FaTheaterMasks className="mr-2" />
                    Showing {currentGenre} movies
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Filter Component - Only show when not loading and has movies */}
        {!loading && movies.length > 0 && (
          <div className="mb-8">
            <Filter movies={movies} setFilteredMovies={setFilteredMovies} />
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="space-y-8">
            <div className="flex justify-center py-8">
              <LoadingSpinner size="large" text="Searching for movies..." />
            </div>
            
            {/* Skeleton Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {[...Array(8)].map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          </div>
        )}

        {/* Error Messages */}
        {!loading && error && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto space-y-4">
              <div className="text-6xl">😔</div>
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-2xl">
                <h3 className="text-lg font-semibold mb-2">Oops! Something went wrong</h3>
                <p>{error}</p>
              </div>
              <button
                onClick={() => fetchMovies(query)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Movie List - Only show when not loading */}
        {!loading && (
          <MovieList movies={filteredMovies} addToWatchlist={addToWatchlist} />
        )}
      </div>
    </div>
  );
};

export default Home;
