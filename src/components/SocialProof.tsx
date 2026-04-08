import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const posts = [
  { id: 1, image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop', handle: '@sarah_smiles' },
  { id: 2, image: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=800&auto=format&fit=crop', handle: '@city_explorer' },
  { id: 3, image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop', handle: '@friendship_goals' },
  { id: 4, image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop', handle: '@weekend_vibes' },
];

export default function SocialProof() {
  return (
    <section id="community" className="py-24 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-coke-red mb-4">Community</h2>
          <h3 className="text-4xl md:text-6xl font-display font-black text-coke-dark tracking-tight mb-4">
            SHARE THE JOY
          </h3>
          <p className="text-coke-dark/70 max-w-2xl mx-auto">
            Tag us with #RealMagic to be featured on our global wall of happiness.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={post.image}
                alt={`Instagram post by ${post.handle}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                <Instagram className="w-8 h-8 text-white mb-2" />
                <span className="text-white font-bold text-sm">{post.handle}</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 flex justify-center">
          <button className="border-2 border-coke-dark text-coke-dark px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-coke-dark hover:text-white transition-colors">
            Follow Us on Instagram
          </button>
        </div>
      </div>
    </section>
  );
}
