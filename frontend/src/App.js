import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import ParticleBackground from "./components/ParticleBackground";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home";
import WatchlistPage from "./pages/WatchListPage";
import NotFound from "./pages/NotFound";

const App = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const storedWatchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(storedWatchlist);
  }, []);

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (movie) => {
    if (!watchlist.some((m) => m.imdbID === movie.imdbID)) {
      const updatedWatchlist = [...watchlist, movie];
      setWatchlist(updatedWatchlist);
      console.log("Movie added to watchlist:", movie.Title);
      
      // Show visual feedback
      alert(`"${movie.Title}" has been added to your watchlist!`);
    } else {
      console.log("Movie already in watchlist:", movie.Title);
      alert(`"${movie.Title}" is already in your watchlist!`);
    }
  };
  

  const removeFromWatchlist = (imdbID) => {
    setWatchlist(watchlist.filter((movie) => movie.imdbID !== imdbID));
    console.log("Movie removed from watchlist");
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="relative min-h-screen">
          <ParticleBackground />
          <div className="relative z-10">
            <Navbar />
            <AnimatePresence mode="wait">
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <PageTransition>
                      <Home addToWatchlist={addToWatchlist} />
                    </PageTransition>
                  } 
                />
                <Route 
                  path="/watchlist" 
                  element={
                    <PageTransition>
                      <WatchlistPage watchlist={watchlist} removeFromWatchlist={removeFromWatchlist} />
                    </PageTransition>
                  } 
                />
                <Route 
                  path="*" 
                  element={
                    <PageTransition>
                      <NotFound />
                    </PageTransition>
                  } 
                />
              </Routes>
            </AnimatePresence>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;



