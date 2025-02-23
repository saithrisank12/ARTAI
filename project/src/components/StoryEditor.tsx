import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image, Music, Play, Save, Eye, Send } from 'lucide-react';
import type { Artwork } from '../types';

export const StoryEditor: React.FC = () => {
  const [story, setStory] = useState('');
  const [title, setTitle] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<Artwork[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMediaUpload = async (type: 'image' | 'audio' | 'animation') => {
    const input = document.createElement('input');
    input.type = 'file';
    
    // Set accepted file types based on media type
    switch (type) {
      case 'image':
        input.accept = 'image/*';
        break;
      case 'audio':
        input.accept = 'audio/*';
        break;
      case 'animation':
        input.accept = 'video/*';
        break;
    }

    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        setIsLoading(true);
        setError(null);

        // Validate file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
          throw new Error('File size must be less than 10MB');
        }

        const newMedia: Artwork = {
          id: Date.now().toString(),
          type,
          url: URL.createObjectURL(file),
          artist: 'You',
          title: file.name
        };
        
        setSelectedMedia(prev => [...prev, newMedia]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to upload media');
        console.error('Media upload error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    input.click();
  };

  useEffect(() => {
    // Cleanup function to revoke object URLs
    const objectUrls = selectedMedia
      .filter(media => media.url.startsWith('blob:'))
      .map(media => media.url);

    return () => {
      objectUrls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [selectedMedia]);

  const renderMediaPreview = (media: Artwork) => {
    switch (media.type) {
      case 'image':
        return (
          <img 
            src={media.url} 
            alt={media.title}
            className="w-full h-48 object-cover rounded-lg"
          />
        );
      case 'audio':
        return (
          <audio 
            controls 
            className="w-full"
            src={media.url}
          />
        );
      case 'animation':
        return (
          <video 
            controls 
            className="w-full h-48 object-cover rounded-lg"
            src={media.url}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your story title..."
            className="w-full text-2xl font-bold mb-4 p-2 border-b border-gray-200 focus:border-purple-500 focus:outline-none"
          />
          <textarea
            value={story}
            onChange={(e) => setStory(e.target.value)}
            className="w-full h-96 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Begin your story here..."
          />
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Add Media</h3>
          <div className="flex gap-4">
            <button
              onClick={() => handleMediaUpload('image')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              <Image size={20} />
              Upload Image
            </button>
            <button
              onClick={() => handleMediaUpload('audio')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              <Music size={20} />
              Upload Audio
            </button>
            <button
              onClick={() => handleMediaUpload('animation')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              <Play size={20} />
              Upload Video
            </button>
          </div>

          {selectedMedia.length > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedMedia.map((media) => (
                <div key={media.id} className="relative">
                  {renderMediaPreview(media)}
                  <p className="mt-2 text-sm font-medium">{media.title}</p>
                </div>
              ))}
            </div>
          )}
          {isLoading && (
            <p className="text-gray-500 text-sm mt-4">Uploading media...</p>
          )}
          {error && (
            <p className="text-red-500 text-sm mt-4">{error}</p>
          )}
        </div>

        <div className="flex gap-4">
          <button className="flex-1 btn btn-primary flex items-center justify-center gap-2">
            <Save className="w-4 h-4" />
            Save Draft
          </button>
          <button 
            onClick={() => setShowPreview(!showPreview)}
            className="flex-1 btn btn-secondary flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            {showPreview ? 'Edit' : 'Preview'}
          </button>
          <button className="flex-1 btn btn-primary flex items-center justify-center gap-2">
            <Send className="w-4 h-4" />
            Publish
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold mb-4">AI Feedback</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-700">Strengths</h4>
              <ul className="list-disc list-inside text-green-600 mt-2">
                <li>Strong character development</li>
                <li>Engaging dialogue</li>
                <li>Clear story progression</li>
              </ul>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-700">Areas for Improvement</h4>
              <ul className="list-disc list-inside text-yellow-600 mt-2">
                <li>Consider adding more sensory details</li>
                <li>Opportunity for deeper world-building</li>
                <li>Pacing could be more dynamic</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Media Gallery</h3>
          <div className="grid grid-cols-2 gap-4">
            {selectedMedia.map((media) => (
              <motion.div
                key={media.id}
                whileHover={{ scale: 1.05 }}
                className="relative group"
              >
                {media.type === 'image' ? (
                  <img
                    src={media.url}
                    alt={media.title}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                    {media.type === 'audio' ? (
                      <Music className="w-8 h-8 text-gray-400" />
                    ) : (
                      <Play className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                )}
                <button
                  onClick={() => setSelectedMedia(selectedMedia.filter(m => m.id !== media.id))}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};