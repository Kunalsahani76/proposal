import { motion } from 'motion/react';
import { Quote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export function Memories() {
  const quotes = [
    {
      text: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
      author: "Maya Angelou"
    },
    {
      text: "I would rather share one lifetime with you than face all the ages of this world alone.",
      author: "J.R.R. Tolkien"
    },
    {
      text: "You don't love someone for their looks, or their clothes, or for their fancy car, but because they sing a song only you can hear.",
      author: "Oscar Wilde"
    },
    {
      text: "When I saw you I fell in love, and you smiled because you knew.",
      author: "Arrigo Boito"
    },
    {
      text: "I seem to have loved you in numberless forms, numberless times, in life after life, in age after age forever.",
      author: "Rabindranath Tagore"
    },
    {
      text: "The best thing to hold onto in life is each other.",
      author: "Audrey Hepburn"
    },
    {
      text: "I love you not only for what you are, but for what I am when I am with you.",
      author: "Roy Croft"
    },
    {
      text: "Whatever our souls are made of, yours and mine are the same.",
      author: "Emily Brontë"
    }
  ];

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl mb-4 text-gray-800">Words From The Heart</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            These words express what I feel but struggle to say
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Quote className="text-white" size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700 italic mb-4 leading-relaxed">
                    "{quote.text}"
                  </p>
                  <p className="text-gray-500">— {quote.author}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
            Now for the most important part...
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            I've shared my feelings, my dreams, and the words that speak to my heart. There's just one thing left to do.
          </p>
          <Link to="/proposal">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 mx-auto"
            >
              I'm Ready
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
