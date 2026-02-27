import { motion } from 'motion/react';
import { Heart, Clock, Eye, Smile, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export function Story() {
  const storyPoints = [
    {
      icon: Eye,
      title: "The First Time I Saw You",
      text: "There was something different about that moment. Your smile caught my attention, but it was your presence that stayed with me.",
      color: "rose"
    },
    {
      icon: Heart,
      title: "When I Realized",
      text: "It wasn't just one moment, but gradually I found myself thinking about you more and more. Your laugh, your kindness, the way you see the world.",
      color: "pink"
    },
    {
      icon: Clock,
      title: "All This Time",
      text: "I've wanted to tell you for so long, but I never found the courage. Every conversation, every moment we shared made my feelings grow stronger.",
      color: "purple"
    },
    {
      icon: Smile,
      title: "What I Admire",
      text: "Your genuine spirit, your compassion, the way you light up every room. You're more amazing than you realize, and I feel lucky just knowing you.",
      color: "rose"
    }
  ];

  const colorClasses = {
    rose: "from-rose-500 to-pink-500",
    pink: "from-pink-500 to-purple-500",
    purple: "from-purple-500 to-rose-500"
  };

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl mb-4 text-gray-800">can be ❤</h1>
          <p className="text-xl text-gray-600">How my feelings for you began and grew</p>
        </motion.div>

        <div className="space-y-12 mb-16">
          {storyPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br ${colorClasses[point.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl mb-3 text-gray-800">{point.title}</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">{point.text}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
            I've held these feelings for so long...
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            But I couldn't keep them to myself anymore. You deserve to know how special you are to me.
          </p>
          <Link to="/gallery">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 mx-auto"
            >
              Continue
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
