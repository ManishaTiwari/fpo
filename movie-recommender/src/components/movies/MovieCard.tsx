'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Calendar, Eye } from 'lucide-react';
import { Movie } from '@/types';

interface MovieCardProps {
  movie: Movie;
  onRate: (movieId: string, rating: number) => void;
  onViewDetails: (movieId: string) => void;
}

export default function MovieCard({ movie, onRate, onViewDetails }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [userRating, setUserRating] = useState(movie.userRating || 0);
  const [isRating, setIsRating] = useState(false);

  const handleStarClick = (rating: number) => {
    setUserRating(rating);
    onRate(movie.id, rating);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-glow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-72 object-cover"
        />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center"
        >
          <motion.button
            onClick={() => onViewDetails(movie.id)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="btn-primary flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View Details
          </motion.button>
        </motion.div>

        <div className="absolute top-2 right-2 bg-black bg-opacity-70 rounded-full px-2 py-1 flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-white text-sm font-semibold">{movie.rating}</span>
        </div>

        <div className="absolute top-2 left-2 bg-red-600 rounded px-2 py-1">
          <span className="text-white text-xs font-semibold">{movie.year}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
          {movie.title}
        </h3>
        
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {movie.description}
        </p>

        <div className="flex items-center gap-4 text-gray-400 text-sm mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(movie.duration)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{movie.year}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {movie.genre.map((g) => (
            <span
              key={g}
              className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs"
            >
              {g}
            </span>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Your Rating:</span>
            <div 
              className="flex gap-1"
              onMouseEnter={() => setIsRating(true)}
              onMouseLeave={() => setIsRating(false)}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  onClick={() => handleStarClick(star)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-1"
                >
                  <Star
                    className={`w-4 h-4 ${
                      star <= userRating
                        ? 'text-yellow-500 fill-current'
                        : 'text-gray-500'
                    } hover:text-yellow-400 transition-colors`}
                  />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}