import React, { useState } from 'react';
import { motion } from 'framer-motion';

const users = [
  { id: 1, name: 'Aadit Kumar', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=AK', points: 1250, problems: 23, badges: ['Urban Renewal', 'Green City'], rank: 1 },
  { id: 2, name: 'Priya Patel', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=PP', points: 1200, problems: 20, badges: ['Guardian Angel', 'Community Hero'], rank: 2 },
  { id: 3, name: 'Rajesh Singh', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=RS', points: 1150, problems: 18, badges: ['Green City', 'Urban Renewal'], rank: 3 },
  { id: 4, name: 'Hadef Builder', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=HB', points: 1100, problems: 16, badges: ['Community Hero'], rank: 4 },
  { id: 5, name: 'Avisa Kumar', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=AK', points: 1050, problems: 15, badges: ['Urban Renewal'], rank: 5 },
  { id: 6, name: 'Dr. Anya Sharma', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=AS', points: 1000, problems: 14, badges: ['Green City'], rank: 6 },
  { id: 7, name: 'Ankita Sharma', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=AS', points: 950, problems: 13, badges: ['Urban Renewal'], rank: 7 },
  { id: 8, name: 'Rahul Gupta', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=RG', points: 900, problems: 12, badges: ['Community Hero'], rank: 8 },
  { id: 9, name: 'Sana Khan', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=SK', points: 850, problems: 11, badges: ['Guardian Angel'], rank: 9 },
  { id: 10, name: 'Vikram Yadav', imageUrl: 'https://placehold.co/100x100/A0E7E5/fff?text=VY', points: 800, problems: 10, badges: ['Urban Renewal'], rank: 10 },
];

const challenges = [
  { id: 1, title: 'Clean up local park', difficulty: 'Easy', status: 'Available' },
  { id: 2, title: 'Report broken streetlights', difficulty: 'Urgent', status: 'Available' },
  { id: 3, title: 'Organize community garden', difficulty: 'Medium', status: 'Available' },
  { id: 4, title: 'Lead a recycling drive', difficulty: 'Hard', status: 'Available' },
];

const difficultyColors = {
  'Urgent': 'bg-red-500',
  'Easy': 'bg-green-500',
  'Medium': 'bg-yellow-500',
  'Hard': 'bg-blue-500',
};

function BadgeIcon({ badge }) {
  let icon, color;
  switch (badge) {
    case 'Urban Renewal':
      icon = '🏡';
      color = 'text-blue-500';
      break;
    case 'Green City':
      icon = '🌳';
      color = 'text-green-500';
      break;
    case 'Community Hero':
      icon = '💪';
      color = 'text-yellow-500';
      break;
    case 'Guardian Angel':
      icon = '😇';
      color = 'text-purple-500';
      break;
    default:
      icon = '🏅';
      color = 'text-gray-500';
      break;
  }
  return <span className={`text-xl ${color}`}>{icon}</span>;
}

export default function CivicChampions() {
  const [currentUser] = useState(users[0]);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredChallenges = activeFilter === 'All' ? challenges : challenges.filter(c => c.difficulty === activeFilter);

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 border border-gray-200"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="text-center lg:text-left mb-6 lg:mb-0">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 leading-tight mb-2">
                Become a <span className="text-purple-600">Civic Hero</span>
              </h1>
              <p className="text-gray-600 text-lg sm:text-xl max-w-lg mx-auto lg:mx-0">
                Solve community problems, earn badges, and make your city better!
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="bg-yellow-100 text-yellow-800 p-4 rounded-xl flex flex-col items-center shadow-inner transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <span className="text-4xl">👑</span>
                <span className="font-semibold text-sm">Your Rank</span>
                <span className="text-xl font-bold mt-1">#42</span>
              </div>
              <div className="bg-purple-100 text-purple-800 p-4 rounded-xl flex flex-col items-center shadow-inner transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <span className="text-3xl font-bold">{currentUser.points}</span>
                <span className="text-sm font-semibold">Points</span>
              </div>
              <div className="bg-blue-100 text-blue-800 p-4 rounded-xl flex flex-col items-center shadow-inner transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <span className="text-3xl font-bold">{currentUser.problems}</span>
                <span className="text-sm font-semibold">Solved</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Available Challenges Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold mb-4 text-purple-700">Available Challenges</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {['All', 'Urgent', 'Easy', 'Medium', 'Hard'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 transform hover:scale-105 hover:shadow-md
                    ${activeFilter === filter ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="space-y-4">
              {filteredChallenges.map(challenge => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between transform transition-all duration-300 hover:shadow-md hover:translate-x-1"
                >
                  <div>
                    <h3 className="text-lg font-semibold">{challenge.title}</h3>
                    <p className="text-sm text-gray-600">{challenge.status}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full text-white ${difficultyColors[challenge.difficulty]}`}>
                    {challenge.difficulty}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* User Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white rounded-3xl shadow-xl p-6 flex flex-col items-center justify-center"
          >
            <img
              src={currentUser.imageUrl}
              alt={currentUser.name}
              className="w-24 h-24 rounded-full mb-4 ring-4 ring-blue-300 ring-offset-2 transition-all duration-300 hover:scale-105"
            />
            <h2 className="text-2xl font-bold text-gray-800 mb-1">{currentUser.name}</h2>
            <p className="text-gray-500 mb-4">Community Hero</p>

            <div className="grid grid-cols-2 gap-4 w-full text-center">
              <div className="bg-purple-100 p-4 rounded-xl shadow-inner transform transition-all duration-300 hover:scale-105">
                <p className="text-xl font-bold text-purple-800">{currentUser.points}</p>
                <p className="text-sm text-purple-600">Total Points</p>
              </div>
              <div className="bg-green-100 p-4 rounded-xl shadow-inner transform transition-all duration-300 hover:scale-105">
                <p className="text-xl font-bold text-green-800">{currentUser.problems}</p>
                <p className="text-sm text-green-600">Problems Solved</p>
              </div>
            </div>

            <div className="mt-6 w-full">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Your Badges</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {currentUser.badges.map((badge, index) => (
                  <div key={index} className="bg-gray-200 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <BadgeIcon badge={badge} />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Leaderboard Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white rounded-3xl shadow-xl p-6"
        >
          <h2 className="text-2xl font-bold mb-6 text-orange-600">Leaderboard</h2>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hero</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Points</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Problems Solved</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Badges</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="transform transition-all duration-300 hover:bg-gray-100 hover:scale-[1.01]"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-bold">{user.rank}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img className="h-10 w-10 rounded-full" src={user.imageUrl} alt={user.name} />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.points}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{user.problems}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex gap-2">
                        {user.badges.map((badge, badgeIndex) => <BadgeIcon key={badgeIndex} badge={badge} />)}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
