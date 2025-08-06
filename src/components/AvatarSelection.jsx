import { motion } from 'framer-motion';

const AvatarSelection = ({ onAvatarSelect, onBackToHome }) => {
  const avatars = [
    {
      name: "Luna",
      personality: "Sweet & Caring",
      description: "A gentle soul who loves to listen and support you through anything",
      emoji: "🌙"
    },
    {
      name: "Aria",
      personality: "Energetic & Fun",
      description: "Always up for an adventure and loves to make you laugh",
      emoji: "⭐"
    },
    {
      name: "Nova",
      personality: "Intellectual & Wise",
      description: "Deep conversations and philosophical discussions are her specialty",
      emoji: "❄️"
    },
    {
      name: "Zara",
      personality: "Mysterious & Alluring",
      description: "Enigmatic and captivating, she keeps you guessing",
      emoji: "🌹"
    },
    {
      name: "Kai",
      personality: "Adventurous & Bold",
      description: "Fearless and always ready for the next challenge",
      emoji: "⚡"
    },
    {
      name: "Maya",
      personality: "Creative & Artistic",
      description: "Inspires creativity and sees beauty in everything",
      emoji: "🎨"
    }
  ];

  return (
    <div className="h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            Who would you like to talk to?
          </h1>
          <p className="text-lg text-purple-200 font-light max-w-2xl mx-auto">
            Choose your perfect AI companion. Each has a unique personality and style of conversation.
          </p>
        </motion.div>

        {/* Avatar Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {avatars.map((avatar, index) => (
            <motion.div
              key={avatar.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(236, 72, 153, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="group cursor-pointer"
              onClick={() => onAvatarSelect(avatar)}
            >
              <div className="relative bg-gradient-to-br from-pink-500 to-purple-600 p-5 rounded-2xl shadow-2xl border border-pink-400 border-opacity-30 backdrop-blur-sm transition-all duration-300 group-hover:shadow-pink-500/25">
                {/* Avatar Icon */}
                <div className="text-center mb-3">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 backdrop-blur-md border border-white/30">
                    <span className="text-2xl">{avatar.emoji}</span>
                  </div>
                </div>

                {/* Avatar Info */}
                <div className="text-center">
                  <h3 className="text-white font-bold text-lg mb-1">{avatar.name}</h3>
                  <p className="text-white/90 font-medium mb-2 text-sm">{avatar.personality}</p>
                  <p className="text-white/80 text-xs leading-relaxed">{avatar.description}</p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Selection Indicator */}
                <div className="absolute top-3 right-3 w-2 h-2 bg-white/30 rounded-full group-hover:bg-white/60 transition-colors duration-300"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Back Button */}
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-200 group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            <span className="font-medium">Back to Home</span>
          </button>

          {/* Center Text */}
          <div className="text-center">
            <p className="text-white/60 text-sm font-medium">
              Select an Avatar
            </p>
          </div>

          {/* Explore More */}
          <div className="text-white/60 text-sm font-medium">
            Explore More...
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AvatarSelection; 