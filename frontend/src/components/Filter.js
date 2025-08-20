import React, { useState, useEffect } from "react";
import { FaFilter, FaCalendarAlt, FaStar, FaFilm, FaTheaterMasks } from "react-icons/fa";

const Filter = ({ movies, setFilteredMovies }) => {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("");

  // Generate years dynamically from movies
  const years = [...new Set(movies.map(movie => movie.Year))].sort((a, b) => b - a);
  
  // Predefined movie genres
  const genres = [
    { value: "action", label: "Action" },
    { value: "comedy", label: "Comedy" },
    { value: "thriller", label: "Thriller" },
    { value: "family", label: "Family" },
    { value: "horror", label: "Horror" },
    { value: "romantic", label: "Romantic" },
    { value: "inspire", label: "Inspirational" },
    { value: "animated", label: "Animated" },
    { value: "kids", label: "Kids" },
    { value: "drama", label: "Drama" },
    { value: "adventure", label: "Adventure" },
    { value: "sci-fi", label: "Sci-Fi" },
    { value: "fantasy", label: "Fantasy" },
    { value: "crime", label: "Crime" },
    { value: "mystery", label: "Mystery" }
  ];

  // Apply filters whenever filter criteria change
  useEffect(() => {
    let filtered = [...movies];

    // Filter by year
    if (selectedYear) {
      filtered = filtered.filter(movie => movie.Year === selectedYear);
    }

    // Filter by genre (check if movie title or genre contains the selected genre)
    if (selectedGenre) {
      filtered = filtered.filter(movie => {
        const title = movie.Title?.toLowerCase() || "";
        const genre = movie.Genre?.toLowerCase() || "";
        const type = movie.Type?.toLowerCase() || "";
        const plot = movie.Plot?.toLowerCase() || "";
        
        // Check if the selected genre appears in title, genre, type, or plot
        return title.includes(selectedGenre.toLowerCase()) ||
               genre.includes(selectedGenre.toLowerCase()) ||
               type.includes(selectedGenre.toLowerCase()) ||
               plot.includes(selectedGenre.toLowerCase());
      });
    }

    // Sort movies
    if (sortBy === "year-desc") {
      filtered.sort((a, b) => b.Year - a.Year);
    } else if (sortBy === "year-asc") {
      filtered.sort((a, b) => a.Year - b.Year);
    } else if (sortBy === "title") {
      filtered.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => (parseFloat(b.imdbRating) || 0) - (parseFloat(a.imdbRating) || 0));
    }

    setFilteredMovies(filtered);
  }, [selectedYear, selectedGenre, sortBy, movies, setFilteredMovies]);

  const clearFilters = () => {
    setSelectedYear("");
    setSelectedGenre("");
    setSortBy("");
  };

  return (
    <div className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-8">
      <div className="flex items-center space-x-2 mb-4">
        <FaFilter className="text-blue-400" />
        <h3 className="text-lg font-semibold text-white">Filter & Sort</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Year Filter */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-300">
            <FaCalendarAlt className="text-blue-400" />
            <span>Release Year</span>
          </label>
          <select
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all duration-300"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="">All Years</option>
            {years.map((year) => (
              <option key={year} value={year} className="bg-gray-800">
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Genre Filter */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-300">
            <FaTheaterMasks className="text-purple-400" />
            <span>Movie Genre</span>
          </label>
          <select
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre.value} value={genre.value} className="bg-gray-800">
                {genre.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-300">
            <FaStar className="text-yellow-400" />
            <span>Sort By</span>
          </label>
          <select
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Default</option>
            <option value="title" className="bg-gray-800">Title A-Z</option>
            <option value="year-desc" className="bg-gray-800">Newest First</option>
            <option value="year-asc" className="bg-gray-800">Oldest First</option>
            <option value="rating" className="bg-gray-800">Highest Rated</option>
          </select>
        </div>

        {/* Clear Filters */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-transparent">Actions</label>
          <button
            onClick={clearFilters}
            className="w-full px-4 py-2 bg-red-600/20 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-600/30 hover:border-red-500/50 transition-all duration-300"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {(selectedYear || selectedGenre || sortBy) && (
        <div className="mt-6 pt-4 border-t border-white/10">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-400 flex items-center space-x-1">
              <FaFilter className="text-xs" />
              <span>Active filters:</span>
            </span>
            {selectedYear && (
              <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-full text-sm flex items-center space-x-1">
                <FaCalendarAlt className="text-xs" />
                <span>Year: {selectedYear}</span>
              </span>
            )}
            {selectedGenre && (
              <span className="px-3 py-1 bg-purple-600/20 border border-purple-500/30 text-purple-400 rounded-full text-sm flex items-center space-x-1 capitalize">
                <FaTheaterMasks className="text-xs" />
                <span>Genre: {genres.find(g => g.value === selectedGenre)?.label}</span>
              </span>
            )}
            {sortBy && (
              <span className="px-3 py-1 bg-yellow-600/20 border border-yellow-500/30 text-yellow-400 rounded-full text-sm flex items-center space-x-1">
                <FaStar className="text-xs" />
                <span>Sort: {
                  sortBy === "year-desc" ? "Newest First" : 
                  sortBy === "year-asc" ? "Oldest First" : 
                  sortBy === "rating" ? "Highest Rated" : 
                  "Title A-Z"
                }</span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Filter;


