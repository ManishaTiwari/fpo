'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Heart } from 'lucide-react';
import { Movie, User, Recommendation } from '@/types';
import MovieCard from '../movies/MovieCard';

interface RecommendationEngineProps {
  movies: Movie[];
  user: User;
  onRate: (movieId: string, rating: number) => void;
  onViewDetails: (movieId: string) => void;
}

export default function RecommendationEngine({ 
  movies, 
  user, 
  onRate, 
  onViewDetails 
}: RecommendationEngineProps) {
  
  const recommendations = useMemo(() => {
    const userRatings = user.ratings;
    const favoriteGenres = user.favoriteGenres;
    const ratedMovieIds = Object.keys(userRatings);
    
    // Filter out already rated movies
    const unratedMovies = movies.filter(movie => !ratedMovieIds.includes(movie.id));
    
    if (unratedMovies.length === 0) {
      return [];
    }

    // Calculate recommendations based on multiple factors
    const movieScores = unratedMovies.map(movie => {
      let score = 0;
      let reasons: string[] = [];

      // 1. Genre preference scoring (40% weight)
      const genreMatches = movie.genre.filter(g => favoriteGenres.includes(g));
      const genreScore = (genreMatches.length / favoriteGenres.length) * 40;
      score += genreScore;
      
      if (genreMatches.length > 0) {
        reasons.push(`Matches your favorite genres: ${genreMatches.join(', ')}`);
      }

      // 2. High rating bonus (30% weight)
      if (movie.rating >= 8.5) {
        score += 30;
        reasons.push('Critically acclaimed (8.5+ rating)');
      } else if (movie.rating >= 8.0) {
        score += 20;
        reasons.push('Highly rated (8.0+ rating)');
      }

      // 3. Similar movies you've rated highly (30% weight)
      const similarMovies = movies.filter(m => 
        ratedMovieIds.includes(m.id) && 
        userRatings[m.id] >= 4 &&
        m.genre.some(g => movie.genre.includes(g))
      );
      
      if (similarMovies.length > 0) {
        const similarityScore = Math.min(similarMovies.length * 10, 30);
        score += similarityScore;
        reasons.push(`Similar to movies you've rated highly`);
      }

      // 4. Director/cast bonus (bonus points)
      const highlyRatedMoviesByUser = movies.filter(m => 
        ratedMovieIds.includes(m.id) && userRatings[m.id] >= 4
      );
      
      const favoriteDirectors = highlyRatedMoviesByUser.map(m => m.director);
      const favoriteCast = highlyRatedMoviesByUser.flatMap(m => m.cast);
      
      if (favoriteDirectors.includes(movie.director)) {
        score += 15;
        reasons.push(`From director ${movie.director}`);
      }
      
      const castMatches = movie.cast.filter(actor => favoriteCast.includes(actor));
      if (castMatches.length > 0) {
        score += castMatches.length * 5;
        reasons.push(`Features ${castMatches[0]}${castMatches.length > 1 ? ' and others' : ''}`);
      }

      return {
        movie,
        score,
        reason: reasons.length > 0 
          ? reasons.slice(0, 2).join(' • ')
          : 'Popular choice'
      };
    });

    // Sort by score and return top recommendations
    return movieScores
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map(({ movie, score, reason }) => ({
        movie,
        score,
        reason
      }));
  }, [movies, user]);

  const hasRatings = Object.keys(user.ratings).length > 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-gradient mb-4">
          Recommended For You
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          {hasRatings 
            ? `Based on your ${Object.keys(user.ratings).length} ratings and favorite genres`
            : 'Based on your favorite genres - rate some movies for better recommendations!'
          }
        </p>
      </motion.div>

      {/* Recommendation Categories */}
      {recommendations.length > 0 ? (
        <div className="space-y-8">
          {/* Top Picks */}
          <section>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-red-600 rounded-full">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Top Picks</h3>
                <p className="text-gray-400 text-sm">Our best recommendations for you</p>
              </div>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recommendations.slice(0, 4).map((rec, index) => (
                <motion.div
                  key={rec.movie.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <MovieCard
                    movie={rec.movie}
                    onRate={onRate}
                    onViewDetails={onViewDetails}
                  />
                  <div className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                    {Math.round(rec.score)}% match
                  </div>
                  <div className="mt-2 p-2 bg-gray-800 rounded text-xs text-gray-300">
                    <Zap className="w-3 h-3 inline mr-1" />
                    {rec.reason}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* More Recommendations */}
          {recommendations.length > 4 && (
            <section>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="flex items-center justify-center w-10 h-10 bg-orange-600 rounded-full">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">You Might Also Like</h3>
                  <p className="text-gray-400 text-sm">More great movies based on your taste</p>
                </div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recommendations.slice(4).map((rec, index) => (
                  <motion.div
                    key={rec.movie.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (index + 4) * 0.1 }}
                    className="relative"
                  >
                    <MovieCard
                      movie={rec.movie}
                      onRate={onRate}
                      onViewDetails={onViewDetails}
                    />
                    <div className="mt-2 p-2 bg-gray-800 rounded text-xs text-gray-300">
                      <Zap className="w-3 h-3 inline mr-1" />
                      {rec.reason}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="max-w-md mx-auto">
            <Target className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-300 mb-2">
              No More Recommendations
            </h3>
            <p className="text-gray-400 mb-4">
              You've rated all available movies in your favorite genres! 
              Try browsing other genres or check back later for new additions.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}