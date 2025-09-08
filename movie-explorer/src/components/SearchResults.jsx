import React from 'react';
import { Search, AlertCircle, Heart } from 'lucide-react';
import MovieCard from './MovieCard';

const SearchResults = ({
    movies,
    loading,
    error,
    hasSearched,
    query,
    onMovieClick,
    onToggleFavorite,
    favorites
}) => {
    const isFavorite = (movie) => {
        return favorites.some(fav => fav.imdbID === movie.imdbID);
    };

    // Loading State
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-2 border-purple-500 border-t-transparent mb-4"></div>
                <p className="text-gray-300">Searching for movies...</p>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className="text-center py-16">
                <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Oops! Something went wrong</h3>
                <p className="text-gray-400 max-w-md mx-auto">
                    {error}
                </p>
            </div>
        );
    }

    // No Search Yet
    if (!hasSearched) {
        return (
            <div className="text-center py-16">
                <Search className="w-24 h-24 text-gray-400 mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-white mb-4">Discover Amazing Movies</h2>
                <p className="text-gray-400 max-w-md mx-auto mb-8">
                    Search for any movie title to explore detailed information, watch trailers, and add your favorites to your personal collection.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl mx-auto text-sm">
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
                        <Search className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                        <p className="text-gray-300">Search by title</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
                        <Heart className="w-6 h-6 text-red-400 mx-auto mb-2" />
                        <p className="text-gray-300">Save favorites</p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 sm:col-span-2 lg:col-span-1">
                        <AlertCircle className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                        <p className="text-gray-300">View details & trailers</p>
                    </div>
                </div>
            </div>
        );
    }

    // No Results
    if (movies.length === 0) {
        return (
            <div className="text-center py-16">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No movies found</h3>
                <p className="text-gray-400 max-w-md mx-auto">
                    We couldn't find any movies matching "{query}". Try searching with different keywords or check your spelling.
                </p>
            </div>
        );
    }

    // Results
    return (
        <div className="space-y-6">
            <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold text-white mb-2">Search Results</h2>
                <p className="text-gray-400">
                    Found {movies.length} movie{movies.length !== 1 ? 's' : ''} for "{query}"
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {movies.map((movie) => (
                    <MovieCard
                        key={movie.imdbID}
                        movie={movie}
                        onMovieClick={onMovieClick}
                        onToggleFavorite={onToggleFavorite}
                        isFavorite={isFavorite(movie)}
                    />
                ))}
            </div>
        </div>
    );
};

export default SearchResults;