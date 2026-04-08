import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function EmotionalStorytelling() {
  return (
    <section id="stories" className="py-24 bg-coke-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold uppercase tracking-widest text-coke-red mb-4">Real Magic</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black leading-[0.9] tracking-tight mb-6">
              MOMENTS THAT <br /> MATTER
            </h3>
            <p className="text-lg text-white/70 mb-8 max-w-md">
              From family dinners to late-night adventures, Coca-Cola has been there for the moments that bring us closer together. Discover the stories of real people and real magic.
            </p>
            <button className="bg-white text-coke-dark px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-coke-red hover:text-white transition-colors">
              Read Our Stories
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden relative group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop"
                alt="Friends sharing a moment"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-bold uppercase tracking-widest mb-2">Featured Story</p>
                <p className="text-2xl font-display font-bold">The Recipe for Togetherness</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-coke-red rounded-full blur-3xl opacity-30" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white rounded-full blur-3xl opacity-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
