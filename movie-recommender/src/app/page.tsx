'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';

import { User, Movie } from '@/types';
import { mockMovies } from '@/data/movies';

// Components
import Header from '@/components/layout/Header';
import LoginForm from '@/components/auth/LoginForm';
import RegisterForm from '@/components/auth/RegisterForm';
import MovieGrid from '@/components/movies/MovieGrid';
import MovieDetails from '@/components/movies/MovieDetails';
import RecommendationEngine from '@/components/recommendations/RecommendationEngine';

type AuthView = 'login' | 'register';
type AppView = 'movies' | 'recommendations';

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);
  const [movies, setMovies] = useState<Movie[]>(mockMovies);
  const [authView, setAuthView] = useState<AuthView>('login');
  const [currentView, setCurrentView] = useState<AppView>('movies');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('movieRec_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        // Update movies with user ratings
        setMovies(prev => prev.map(movie => ({
          ...movie,
          userRating: userData.ratings[movie.id] || undefined
        })));
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    }
    setIsLoading(false);
  }, []);

  // Save user data to localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('movieRec_user', JSON.stringify(user));
    }
  }, [user]);

  const handleLogin = (email: string, password: string) => {
    // In a real app, this would authenticate with a backend
    // For demo purposes, we'll create a mock user or load existing one
    const savedUser = localStorage.getItem('movieRec_user');
    
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      if (userData.email === email) {
        setUser(userData);
        // Update movies with user ratings
        setMovies(prev => prev.map(movie => ({
          ...movie,
          userRating: userData.ratings[movie.id] || undefined
        })));
        return;
      }
    }

    // Create new user for demo (normally would validate credentials)
    const newUser: User = {
      id: uuidv4(),
      email,
      username: email.split('@')[0],
      preferences: [],
      favoriteGenres: ['Action', 'Drama'], // Default genres
      ratings: {}
    };

    setUser(newUser);
  };

  const handleRegister = (
    email: string, 
    password: string, 
    username: string, 
    favoriteGenres: string[]
  ) => {
    // In a real app, this would register with a backend
    const newUser: User = {
      id: uuidv4(),
      email,
      username,
      preferences: [],
      favoriteGenres,
      ratings: {}
    };

    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('movieRec_user');
    setCurrentView('movies');
    // Reset movie ratings
    setMovies(mockMovies);
  };

  const handleRate = (movieId: string, rating: number) => {
    if (!user) return;

    // Update user ratings
    const updatedUser = {
      ...user,
      ratings: {
        ...user.ratings,
        [movieId]: rating
      }
    };
    setUser(updatedUser);

    // Update movie with user rating
    setMovies(prev => prev.map(movie => 
      movie.id === movieId 
        ? { ...movie, userRating: rating }
        : movie
    ));

    // Update selected movie if it's the one being rated
    if (selectedMovie && selectedMovie.id === movieId) {
      setSelectedMovie({ ...selectedMovie, userRating: rating });
    }
  };

  const handleViewDetails = (movieId: string) => {
    const movie = movies.find(m => m.id === movieId);
    if (movie) {
      setSelectedMovie(movie);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <Header
        user={user}
        onLogout={handleLogout}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {!user ? (
            // Authentication Views
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              {authView === 'login' ? (
                <LoginForm
                  onLogin={handleLogin}
                  onSwitchToRegister={() => setAuthView('register')}
                />
              ) : (
                <RegisterForm
                  onRegister={handleRegister}
                  onSwitchToLogin={() => setAuthView('login')}
                />
              )}
            </motion.div>
          ) : (
            // Authenticated Views
            <motion.div
              key="app"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {currentView === 'movies' ? (
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                  >
                    <h2 className="text-3xl font-bold text-gradient mb-2">
                      Discover Movies
                    </h2>
                    <p className="text-gray-400">
                      Browse our collection of great movies and rate the ones you've watched
                    </p>
                  </motion.div>

                  <MovieGrid
                    movies={movies}
                    onRate={handleRate}
                    onViewDetails={handleViewDetails}
                  />
                </div>
              ) : (
                <RecommendationEngine
                  movies={movies}
                  user={user}
                  onRate={handleRate}
                  onViewDetails={handleViewDetails}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Movie Details Modal */}
      <AnimatePresence>
        {selectedMovie && (
          <MovieDetails
            movie={selectedMovie}
            isOpen={!!selectedMovie}
            onClose={() => setSelectedMovie(null)}
            onRate={handleRate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
