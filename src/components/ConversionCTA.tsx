import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function ConversionCTA() {
  return (
    <section className="py-24 bg-coke-red text-white relative overflow-hidden">
      {/* Abstract background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-white/5 rounded-full blur-3xl transform rotate-12" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[120%] bg-black/5 rounded-full blur-3xl transform -rotate-12" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-7xl font-display font-black tracking-tight mb-6">
            JOIN THE COCA-COLA CLUB
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
            Get exclusive access to limited edition flavors, special merchandise, and unforgettable experiences.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:bg-white/20 focus:border-white transition-all"
              required
            />
            <button
              type="submit"
              className="bg-white text-coke-red px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-coke-dark hover:text-white transition-colors"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          <p className="text-xs text-white/60 mt-4">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
