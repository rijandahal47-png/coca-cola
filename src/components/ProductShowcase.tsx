import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 'classic',
    name: 'Coca-Cola Classic',
    description: 'Original Taste',
    color: 'bg-[#F40009]',
    textColor: 'text-white'
  },
  {
    id: 'zero',
    name: 'Coca-Cola Zero Sugar',
    description: 'Zero Sugar, Real Magic',
    color: 'bg-black',
    textColor: 'text-white'
  },
  {
    id: 'diet',
    name: 'Diet Coke',
    description: 'Just for the taste of it',
    color: 'bg-[#E5E7EB]',
    textColor: 'text-coke-dark'
  }
];

export default function ProductShowcase() {
  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-coke-red mb-2">Our Portfolio</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black text-coke-dark leading-none tracking-tight">
              FIND YOUR <br /> FLAVOR
            </h3>
          </div>
          <button className="flex items-center gap-2 font-bold text-coke-dark hover:text-coke-red transition-colors uppercase tracking-wide text-sm">
            View All Products <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative rounded-3xl overflow-hidden aspect-[4/5] ${product.color} flex flex-col justify-between p-8 cursor-pointer`}
            >
              <div className={`relative z-10 ${product.textColor}`}>
                <h4 className="text-3xl font-display font-bold mb-1">{product.name}</h4>
                <p className="font-medium opacity-80">{product.description}</p>
              </div>
              
              {/* Abstract representation of a can/bottle */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transform">
                <div className="w-48 h-80 rounded-full border-[16px] border-current" />
              </div>

              <div className={`relative z-10 flex justify-between items-center ${product.textColor}`}>
                <span className="font-bold uppercase tracking-widest text-xs">Try Now</span>
                <div className="w-10 h-10 rounded-full bg-current/10 flex items-center justify-center backdrop-blur-sm group-hover:bg-current/20 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
