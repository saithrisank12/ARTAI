import React from 'react';
import { motion } from 'framer-motion';
import { Image, Music, Play } from 'lucide-react';
import type { Artwork } from '../types';

const artworks: Artwork[] = [
  {
    id: '1',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1579547621113-e4bb2a19bdd6',
    artist: 'Sarah Chen',
    title: 'Dreams of Tomorrow'
  },
  {
    id: '2',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1579547621234-78e7c4640238',
    artist: 'Michael Rivera',
    title: 'Urban Tales'
  }
];

export const ArtworkGallery: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-xl p-6 shadow-lg"
    >
      <h3 className="text-xl font-semibold mb-6">Featured Artworks</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {artworks.map((artwork) => (
          <motion.div
            key={artwork.id}
            whileHover={{ y: -5 }}
            className="relative group"
          >
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src={artwork.url}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="font-semibold">{artwork.title}</p>
              <p className="text-sm">by {artwork.artist}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};