import axios from "axios";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY || "b9b1fc3f";

// Genre-based movie search utility
export class GenreMovieSearch {
  constructor() {
    this.genreKeywords = {
      action: ['action', 'adventure', 'superhero', 'fight', 'battle', 'war', 'spy', 'martial arts'],
      comedy: ['comedy', 'funny', 'humor', 'laugh', 'parody', 'satire', 'romantic comedy'],
      drama: ['drama', 'dramatic', 'emotional', 'family', 'biographical', 'historical'],
      horror: ['horror', 'scary', 'ghost', 'monster', 'zombie', 'supernatural', 'thriller'],
      romance: ['romance', 'romantic', 'love', 'relationship', 'wedding', 'dating'],
      thriller: ['thriller', 'suspense', 'mystery', 'crime', 'detective', 'psychological'],
      'sci-fi': ['science fiction', 'sci-fi', 'space', 'alien', 'future', 'technology', 'robot'],
      fantasy: ['fantasy', 'magic', 'wizard', 'dragon', 'medieval', 'mythology'],
      animation: ['animation', 'animated', 'cartoon', 'pixar', 'disney'],
      family: ['family', 'kids', 'children', 'disney', 'adventure'],
      documentary: ['documentary', 'biography', 'history', 'nature', 'science'],
      musical: ['musical', 'music', 'singing', 'dance', 'broadway'],
      western: ['western', 'cowboy', 'frontier', 'wild west'],
      crime: ['crime', 'gangster', 'mafia', 'heist', 'police', 'detective']
    };

    this.popularMoviesByGenre = {
      action: ['batman', 'avengers', 'mission impossible', 'fast furious', 'john wick', 'die hard', 'terminator', 'matrix'],
      comedy: ['hangover', 'superbad', 'anchorman', 'dumb dumber', 'meet parents', 'wedding crashers', 'step brothers'],
      drama: ['godfather', 'shawshank redemption', 'forrest gump', 'titanic', 'good will hunting', 'beautiful mind'],
      horror: ['exorcist', 'halloween', 'nightmare elm street', 'conjuring', 'insidious', 'saw', 'scream'],
      romance: ['titanic', 'notebook', 'casablanca', 'ghost', 'sleepless seattle', 'pretty woman', 'when harry met sally'],
      thriller: ['dark knight', 'inception', 'silence lambs', 'seven', 'shutter island', 'gone girl', 'zodiac'],
      'sci-fi': ['star wars', 'blade runner', 'alien', 'interstellar', 'back to future', 'et', 'close encounters'],
      fantasy: ['lord rings', 'harry potter', 'chronicles narnia', 'princess bride', 'labyrinth', 'never ending story'],
      animation: ['toy story', 'finding nemo', 'shrek', 'frozen', 'lion king', 'monsters inc', 'incredibles'],
      family: ['home alone', 'mrs doubtfire', 'jungle book', 'mary poppins', 'sound music', 'wizard oz'],
      musical: ['sound music', 'grease', 'chicago', 'moulin rouge', 'mamma mia', 'greatest showman'],
      western: ['good bad ugly', 'unforgiven', 'tombstone', 'true grit', 'magnificent seven', 'butch cassidy'],
      crime: ['goodfellas', 'scarface', 'casino', 'departed', 'heat', 'reservoir dogs', 'pulp fiction']
    };
  }

  // Detect genre from movie title or search query
  detectGenre(query) {
    const lowerQuery = query.toLowerCase();
    
    for (const [genre, keywords] of Object.entries(this.genreKeywords)) {
      for (const keyword of keywords) {
        if (lowerQuery.includes(keyword)) {
          return genre;
        }
      }
    }
    
    return null;
  }

