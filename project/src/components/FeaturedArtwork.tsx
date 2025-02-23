import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Heart, MessageCircle, Share2 } from 'lucide-react';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  readTime: string;
}

interface Artwork {
  id: string;
  title: string;
  artist: string;
  image: string;
  description: string;
  likes: number;
  views: number;
  category: string;
  relatedArticles: Article[];
}

const featuredArtworks: Artwork[] = [
  {
    id: '1',
    title: 'Digital Dreams: AI-Enhanced Creativity',
    artist: 'Sarah Chen',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4',
    description: 'A groundbreaking digital artwork that explores the harmonious fusion of human creativity and artificial intelligence. Using cutting-edge AI tools combined with traditional digital painting techniques, Sarah Chen creates a dreamlike landscape where technology and nature intertwine. The piece features ethereal floating islands, bioluminescent flora, and abstract geometric patterns that seem to pulse with digital energy.',
    likes: 1240,
    views: 5600,
    category: 'Digital Art',
    relatedArticles: [
      {
        id: 'a1',
        title: 'The Revolution of AI in Digital Art',
        excerpt: 'Discover how artificial intelligence is transforming the digital art landscape, enabling artists to push creative boundaries and explore new realms of possibility. From neural networks to generative adversarial networks (GANs), learn about the tools shaping the future of digital creativity.',
        image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8',
        author: 'Alex Rivera',
        readTime: '5 min'
      },
      {
        id: 'a2',
        title: 'Bridging Traditional and Digital Art',
        excerpt: 'Modern artists are revolutionizing the art world by seamlessly blending classical techniques with digital tools. This article explores how artists like Sarah Chen incorporate traditional art principles into their digital workflows.',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f',
        author: 'Maria Wong',
        readTime: '7 min'
      },
      {
        id: 'a3',
        title: 'The Future of Digital Art Galleries',
        excerpt: 'Virtual reality and augmented reality are creating new ways to experience digital art. Explore how technology is transforming art exhibitions and creating immersive experiences for viewers worldwide.',
        image: 'https://images.unsplash.com/photo-1573152958734-1922c188fba3',
        author: 'David Park',
        readTime: '6 min'
      },
      {
        id: 'a4',
        title: 'Digital Art Tools and Techniques',
        excerpt: 'A comprehensive guide to the latest digital art tools and techniques. From Procreate to Adobe Creative Suite, discover how modern artists are utilizing technology to create stunning artwork.',
        image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d',
        author: 'Emily Chen',
        readTime: '8 min'
      }
    ]
  }
];

export const FeaturedArtwork: React.FC = () => {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [localLikes, setLocalLikes] = useState(featuredArtworks[0].likes);

  const handleArtworkClick = (artwork: Artwork) => {
    setSelectedArtwork(artwork);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLocalLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="relative">
      {/* Featured Artwork Display */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">Featured Artwork</h2>
        <div className="relative overflow-hidden rounded-xl">
          <motion.div
            className="cursor-pointer group"
            onClick={() => handleArtworkClick(featuredArtworks[0])}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={featuredArtworks[0].image}
              alt={featuredArtworks[0].title}
              className="w-full h-[400px] object-cover rounded-xl"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
              <h3 className="text-2xl font-bold mb-2">{featuredArtworks[0].title}</h3>
              <p className="text-sm">by {featuredArtworks[0].artist}</p>
              <p className="text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                Click to explore related articles →
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedArtwork(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full my-8"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative">
                <button
                  onClick={() => setSelectedArtwork(null)}
                  className="absolute right-4 top-4 z-10 bg-white/80 dark:bg-gray-800/80 p-2 rounded-full hover:bg-white dark:hover:bg-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <img
                  src={selectedArtwork.image}
                  alt={selectedArtwork.title}
                  className="w-full h-[400px] object-cover rounded-t-xl"
                />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {selectedArtwork.title}
                      </h2>
                      <p className="text-purple-600 dark:text-purple-400 mt-1">
                        by {selectedArtwork.artist}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={handleLike}
                        className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors ${
                          isLiked ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                      </button>
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="prose dark:prose-invert max-w-none mb-6">
                    <p className="text-gray-600 dark:text-gray-300">
                      {selectedArtwork.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mb-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-8">
                      <div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">Likes</span>
                        <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{localLikes}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">Views</span>
                        <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{selectedArtwork.views}</p>
                      </div>
                    </div>
                    <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full text-sm font-medium">
                      {selectedArtwork.category}
                    </span>
                  </div>

                  <div className="border-t dark:border-gray-700 pt-6">
                    <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-gray-100">
                      Explore Related Articles
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {selectedArtwork.relatedArticles.map(article => (
                        <motion.div
                          key={article.id}
                          className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                          whileHover={{ scale: 1.02 }}
                        >
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-4">
                            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">
                              {article.title}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                              {article.excerpt}
                            </p>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-purple-600 dark:text-purple-400">{article.author}</span>
                              <span className="text-gray-500 dark:text-gray-400">{article.readTime} read</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeaturedArtwork;
