import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp, BookOpen, Star } from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const progressData = {
    creativityScore: 85,
    storiesWritten: 12,
    wordsWritten: 15000,
    improvements: [
      { area: 'Character Development', score: 90 },
      { area: 'Plot Structure', score: 75 },
      { area: 'Dialogue', score: 85 },
      { area: 'World Building', score: 80 }
    ]
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-xl shadow-lg"
        >
          <div className="flex items-center gap-3">
            <Star className="text-yellow-500" />
            <h3 className="text-lg font-semibold">Creativity Score</h3>
          </div>
          <p className="text-3xl font-bold mt-2">{progressData.creativityScore}%</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-xl shadow-lg"
        >
          <div className="flex items-center gap-3">
            <BookOpen className="text-purple-500" />
            <h3 className="text-lg font-semibold">Stories Written</h3>
          </div>
          <p className="text-3xl font-bold mt-2">{progressData.storiesWritten}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-xl shadow-lg"
        >
          <div className="flex items-center gap-3">
            <TrendingUp className="text-green-500" />
            <h3 className="text-lg font-semibold">Words Written</h3>
          </div>
          <p className="text-3xl font-bold mt-2">{progressData.wordsWritten.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-xl shadow-lg"
        >
          <div className="flex items-center gap-3">
            <BarChart2 className="text-blue-500" />
            <h3 className="text-lg font-semibold">Weekly Progress</h3>
          </div>
          <p className="text-3xl font-bold mt-2">+15%</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold mb-6">Skill Progress</h3>
          <div className="space-y-4">
            {progressData.improvements.map((skill, index) => (
              <div key={skill.area} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">{skill.area}</span>
                  <span className="font-medium">{skill.score}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.score}%` }}
                    transition={{ delay: index * 0.1 }}
                    className="h-full bg-purple-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { title: 'The Midnight Garden', date: '2 hours ago', type: 'story' },
              { title: 'Character Development Workshop', date: '1 day ago', type: 'exercise' },
              { title: 'Plot Twist Challenge', date: '3 days ago', type: 'challenge' },
              { title: 'World Building Exercise', date: '1 week ago', type: 'exercise' }
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <h4 className="font-medium">{activity.title}</h4>
                  <p className="text-sm text-gray-500">{activity.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  activity.type === 'story' 
                    ? 'bg-purple-100 text-purple-700'
                    : activity.type === 'exercise'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {activity.type}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};