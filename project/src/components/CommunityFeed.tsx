import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Heart, Share2, BookOpen, X, Send } from 'lucide-react';

interface Story {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  content: string;
  excerpt: string;
  likes: number;
  comments: Comment[];
  image: string;
  tags: string[];
  createdAt: string;
  relatedArticles?: Article[];
}

interface Comment {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  likes: number;
  createdAt: string;
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  readTime: string;
}

export const CommunityFeed: React.FC = () => {
  const [stories, setStories] = useState<Story[]>([
    {
      id: '1',
      title: 'The Last Lighthouse',
      author: 'Emily Chen',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
      content: 'The lighthouse stood sentinel against the stormy sky, its beam cutting through the darkness like a blade of hope. As waves crashed against the rocky shore, the keeper maintained their vigilant watch, a guardian of safe passage in treacherous waters. This piece explores themes of solitude, duty, and the enduring human spirit in the face of nature\'s raw power.',
      excerpt: 'The lighthouse stood sentinel against the stormy sky, its beam cutting through the darkness like a blade of hope...',
      likes: 234,
      comments: [
        {
          id: 'c1',
          author: 'Alex Rivera',
          authorAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36',
          content: 'The way you captured the contrast between light and darkness is breathtaking. The technical execution is flawless!',
          likes: 12,
          createdAt: '2 hours ago'
        },
        {
          id: 'c2',
          author: 'Sarah Kim',
          authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
          content: 'This piece speaks to me on so many levels. The symbolism of hope and resilience is powerful.',
          likes: 8,
          createdAt: '1 hour ago'
        }
      ],
      image: 'https://images.unsplash.com/photo-1579547621113-e4bb2a19bdd6',
      tags: ['Digital Art', 'Landscape', 'Conceptual'],
      createdAt: '1 day ago',
      relatedArticles: [
        {
          id: 'a1',
          title: 'The Art of Digital Landscapes',
          excerpt: 'Explore the techniques behind creating compelling digital landscapes that tell a story.',
          image: 'https://images.unsplash.com/photo-1579547621234-78e7c4640238',
          author: 'David Park',
          readTime: '6 min'
        }
      ]
    },
    {
      id: '2',
      title: 'Whispers of the City',
      author: 'Marcus Rodriguez',
      authorAvatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e',
      content: 'The city speaks in a thousand voices, each street corner holding secrets waiting to be discovered. Through this series, I aimed to capture the essence of urban life - the constant motion, the hidden stories, and the beautiful chaos that makes our cities unique. Using a combination of traditional photography and digital manipulation, I\'ve tried to bring these whispers to life.',
      excerpt: 'The city speaks in a thousand voices, each street corner holding secrets waiting to be discovered...',
      likes: 189,
      comments: [
        {
          id: 'c3',
          author: 'Lisa Chen',
          authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
          content: 'The energy in this piece is incredible. I can almost hear the city sounds!',
          likes: 15,
          createdAt: '3 hours ago'
        }
      ],
      image: 'https://images.unsplash.com/photo-1579547621234-78e7c4640238',
      tags: ['Urban', 'Photography', 'Mixed Media'],
      createdAt: '2 days ago',
      relatedArticles: [
        {
          id: 'a2',
          title: 'Urban Photography Techniques',
          excerpt: 'Master the art of capturing city life through your lens with these professional tips.',
          image: 'https://images.unsplash.com/photo-1579547621113-e4bb2a19bdd6',
          author: 'Emma Wilson',
          readTime: '8 min'
        }
      ]
    }
  ]);

  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [newComment, setNewComment] = useState('');
  const [likedStories, setLikedStories] = useState<Set<string>>(new Set());
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());

  const handleLikeStory = (storyId: string) => {
    setStories(prevStories =>
      prevStories.map(story =>
        story.id === storyId
          ? {
              ...story,
              likes: likedStories.has(storyId) ? story.likes - 1 : story.likes + 1
            }
          : story
      )
    );
    setLikedStories(prev => {
      const newSet = new Set(prev);
      if (prev.has(storyId)) {
        newSet.delete(storyId);
      } else {
        newSet.add(storyId);
      }
      return newSet;
    });
  };

  const handleLikeComment = (storyId: string, commentId: string) => {
    setStories(prevStories =>
      prevStories.map(story =>
        story.id === storyId
          ? {
              ...story,
              comments: story.comments.map(comment =>
                comment.id === commentId
                  ? {
                      ...comment,
                      likes: likedComments.has(commentId) ? comment.likes - 1 : comment.likes + 1
                    }
                  : comment
              )
            }
          : story
      )
    );
    setLikedComments(prev => {
      const newSet = new Set(prev);
      if (prev.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };

  const handleAddComment = (storyId: string) => {
    if (!newComment.trim()) return;

    const newCommentObj: Comment = {
      id: `c${Date.now()}`,
      author: 'You',
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde',
      content: newComment,
      likes: 0,
      createdAt: 'Just now'
    };

    setStories(prevStories =>
      prevStories.map(story =>
        story.id === storyId
          ? {
              ...story,
              comments: [...story.comments, newCommentObj]
            }
          : story
      )
    );
    setNewComment('');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Community Stories</h2>
        <div className="space-x-4">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">Latest</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">Popular</button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg">Share Your Story</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={story.image}
              alt={story.title}
              className="w-full h-48 object-cover cursor-pointer"
              onClick={() => setSelectedStory(story)}
            />
            <div className="p-6">
              <div className="flex items-center mb-4">
                <img
                  src={story.authorAvatar}
                  alt={story.author}
                  className="w-10 h-10 rounded-full"
                />
                <div className="ml-3">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">{story.author}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{story.createdAt}</p>
                </div>
              </div>
              <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">{story.title}</h4>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{story.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleLikeStory(story.id)}
                    className={`flex items-center space-x-1 ${
                      likedStories.has(story.id) ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${likedStories.has(story.id) ? 'fill-current' : ''}`} />
                    <span>{story.likes}</span>
                  </button>
                  <button
                    onClick={() => setSelectedStory(story)}
                    className="flex items-center space-x-1 text-gray-500 dark:text-gray-400"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>{story.comments.length}</span>
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  {story.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Story Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedStory(null)}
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
                  onClick={() => setSelectedStory(null)}
                  className="absolute right-4 top-4 z-10 bg-white/80 dark:bg-gray-800/80 p-2 rounded-full hover:bg-white dark:hover:bg-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <img
                  src={selectedStory.image}
                  alt={selectedStory.title}
                  className="w-full h-[400px] object-cover rounded-t-xl"
                />

                <div className="p-6">
                  <div className="flex items-center mb-6">
                    <img
                      src={selectedStory.authorAvatar}
                      alt={selectedStory.author}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="ml-4">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                        {selectedStory.title}
                      </h2>
                      <p className="text-purple-600 dark:text-purple-400">
                        by {selectedStory.author} • {selectedStory.createdAt}
                      </p>
                    </div>
                  </div>

                  <div className="prose dark:prose-invert max-w-none mb-8">
                    <p className="text-gray-600 dark:text-gray-300">
                      {selectedStory.content}
                    </p>
                  </div>

                  {selectedStory.relatedArticles && (
                    <div className="mb-8">
                      <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-gray-100">
                        Related Articles
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedStory.relatedArticles.map(article => (
                          <div
                            key={article.id}
                            className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden"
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
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                                {article.excerpt}
                              </p>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-purple-600 dark:text-purple-400">
                                  {article.author}
                                </span>
                                <span className="text-gray-500 dark:text-gray-400">
                                  {article.readTime} read
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="border-t dark:border-gray-700 pt-6">
                    <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-gray-100">
                      Comments ({selectedStory.comments.length})
                    </h3>
                    
                    <div className="flex items-center mb-6">
                      <img
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
                        alt="Your avatar"
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1 ml-4">
                        <input
                          type="text"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Add a comment..."
                          className="w-full px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleAddComment(selectedStory.id);
                            }
                          }}
                        />
                      </div>
                      <button
                        onClick={() => handleAddComment(selectedStory.id)}
                        className="ml-2 p-2 text-purple-600 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-full"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {selectedStory.comments.map(comment => (
                        <div key={comment.id} className="flex items-start">
                          <img
                            src={comment.authorAvatar}
                            alt={comment.author}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="ml-4 flex-1">
                            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <span className="font-medium text-gray-900 dark:text-gray-100">
                                    {comment.author}
                                  </span>
                                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                                    {comment.createdAt}
                                  </span>
                                </div>
                                <button
                                  onClick={() => handleLikeComment(selectedStory.id, comment.id)}
                                  className={`flex items-center space-x-1 ${
                                    likedComments.has(comment.id) ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'
                                  }`}
                                >
                                  <Heart
                                    className={`w-4 h-4 ${likedComments.has(comment.id) ? 'fill-current' : ''}`}
                                  />
                                  <span className="text-sm">{comment.likes}</span>
                                </button>
                              </div>
                              <p className="text-gray-600 dark:text-gray-300">{comment.content}</p>
                            </div>
                          </div>
                        </div>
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