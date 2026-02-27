import { motion } from 'motion/react';
import { Heart, Calendar, Sparkles, PartyPopper } from 'lucide-react';

export function Success() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Confetti effect with hearts */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-10%`,
          }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [0, Math.random() * 360],
            opacity: [1, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'linear',
          }}
        >
          {i % 4 === 0 ? '❤️' : i % 4 === 1 ? '💕' : i % 4 === 2 ? '🎉' : '✨'}
        </motion.div>
      ))}

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: 'spring', 
          duration: 0.8,
          delay: 0.2 
        }}
        className="max-w-3xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 z-10 text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mb-8"
        >
          <PartyPopper className="text-rose-500 mx-auto" size={100} />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-5xl md:text-7xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500"
        >
          You Said Yes! 🎉
        </motion.h1>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="space-y-6 mb-10"
        >
          <p className="text-2xl md:text-3xl text-gray-800">
            You've just made me the happiest person in the world!
          </p>
          
          <div className="flex items-center justify-center gap-3 text-gray-700">
            <Heart className="text-rose-500 fill-rose-500" size={28} />
            <p className="text-xl">
              I can't wait to create beautiful memories with you
            </p>
            <Heart className="text-rose-500 fill-rose-500" size={28} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-r from-rose-50 to-pink-50 p-8 rounded-2xl mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="text-purple-600" size={32} />
            <h2 className="text-2xl text-gray-800">Our First Date</h2>
          </div>
          <p className="text-xl text-gray-700 mb-2">
            I'll reach out to you soon to plan something special!
          </p>
          <p className="text-lg text-gray-600">
            A perfect place, perfect time, just for us ☕️🌹
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-center gap-2 text-purple-600">
            <Sparkles size={24} />
            <p className="text-xl italic">
              "The best is yet to come..."
            </p>
            <Sparkles size={24} />
          </div>
          
          <p className="text-gray-500 text-lg">
            Thank you for taking a chance on us ❤️
          </p>
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-8 text-6xl"
        >
          💖
        </motion.div>
      </motion.div>
    </div>
  );
}
