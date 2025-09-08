import React, { useState, useCallback } from 'react';
import { searchMovies } from './utils/omdb.js';
import { useLocalStorage } from './hooks/useLocalStorage';
import Navigation from './components/Navigation';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import MovieDetails from './components/MovieDetails';
import Favorites from './components/Favorites';

function App() {
  const [currentView, setCurrentView] = useState('search');
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useLocalStorage('movieFavorites', []);

  const handleSearch = useCallback(async (query) => {
    if (!query.trim()) {
      setMovies([]);
      setHasSearched(false);
      setSearchQuery('');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSearchQuery(query);

      const results = await searchMovies(query);
      setMovies(results || []);

      setHasSearched(true);

      // Switch to search view if not already there
      if (currentView !== 'search') {
        setCurrentView('search');
      }
    } catch (err) {
      setError(err.message || 'Failed to search movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [currentView]);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseDetails = () => {
    setSelectedMovie(null);
  };

  const handleToggleFavorite = (movie) => {
    setFavorites(prevFavorites => {
      const isAlreadyFavorite = prevFavorites.some(fav => fav.imdbID === movie.imdbID);

      if (isAlreadyFavorite) {
        return prevFavorites.filter(fav => fav.imdbID !== movie.imdbID);
      } else {
        return [...prevFavorites, movie];
      }
    });
  };
  const handleClearFavorites = () => {
    if (window.confirm('Are you sure you want to remove all favorites?')) {
      setFavorites([]);
    }
  };

  const isFavorite = (movie) => {
    return favorites.some(fav => fav.imdbID === movie.imdbID);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      <div className="container mx-auto px-4 py-8">
        <Navigation
          currentView={currentView}
          onViewChange={setCurrentView}
          favoritesCount={favorites.length}
        />

        {currentView === 'search' && (
          <>
            <SearchBar onSearch={handleSearch} isLoading={loading} />
            <SearchResults
              movies={movies}
              loading={loading}
              error={error}
              hasSearched={hasSearched}
              query={searchQuery}
              onMovieClick={handleMovieClick}
              onToggleFavorite={handleToggleFavorite}
              favorites={favorites}
            />
          </>
        )}

        {currentView === 'favorites' && (
          <Favorites
            favorites={favorites}
            onMovieClick={handleMovieClick}
            onToggleFavorite={handleToggleFavorite}
            onClearFavorites={handleClearFavorites}
          />
        )}

        {selectedMovie && (
          <MovieDetails
            movie={selectedMovie}
            onClose={handleCloseDetails}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={isFavorite(selectedMovie)}
          />
        )}
      </div>
    </div>
  );
}

export default App;