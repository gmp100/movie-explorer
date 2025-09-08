import React, { useState, useEffect } from "react";
import {
  X,
  Star,
  Calendar,
  Clock,
  Heart,
  Play,
  Users,
  Award,
} from "lucide-react";
import { getMovieDetails } from "../utils/omdb.js";

const MovieDetails = ({ movie, onClose, onToggleFavorite, isFavorite }) => {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const details = await getMovieDetails(movie.imdbID);
        setMovieDetails(details);
      } catch (err) {
        setError("Failed to load movie details");
        console.error("Error fetching movie details:", err);
      } finally {
        setLoading(false);
      }
    };

    if (movie?.imdbID) {
      fetchMovieDetails();
    }
  }, [movie?.imdbID]);

  if (!movie) return null;

  //Loading State
  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
        <div className="flex items-center text-gray-300">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent"></div>
          <span className="ml-3">Loading details...</span>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
        <div className="text-red-400">{error}</div>
      </div>
    );
  }

  // OMDb fields
  const posterUrl =
    movieDetails?.Poster && movieDetails.Poster !== "N/A"
      ? movieDetails.Poster
      : null;
  const releaseYear = movieDetails?.Year || "N/A";
  const rating = movieDetails?.imdbRating || "N/A";
  const votes = movieDetails?.imdbVotes || "N/A";
  const runtime = movieDetails?.Runtime || null;
  const genres = movieDetails?.Genre ? movieDetails.Genre.split(",") : [];
  const actors = movieDetails?.Actors ? movieDetails.Actors.split(",") : [];
  const plot = movieDetails?.Plot || "No overview available.";

  const handleFavoriteClick = () => {
    onToggleFavorite(movie);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="relative bg-gray-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/*  Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black/70 transition-all duration-200"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Hero Section */}
          <div className="relative h-64 md:h-80 bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
            <Play className="w-16 h-16 text-white opacity-30" />
          </div>

          {/* Movie Info */}
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Poster */}
              <div className="flex-shrink-0 mx-auto md:mx-0">
                <div className="w-48 md:w-56 aspect-[2/3] rounded-2xl overflow-hidden shadow-xl">
                  {posterUrl ? (
                    <img
                      src={posterUrl}
                      alt={movieDetails?.Title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                      <Play className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 md:mb-0">
                    {movieDetails?.Title}
                  </h1>

                  {/* Favorite Button */}
                  <button
                    onClick={handleFavoriteClick}
                    className={`self-center md:self-start p-3 rounded-full transition-all duration-200 ${
                      isFavorite
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    <Heart
                      className={`w-6 h-6 ${isFavorite ? "fill-current" : ""}`}
                    />
                  </button>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6 text-gray-300">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{rating}</span>
                    <span className="text-gray-400">({votes})</span>
                  </div>

                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{releaseYear}</span>
                  </div>

                  {runtime && (
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{runtime}</span>
                    </div>
                  )}
                </div>

                {/* Genres */}
                {genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
                    {genres.map((genre) => (
                      <span
                        key={genre}
                        className="px-3 py-1 bg-purple-600/30 text-purple-200 rounded-full text-sm border border-purple-500/30"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                )}

                {/*  Overview */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center justify-center md:justify-start">
                    <Award className="w-5 h-5 mr-2" />
                    Overview
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{plot}</p>
                </div>

                {/* Cast */}
                {actors.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3 flex items-center justify-center md:justify-start">
                      <Users className="w-5 h-5 mr-2" />
                      Cast
                    </h3>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      {actors.slice(0, 6).map((actor, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-600/30 text-blue-200 rounded-full text-sm border border-blue-500/30"
                        >
                          {actor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
