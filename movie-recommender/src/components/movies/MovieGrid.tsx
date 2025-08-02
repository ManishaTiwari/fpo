'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, X } from 'lucide-react';
import { Movie, MovieFilters } from '@/types';
import { genres } from '@/data/movies';
import MovieCard from './MovieCard';

interface MovieGridProps {
  movies: Movie[];
  onRate: (movieId: string, rating: number) => void;
  onViewDetails: (movieId: string) => void;
}

export default function MovieGrid({ movies, onRate, onViewDetails }: MovieGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<MovieFilters>({});
  const [showFilters, setShowFilters] = useState(false);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      // Search filter
      if (searchQuery && !movie.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !movie.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !movie.director.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !movie.cast.some(actor => actor.toLowerCase().includes(searchQuery.toLowerCase()))) {
        return false;
      }

      // Genre filter
      if (filters.genre && !movie.genre.includes(filters.genre)) {
        return false;
      }

      // Year filter
      if (filters.year && movie.year !== filters.year) {
        return false;
      }

      // Rating filter
      if (filters.rating && movie.rating < filters.rating) {
        return false;
      }

      return true;
    });
  }, [movies, searchQuery, filters]);

  const handleFilterChange = (key: keyof MovieFilters, value: string | number | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const hasActiveFilters = searchQuery || Object.values(filters).some(value => value !== undefined);

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search movies, actors, directors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => setShowFilters(!showFilters)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
          </motion.button>

          {hasActiveFilters && (
            <motion.button
              onClick={clearFilters}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="text-red-500 hover:text-red-400 flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Clear All
            </motion.button>
          )}
        </div>

        {/* Filter Panel */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: showFilters ? 'auto' : 0, 
            opacity: showFilters ? 1 : 0 
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="card space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              {/* Genre Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Genre</label>
                <select
                  value={filters.genre || ''}
                  onChange={(e) => handleFilterChange('genre', e.target.value || undefined)}
                  className="input-field"
                >
                  <option value="">All Genres</option>
                  {genres.map(genre => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
              </div>

              {/* Year Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Year</label>
                <input
                  type="number"
                  placeholder="e.g. 2020"
                  min="1900"
                  max={new Date().getFullYear()}
                  value={filters.year || ''}
                  onChange={(e) => handleFilterChange('year', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="input-field"
                />
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium mb-2">Min Rating</label>
                <select
                  value={filters.rating || ''}
                  onChange={(e) => handleFilterChange('rating', e.target.value ? parseFloat(e.target.value) : undefined)}
                  className="input-field"
                >
                  <option value="">Any Rating</option>
                  <option value="7">7+ Stars</option>
                  <option value="8">8+ Stars</option>
                  <option value="9">9+ Stars</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400">
          Showing {filteredMovies.length} of {movies.length} movies
        </p>
      </div>

      {/* Movie Grid */}
      {filteredMovies.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredMovies.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <MovieCard
                movie={movie}
                onRate={onRate}
                onViewDetails={onViewDetails}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-gray-400 text-lg mb-4">No movies found</p>
          <p className="text-gray-500">Try adjusting your search or filters</p>
        </motion.div>
      )}
    </div>
  );
}