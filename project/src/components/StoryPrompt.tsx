import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PenTool, BookOpen } from 'lucide-react';

export const StoryPrompt: React.FC = () => {
  const prompts = [
    "Write about a character who discovers they can communicate with plants",
    "Create a story about a mysterious library that appears only at midnight",
    "Describe a world where art comes to life"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="text-purple-500" />
        <h3 className="text-xl font-semibold">AI Story Prompt</h3>
      </div>
      <div className="space-y-4">
        {prompts.map((prompt, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="p-4 border border-purple-100 rounded-lg cursor-pointer hover:bg-purple-50 transition-colors"
          >
            <p className="text-gray-700">{prompt}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};