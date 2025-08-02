'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  Star, 
  Clock, 
  Calendar, 
  Users, 
  Camera,
  Heart,
  HeartOff
} from 'lucide-react';
import { Movie } from '@/types';

interface MovieDetailsProps {
  movie: Movie;
  isOpen: boolean;
  onClose: () => void;
  onRate: (movieId: string, rating: number) => void;
}

export default function MovieDetails({ movie, isOpen, onClose, onRate }: MovieDetailsProps) {
  const [userRating, setUserRating] = useState(movie.userRating || 0);
  const [isWatchlist, setIsWatchlist] = useState(false);

  const handleStarClick = (rating: number) => {
    setUserRating(rating);
    onRate(movie.id, rating);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className="bg-gray-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Hero Section */}
        <div className="relative">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-80 object-cover rounded-t-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent rounded-t-xl" />
          
          {/* Movie Info Overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-start gap-6">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-32 h-48 object-cover rounded-lg shadow-lg hidden sm:block"
              />
              
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {movie.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold">{movie.rating}/10</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>{movie.year}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>{formatDuration(movie.duration)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {movie.genre.map((g) => (
                    <span
                      key={g}
                      className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Description */}
          <section>
            <h3 className="text-xl font-bold mb-3">Plot</h3>
            <p className="text-gray-300 leading-relaxed">{movie.description}</p>
          </section>

          {/* Cast & Crew */}
          <section>
            <h3 className="text-xl font-bold mb-4">Cast & Crew</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Camera className="w-5 h-5 text-red-500" />
                  <h4 className="font-semibold">Director</h4>
                </div>
                <p className="text-gray-300">{movie.director}</p>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-red-500" />
                  <h4 className="font-semibold">Cast</h4>
                </div>
                <div className="space-y-1">
                  {movie.cast.map((actor, index) => (
                    <p key={index} className="text-gray-300">{actor}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Rating Section */}
          <section>
            <h3 className="text-xl font-bold mb-4">Rate This Movie</h3>
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-300">Your Rating:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      onClick={() => handleStarClick(star)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= userRating
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-500'
                        } hover:text-yellow-400 transition-colors`}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>
              
              {userRating > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-green-400 font-semibold"
                >
                  Thanks for rating! Your rating: {userRating}/5 stars
                </motion.div>
              )}
            </div>
          </section>

          {/* Actions */}
          <section>
            <div className="flex flex-wrap gap-4">
              <motion.button
                onClick={() => setIsWatchlist(!isWatchlist)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                  isWatchlist
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
              >
                {isWatchlist ? (
                  <>
                    <Heart className="w-5 h-5 fill-current" />
                    In Watchlist
                  </>
                ) : (
                  <>
                    <HeartOff className="w-5 h-5" />
                    Add to Watchlist
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary px-6 py-3"
                onClick={onClose}
              >
                Close
              </motion.button>
            </div>
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
}