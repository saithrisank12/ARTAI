import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, Heart, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const SignInPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interests, setInterests] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, interests: interests.split(',').map(i => i.trim()) }),
      });

      const data = await response.json();
      if (response.ok) {
        alert('User registered successfully!');
        console.log('User:', data.user);
        navigate('/dashboard'); // Redirect to dashboard after successful sign in
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while signing up.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-deep-blue via-deep-tan/20 to-deep-bronze/20 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-deep-blue/40 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-full max-w-md relative border border-deep-tan/10"
      >
        <Link
          to=".."
          className="absolute left-4 top-4 p-2 text-muted-bronze hover:text-deep-copper transition-colors"
        >
          <X className="w-5 h-5" />
        </Link>

        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-deep-bronze to-deep-copper bg-clip-text text-transparent">
          Welcome to Artai
        </h1>
        
        <form onSubmit={handleSignIn} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-deep-tan mb-2">
              Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-bronze" />
              <input
                id="name"
                type="text"
                required
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-deep-blue/40 border border-deep-tan/20 rounded-lg text-deep-tan placeholder-deep-tan/50 focus:outline-none focus:ring-2 focus:ring-deep-copper focus:border-transparent transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-deep-tan mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-bronze" />
              <input
                id="email"
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-deep-blue/40 border border-deep-tan/20 rounded-lg text-deep-tan placeholder-deep-tan/50 focus:outline-none focus:ring-2 focus:ring-deep-copper focus:border-transparent transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="interests" className="block text-sm font-medium text-deep-tan mb-2">
              Interests
            </label>
            <div className="relative">
              <Heart className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-bronze" />
              <input
                id="interests"
                type="text"
                required
                placeholder="Art, Photography, Digital Art"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-deep-blue/40 border border-deep-tan/20 rounded-lg text-deep-tan placeholder-deep-tan/50 focus:outline-none focus:ring-2 focus:ring-deep-copper focus:border-transparent transition-colors"
              />
              <p className="mt-1 text-sm text-deep-tan/60">
                Separate interests with commas
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 bg-gradient-to-r from-deep-bronze to-deep-copper text-deep-tan rounded-lg font-medium ${
              isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:from-muted-bronze hover:to-muted-copper'
            } transition-all focus:outline-none focus:ring-2 focus:ring-deep-copper focus:ring-offset-2 focus:ring-offset-deep-blue`}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-deep-tan/60">
            Don't have an account?{' '}
            <Link 
              to="/signup"
              className="text-deep-copper hover:text-muted-copper font-medium"
            >
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignInPage;