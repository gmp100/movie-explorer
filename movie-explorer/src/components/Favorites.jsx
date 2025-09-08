import React from 'react';
import { Heart, Trash2 } from 'lucide-react';
import MovieCard from './MovieCard';

const Favorites = ({ favorites, onMovieClick, onToggleFavorite, onClearFavorites }) => {
    if (favorites.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="mb-6">
                    <Heart className="w-24 h-24 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">No Favorites Yet</h2>
                    <p className="text-gray-400 max-w-md mx-auto">
                        Start exploring movies and add them to your favorites by clicking the heart icon on any movie card.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                    <h2 className="text-3xl font-bold text-white mb-2">My Favorites</h2>
                    <p className="text-gray-400">
                        {favorites.length} movie{favorites.length !== 1 ? 's' : ''} in your collection
                    </p>
                </div>

                {favorites.length > 0 && (
                    <button
                        onClick={onClearFavorites}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-600/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-600/30 hover:text-red-300 transition-all duration-200"
                    >
                        <Trash2 className="w-4 h-4" />
                        <span>Clear All</span>
                    </button>
                )}
            </div>

            {/* Favorites Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {favorites.map((movie) => (
                    <MovieCard
                        key={movie.imdbID}
                        movie={movie}
                        onMovieClick={onMovieClick}
                        onToggleFavorite={onToggleFavorite}
                        isFavorite={true}
                    />

                ))}
            </div>
        </div>
    );
};

export default Favorites;