  // Get movie details to determine its genre
  async getMovieGenre(movieTitle) {
    try {
      const response = await axios.get(`https://www.omdbapi.com/?t=${movieTitle}&apikey=${API_KEY}`);
      if (response.data && response.data.Genre) {
        const genres = response.data.Genre.toLowerCase().split(', ');
        
        // Map OMDB genres to our genre categories
        for (const genre of genres) {
          if (genre.includes('action')) return 'action';
          if (genre.includes('comedy')) return 'comedy';
          if (genre.includes('drama')) return 'drama';
          if (genre.includes('horror')) return 'horror';
          if (genre.includes('romance')) return 'romance';
          if (genre.includes('thriller')) return 'thriller';
          if (genre.includes('sci-fi') || genre.includes('science fiction')) return 'sci-fi';
          if (genre.includes('fantasy')) return 'fantasy';
          if (genre.includes('animation')) return 'animation';
          if (genre.includes('family')) return 'family';
          if (genre.includes('documentary')) return 'documentary';
          if (genre.includes('musical')) return 'musical';
          if (genre.includes('western')) return 'western';
          if (genre.includes('crime')) return 'crime';
        }
        
        return genres[0]; // Return first genre if no match
      }
    } catch (error) {
      console.log('Error getting movie genre:', error);
    }
    
    return null;
  }

  // Search for movies of the same genre
  async searchByGenre(genre, limit = 20) {
    const movies = [];
    const seenMovies = new Set();

    try {
      // First, search using genre keywords
      for (const keyword of this.genreKeywords[genre] || []) {
        try {
          const response = await axios.get(`https://www.omdbapi.com/?s=${keyword}&apikey=${API_KEY}`);
          if (response.data && response.data.Search) {
            for (const movie of response.data.Search) {
              if (!seenMovies.has(movie.imdbID) && movies.length < limit) {
                movies.push(movie);
                seenMovies.add(movie.imdbID);
              }
            }
          }
        } catch (error) {
          console.log(`Error searching with keyword ${keyword}:`, error);
        }
        
        if (movies.length >= limit) break;
      }

      // Then, search using popular movies from that genre
      if (movies.length < limit && this.popularMoviesByGenre[genre]) {
        for (const movieTitle of this.popularMoviesByGenre[genre]) {
          try {
            const response = await axios.get(`https://www.omdbapi.com/?s=${movieTitle}&apikey=${API_KEY}`);
            if (response.data && response.data.Search) {
              for (const movie of response.data.Search) {
                if (!seenMovies.has(movie.imdbID) && movies.length < limit) {
                  movies.push(movie);
                  seenMovies.add(movie.imdbID);
                }
              }
            }
          } catch (error) {
            console.log(`Error searching for ${movieTitle}:`, error);
          }
          
          if (movies.length >= limit) break;
        }
      }

    } catch (error) {
      console.error('Error in genre search:', error);
    }

    return movies;
  }

  // Main function: Search for movies similar to the input
  async findSimilarMovies(searchQuery, limit = 15) {
    console.log(`🎬 Finding movies similar to: "${searchQuery}"`);
    
    // First, try to detect genre from search query
    let detectedGenre = this.detectGenre(searchQuery);
    
    if (!detectedGenre) {
      // If no genre detected from query, try to get genre from the movie itself
      detectedGenre = await this.getMovieGenre(searchQuery);
    }

    if (detectedGenre) {
      console.log(`🎯 Detected genre: ${detectedGenre}`);
      const similarMovies = await this.searchByGenre(detectedGenre, limit);
      
      return {
        genre: detectedGenre,
        movies: similarMovies,
        searchType: 'genre-based'
      };
    } else {
      // Fallback: regular search
      console.log(`❓ No genre detected, performing regular search`);
      try {
        const response = await axios.get(`https://www.omdbapi.com/?s=${searchQuery}&apikey=${API_KEY}`);
        return {
          genre: 'mixed',
          movies: response.data.Search || [],
          searchType: 'title-based'
        };
      } catch (error) {
        return {
          genre: 'mixed',
          movies: [],
          searchType: 'error'
        };
      }
    }
  }

  // Get genre suggestions for UI
  getGenreSuggestions() {
    return Object.keys(this.genreKeywords).map(genre => ({
      value: genre,
      label: genre.charAt(0).toUpperCase() + genre.slice(1).replace('-', '-')
    }));
  }
}

// Export singleton instance and main function
const genreSearchInstance = new GenreMovieSearch();

export const genreSearch = async (searchQuery, apiKey) => {
  console.log(`🎬 Genre search called with: "${searchQuery}"`);
  
  const result = await genreSearchInstance.findSimilarMovies(searchQuery, 15);
  
  return {
    movies: result.movies,
    detectedGenre: result.genre,
    searchType: result.searchType
  };
};

export { genreSearchInstance };
