'use client';

import { motion } from 'framer-motion';
import { Film, User, LogOut, Star, Home } from 'lucide-react';
import { User as UserType } from '@/types';

interface HeaderProps {
  user: UserType | null;
  onLogout: () => void;
  currentView: 'movies' | 'recommendations';
  onViewChange: (view: 'movies' | 'recommendations') => void;
}

export default function Header({ user, onLogout, currentView, onViewChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-red-600 rounded-lg">
              <Film className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">MovieRec</h1>
              <p className="text-xs text-gray-400">Discover Great Movies</p>
            </div>
          </motion.div>

          {/* Navigation - Only show when user is logged in */}
          {user && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden md:flex items-center space-x-4"
            >
              <motion.button
                onClick={() => onViewChange('movies')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'movies'
                    ? 'bg-red-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Home className="w-4 h-4" />
                Browse Movies
              </motion.button>

              <motion.button
                onClick={() => onViewChange('recommendations')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'recommendations'
                    ? 'bg-red-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Star className="w-4 h-4" />
                Recommendations
              </motion.button>
            </motion.nav>
          )}

          {/* User Menu */}
          {user ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4"
            >
              {/* Mobile Navigation */}
              <div className="md:hidden flex items-center space-x-2">
                <motion.button
                  onClick={() => onViewChange('movies')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-lg transition-colors ${
                    currentView === 'movies'
                      ? 'bg-red-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <Home className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={() => onViewChange('recommendations')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-lg transition-colors ${
                    currentView === 'recommendations'
                      ? 'bg-red-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <Star className="w-5 h-5" />
                </motion.button>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-8 h-8 bg-gray-700 rounded-full">
                  <User className="w-4 h-4 text-gray-300" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-white">{user.username}</p>
                  <p className="text-xs text-gray-400">
                    {Object.keys(user.ratings).length} ratings
                  </p>
                </div>
              </div>

              {/* Logout Button */}
              <motion.button
                onClick={onLogout}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:block">Logout</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-gray-400"
            >
              Welcome to MovieRec
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}