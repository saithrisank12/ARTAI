import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Pen, Palette, Sparkles, BookOpen, User, BarChart, Moon, Sun } from 'lucide-react';
import { StoryPrompt } from './components/StoryPrompt';
import { ArtworkGallery } from './components/ArtworkGallery';
import { UserDashboard } from './components/UserDashboard';
import { StoryEditor } from './components/StoryEditor';
import { CommunityFeed } from './components/CommunityFeed';
import ImageWritingPrompt from './components/ImageWritingPrompt';
import UserRegistration from './components/UserRegistration';
import SignInPage from './components/Signin';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import FeaturedArtwork from './components/FeaturedArtwork';

function MainContent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark' : ''}`}>
      <div className="bg-gradient-to-br from-deep-blue via-deep-tan/20 to-deep-bronze/20 min-h-screen">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 bg-navy-light/90 backdrop-blur-sm shadow-lg z-50 border-b border-deep-tan/10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-8">
                <Link 
                  to="/"
                  className="text-2xl font-bold bg-gradient-to-r from-deep-bronze to-deep-copper bg-clip-text text-transparent hover:from-deep-copper hover:to-deep-bronze transition-all"
                >
                  Artai
                </Link>
                <div className="hidden md:flex items-center gap-4">
                  <NavLink
                    to="/dashboard"
                    className={({ isActive }) => 
                      `px-3 py-2 transition-colors ${
                        isActive 
                          ? 'text-deep-copper font-medium' 
                          : 'text-white hover:text-deep-copper'
                      }`
                    }
                  >
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/write"
                    className={({ isActive }) => 
                      `px-3 py-2 transition-colors ${
                        isActive 
                          ? 'text-deep-copper font-medium' 
                          : 'text-white hover:text-deep-copper'
                      }`
                    }
                  >
                    Write
                  </NavLink>
                  <NavLink
                    to="/community"
                    className={({ isActive }) => 
                      `px-3 py-2 transition-colors ${
                        isActive 
                          ? 'text-deep-copper font-medium' 
                          : 'text-white hover:text-deep-copper'
                      }`
                    }
                  >
                    Community
                  </NavLink>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={toggleTheme}
                  className="p-2 text-white hover:text-deep-copper rounded-full transition-colors"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <Link
                  to="/signin"
                  className="px-4 py-2 text-deep-copper border border-deep-copper hover:bg-deep-copper/10 rounded-lg transition-colors"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="pt-16">
          <Routes>
            <Route path="/" element={
              <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
                <motion.div 
                  className="text-center mb-12 relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="absolute inset-0 bg-gradient-radial from-deep-copper/10 via-transparent to-transparent blur-3xl -z-10" />
                  <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-deep-bronze to-deep-copper bg-clip-text text-transparent drop-shadow-lg">
                    Where Art Meets Innovation
                  </h1>
                  <motion.p 
                    className="text-2xl font-medium max-w-3xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <span className="bg-gradient-to-r from-deep-tan to-deep-copper/90 bg-clip-text text-transparent">
                      Explore a world where creativity knows no bounds.
                    </span>
                    <br />
                    <span className="text-deep-tan text-xl mt-4 block">
                      Join our community of artists and innovators in crafting 
                      <span className="text-deep-copper font-semibold"> the future of digital art</span>.
                    </span>
                  </motion.p>
                </motion.div>
                <FeaturedArtwork />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                  >
                    <StoryPrompt />
                    <ImageWritingPrompt />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                  >
                    <ArtworkGallery />
                  </motion.div>
                </div>
              </div>
            } />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/write" element={<StoryEditor />} />
            <Route path="/community" element={<CommunityFeed />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<UserRegistration />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <MainContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;