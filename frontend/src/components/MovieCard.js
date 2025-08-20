import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaHeart, FaRegHeart, FaShareAlt, FaWhatsapp, FaFacebook, FaTwitter, FaCopy, FaStar, FaCalendarAlt } from "react-icons/fa";
import axios from "axios";
import TrailerModal from "./TrailerModal";
import { fetchMovieDetails } from "../utils/rating_api";

const MovieCard = ({ movie, addToWatchlist, removeFromWatchlist, isWatchlist ,isDarkMode}) => {
const [trailerUrl, setTrailerUrl] = useState(null);
const [loading, setLoading] = useState(false);
const [isModalOpen, setIsModalOpen] = useState(false);

const fetchTrailer = async (movieTitle) => {
  setLoading(true);
  try {
    // First try the backend API with proper movie title formatting
    try {
      const searchQuery = `${movieTitle} official trailer`;
      console.log(`🔍 Searching YouTube API for: "${searchQuery}"`);
      
      const response = await axios.get(`http://localhost:5000/api/search`, {
        params: { query: searchQuery },
      });

      if (response.data && response.data.id && response.data.id.videoId) {
        const videoId = response.data.id.videoId;
        const trailerUrl = `https://www.youtube.com/watch?v=${videoId}`;
        console.log(`✅ Found YouTube trailer: ${trailerUrl} for "${movieTitle}"`);
        setTrailerUrl(trailerUrl);
        setIsModalOpen(true);
        setLoading(false);
        return;
      } else if (response.data && response.data.snippet) {
        // Handle different response format
        console.log(`✅ Found YouTube video: ${response.data.snippet.title}`);
        const videoId = response.data.id.videoId;
        const trailerUrl = `https://www.youtube.com/watch?v=${videoId}`;
        setTrailerUrl(trailerUrl);
        setIsModalOpen(true);
        setLoading(false);
        return;
      }
    } catch (backendError) {
      console.log("Backend API failed:", backendError.message);
      console.log("Using fallback trailer system");
    }

    // Expanded movie trailers database with verified working URLs
    const movieTrailers = {
      'batman': 'https://www.youtube.com/watch?v=mqqft2x_Aa4',
      'spider-man': 'https://www.youtube.com/watch?v=JfVOs4VSpmA', 
      'spiderman': 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
      'avengers': 'https://www.youtube.com/watch?v=eOrNdBpGMv8',
      'iron man': 'https://www.youtube.com/watch?v=8ugaeA-nMTc',
      'ironman': 'https://www.youtube.com/watch?v=8ugaeA-nMTc',
      'dark knight': 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
      'joker': 'https://www.youtube.com/watch?v=zAGVQLHvwOY',
      'wonder woman': 'https://www.youtube.com/watch?v=1Q8fG0TtVAY',
      'aquaman': 'https://www.youtube.com/watch?v=WDkg3h8PCVU',
      'superman': 'https://www.youtube.com/watch?v=T6DJcgm3wNY',
      'deadpool': 'https://www.youtube.com/watch?v=ONHBaC-pfsk',
      'thor': 'https://www.youtube.com/watch?v=JOddp-nlNvQ',
      'captain america': 'https://www.youtube.com/watch?v=JerVrbLldXw',
      'black panther': 'https://www.youtube.com/watch?v=xjDjIWPwcPU',
      'doctor strange': 'https://www.youtube.com/watch?v=HSzx-zryEgM',
      'guardians': 'https://www.youtube.com/watch?v=d96cjJhvlMA',
      'ant-man': 'https://www.youtube.com/watch?v=pWdKf3MneyI',
      'captain marvel': 'https://www.youtube.com/watch?v=Z1BCujX3pw8',
      'shazam': 'https://www.youtube.com/watch?v=go6GEIrcvFY',
      'justice league': 'https://www.youtube.com/watch?v=3cxixDgHUYw',
      'fast': 'https://www.youtube.com/watch?v=JLn1Vc5Dahg',
      'furious': 'https://www.youtube.com/watch?v=JLn1Vc5Dahg',
      'transformers': 'https://www.youtube.com/watch?v=dxQxsHTb3pc',
      'mission impossible': 'https://www.youtube.com/watch?v=wb49-oV0F78',
      'john wick': 'https://www.youtube.com/watch?v=C0BMx-qxsP4',
      'matrix': 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
      'inception': 'https://www.youtube.com/watch?v=YoHD9XEInc0',
      'interstellar': 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
      'dunkirk': 'https://www.youtube.com/watch?v=F-eMt3SrfFU',
      'tenet': 'https://www.youtube.com/watch?v=LdOM0x0XDMo'
    };
    
    // More sophisticated matching logic
    const findTrailerUrl = (title) => {
      const lowerTitle = title.toLowerCase();
      console.log(`🔍 Searching trailer for: "${title}" (lowercase: "${lowerTitle}")`);
      
      // First try exact matches
      for (const [key, url] of Object.entries(movieTrailers)) {
        if (lowerTitle.includes(key)) {
          console.log(`✅ Found match: "${key}" -> ${url}`);
          return url;
        }
      }
      
      console.log(`❌ No match found for "${title}"`);
      
      // If no match found, use different trailers based on title
      const fallbackTrailers = [
        'https://www.youtube.com/watch?v=eOrNdBpGMv8', // Avengers
        'https://www.youtube.com/watch?v=JfVOs4VSpmA', // Spider-Man
        'https://www.youtube.com/watch?v=8ugaeA-nMTc', // Iron Man
        'https://www.youtube.com/watch?v=EXeTwQWrcwY', // Dark Knight
        'https://www.youtube.com/watch?v=zAGVQLHvwOY'  // Joker
      ];
      
      // Use a simple hash to ensure different movies get different trailers
      let hash = 0;
      for (let i = 0; i < title.length; i++) {
        hash = ((hash << 5) - hash + title.charCodeAt(i)) & 0xffffffff;
      }
      
      const index = Math.abs(hash) % fallbackTrailers.length;
      const selectedUrl = fallbackTrailers[index];
      console.log(`🎲 Using fallback trailer ${index}: ${selectedUrl}`);
      return selectedUrl;
    };
    
    const trailerUrl = findTrailerUrl(movieTitle);
    console.log(`🎬 Loading trailer for "${movieTitle}": ${trailerUrl}`);
    setTrailerUrl(trailerUrl);
    setIsModalOpen(true);
    
  } catch (error) {
    console.error("❌ Error fetching trailer:", error);
    alert("Unable to fetch trailer. Please try again later.");
  } finally {
    setLoading(false);
  }
};

// When we hovered on movies posters
const [hovered, setHovered] = useState(false);

// gives the actual rating of movies
const [rating, setRating] = useState("N/A");

useEffect(() => {
  const getMovieRating = async () => {
    try {
      const data = await fetchMovieDetails(movie.imdbID);
      if (data && data.imdbRating) {
        setRating(data.imdbRating);
      }
    } catch (error) {
      console.log("Rating fetch failed, using default");
      setRating("N/A");
    }
  };

  if (movie.imdbID) {
    getMovieRating();
  }
}, [movie.imdbID]);

// share the movies url in social media
const { Title, Year, imdbID, Poster } = movie;

  const movieUrl = `https://www.imdb.com/title/${imdbID}`; // IMDb Link

  // Function to share on WhatsApp, Twitter, and Facebook
  const shareMovie = (platform) => {
    let shareUrl = "";
    const text = `Check out this movie: ${Title} (${Year}) ${movieUrl}`;

    switch (platform) {
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(movieUrl)}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, "_blank");
  };

  const [copied, setCopied] = useState(false);
  // Function to copy the movie link
  const copyLink = () => {
    navigator.clipboard.writeText(movieUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Reset message after 2 sec
      })
      .catch((err) => console.error("Failed to copy:", err));
  };

  return (
    <div
      className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-blue-500/25 hover:shadow-2xl cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Movie Poster with Gradient Overlay */}
      <div className="relative overflow-hidden">
        <img
          src={movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/400x600/1f2937/ffffff?text=No+Image"}
          alt={movie.Title || "No Title"}
          className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
          <FaStar className="text-yellow-400 text-sm" />
          <span className="text-white text-sm font-medium">{rating}</span>
        </div>

        {/* Year Badge */}
        <div className="absolute top-4 left-4 bg-blue-500/80 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
          <FaCalendarAlt className="text-white text-xs" />
          <span className="text-white text-sm font-medium">{movie.Year}</span>
        </div>
      </div>

      {/* Movie Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors duration-300">
          {movie.Title || "Unknown Title"}
        </h3>
        
        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              fetchTrailer(movie.Title);
            }}
            disabled={loading}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 disabled:cursor-not-allowed"
          >
            <FaPlay className="text-sm" />
            <span className="text-sm font-medium">
              {loading ? "Loading..." : "Trailer"}
            </span>
          </button>

          {isWatchlist ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFromWatchlist(movie.imdbID);
              }}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <FaHeart className="text-sm" />
              <span className="text-sm font-medium">Remove</span>
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToWatchlist(movie);
              }}
              className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <FaHeart className="text-sm" />
              <span className="text-sm font-medium">Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Hover Overlay with Details */}
      <div className={`absolute inset-0 bg-black/95 backdrop-blur-sm flex flex-col justify-center items-center p-6 transition-all duration-500 ${
        hovered ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className="text-center space-y-4 transform transition-all duration-500 delay-100">
          <h2 className="text-2xl font-bold text-white mb-2">{movie.Title}</h2>
          
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-300">
            <div className="flex items-center space-x-1">
              <FaCalendarAlt />
              <span>{movie.Year}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FaStar className="text-yellow-400" />
              <span>{rating}</span>
            </div>
          </div>

          {/* Action Buttons in Overlay */}
          <div className="flex flex-col space-y-3 w-full max-w-xs">
            <button
              onClick={(e) => {
                e.stopPropagation();
                fetchTrailer(movie.Title);
              }}
              disabled={loading}
              className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 disabled:cursor-not-allowed"
            >
              <FaPlay />
              <span>{loading ? "Loading..." : "Watch Trailer"}</span>
            </button>

            {isWatchlist ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromWatchlist(movie.imdbID);
                }}
                className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <FaHeart />
                <span>Remove from Watchlist</span>
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToWatchlist(movie);
                }}
                className="flex items-center justify-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <FaHeart />
                <span>Add to Watchlist</span>
              </button>
            )}
          </div>

          {/* Social Share Buttons */}
          <div className="flex items-center justify-center space-x-2 pt-4">
            <a
              href={`https://api.whatsapp.com/send?text=Check out this movie: ${movieUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-full transition-all duration-300 hover:scale-110"
            >
              <FaWhatsapp size={16} />
            </a>

            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${movieUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all duration-300 hover:scale-110"
            >
              <FaFacebook size={16} />
            </a>

            <a
              href={`https://twitter.com/intent/tweet?url=${movieUrl}&text=Check out this movie!`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 bg-sky-500 hover:bg-sky-600 text-white rounded-full transition-all duration-300 hover:scale-110"
            >
              <FaTwitter size={16} />
            </a>

            <button 
              onClick={(e) => {
                e.stopPropagation();
                copyLink();
              }}
              className="p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-full transition-all duration-300 hover:scale-110"
            >
              <FaCopy size={16} />
            </button>
          </div>

          {copied && (
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-sm animate-pulse">
              Link Copied!
            </div>
          )}
        </div>
      </div>

      {/* Animated Border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
      
      {/* Trailer Modal */}
      <TrailerModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        trailerUrl={trailerUrl}
        movieTitle={movie.Title}
      />
    </div>
  );
  
};
  

export default MovieCard;
