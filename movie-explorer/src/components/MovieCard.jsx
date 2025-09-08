import React from 'react';
import { Star, Heart, Calendar, Play } from 'lucide-react';

const MovieCard = ({ movie, onMovieClick, onToggleFavorite, isFavorite }) => {
  const posterUrl = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;
  const releaseYear = movie.Year || "N/A";
  const rating = movie.imdbRating || "N/A";
  const votes = movie.imdbVotes || null;

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(movie);
  };

  return (
    <div 
      className="group relative bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
      onClick={() => onMovieClick(movie)}
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.Title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
            <Play className="w-16 h-16 text-gray-400" />
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Play className="w-12 h-12 text-white" />
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
            isFavorite 
              ? 'bg-red-500/80 text-white hover:bg-red-600/80' 
              : 'bg-black/40 text-white hover:bg-black/60'
          }`}
        >
          <Heart 
            className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} 
          />
        </button>

        {/* Rating Badge */}
        {rating !== "N/A" && (
          <div className="absolute top-3 left-3 flex items-center space-x-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-white text-xs font-medium">{rating}</span>
          </div>
        )}
      </div>

      {/* Movie Info */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors duration-200">
          {movie.Title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-300">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{releaseYear}</span>
          </div>
          
          {votes && (
            <span className="text-gray-400">
              {votes}
            </span>
          )}
        </div>

        {/* Overview / Plot */}
        {movie.Plot && (
          <p className="text-gray-400 text-sm mt-2 line-clamp-2">
            {movie.Plot}
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
