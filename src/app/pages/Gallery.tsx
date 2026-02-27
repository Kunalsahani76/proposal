import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import image1 from '../../assests/1.jpeg';
import image2 from '../../assests/2.jpeg';

export function Gallery() {
  const images = [
    {
      url: image1,
      caption: "The way I imagine us, watching sunsets together"
    },
    {
      url: "https://images.unsplash.com/photo-1678540184907-a5fe66786589?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGxvdmV8ZW58MXx8fHwxNzcyMTkxNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Every rose reminds me of you"
    },
    {
      url: "https://images.unsplash.com/photo-1506014299253-3725319c0f69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBob2xkaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzcyMTUyNTA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "What holding your hand would mean to me"
    },
    {
      url: "https://images.unsplash.com/photo-1764257416209-e2044659503f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGhlYXJ0JTIwYmFsbG9vbnN8ZW58MXx8fHwxNzcyMTkxNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "My heart soars whenever I think of you"
    },
    {
      url: image2,
      caption: "Adventures I hope we can share"
    },
    {
      url: "https://images.unsplash.com/photo-1615500025837-cf3a8716c83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNhbmRsZWxpZ2h0JTIwZGlubmVyfGVufDF8fHx8MTc3MjEzOTI2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Dinners and conversations I dream about"
    }
  ];

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl mb-4 text-gray-800">Moments I Imagine</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            I don't need the perfect moment to say this because every moment with you is perfect. Will you be mine?ope we'll share together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white text-lg">{image.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to="/memories">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 mx-auto"
            >
              See What's In My Heart
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
