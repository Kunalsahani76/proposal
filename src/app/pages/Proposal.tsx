import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Coffee } from 'lucide-react';
import { useNavigate } from 'react-router';

export function Proposal() {
  const navigate = useNavigate();
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noClickCount, setNoClickCount] = useState(0);

  const noButtonTexts = [
    "No",
    "Are you sure?",
    "Really?",
    "Think again?",
    "Please? 🥺",
    "One more chance?"
  ];

  const handleNoClick = () => {
    setNoClickCount(prev => Math.min(prev + 1, noButtonTexts.length - 1));
    
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 100);
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const handleYesClick = () => {
    navigate('/success');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Floating hearts animation */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-rose-300 opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Heart size={Math.random() * 30 + 20} />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12 z-10"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-center mb-8"
        >
          <Heart className="text-rose-500 fill-rose-500 mx-auto" size={80} />
        </motion.div>

        <h1 className="text-4xl md:text-5xl text-center mb-8 text-gray-800">
          The Question I've Been
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
            Waiting to Ask
          </span>
        </h1>

        <div className="space-y-6 text-lg text-gray-700 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-start gap-3 bg-rose-50 p-4 rounded-xl"
          >
            <Heart className="text-rose-500 mt-1 flex-shrink-0" size={24} />
            <p>
              I've liked you for <span className="text-rose-600">so much longer</span> than you might realize. Every time we talked, every moment we shared, my feelings only grew stronger.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-start gap-3 bg-purple-50 p-4 rounded-xl"
          >
            <Sparkles className="text-purple-500 mt-1 flex-shrink-0" size={24} />
            <p>
              But I never had the courage to tell you. I was afraid—afraid of losing what we have, afraid of making things awkward, afraid of hearing "no."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-start gap-3 bg-pink-50 p-4 rounded-xl"
          >
            <Coffee className="text-pink-500 mt-1 flex-shrink-0" size={24} />
            <p>
              But I realized that some chances are worth taking. If you say yes, I'd love to take you out on a date—somewhere special, just the two of us.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-center mb-10"
        >
          <p className="text-3xl text-gray-800 mb-4">
            So here's my question:
          </p>
          <p className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600">
            Will you go out with me?
          </p>
        </motion.div>

        <div className="flex gap-4 justify-center items-center flex-wrap relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleYesClick}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-12 py-4 rounded-full text-xl shadow-xl hover:shadow-2xl transition-shadow z-10"
          >
            Yes! I'd love to ❤️
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            animate={noClickCount > 2 ? { 
              x: [0, -10, 10, -10, 10, 0],
            } : {}}
            transition={{ duration: 0.5 }}
            style={{
              position: noButtonPosition.x !== 0 ? 'fixed' : 'relative',
              left: noButtonPosition.x || 'auto',
              top: noButtonPosition.y || 'auto',
            }}
            onClick={handleNoClick}
            className="bg-gray-200 text-gray-600 px-12 py-4 rounded-full text-xl hover:bg-gray-300 transition-colors"
          >
            {noButtonTexts[noClickCount]}
          </motion.button>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-8 text-gray-400 text-sm italic"
        >
          (Hint: The "No" button is a bit shy... maybe that's a sign? 😊)
        </motion.p>
      </motion.div>
    </div>
  );
}
