import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className={`font-display font-black text-3xl tracking-tighter ${isScrolled ? 'text-coke-red' : 'text-white'}`}>
            Coca-Cola
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Products', 'Stories', 'Shop', 'Community'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`font-medium text-sm tracking-wide uppercase transition-colors ${
                isScrolled ? 'text-coke-dark hover:text-coke-red' : 'text-white/90 hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className={`p-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-gray-100 text-coke-dark' : 'hover:bg-white/20 text-white'}`}>
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button className={`px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wide transition-transform hover:scale-105 ${
            isScrolled ? 'bg-coke-red text-white' : 'bg-white text-coke-red'
          }`}>
            Join Us
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={`w-6 h-6 ${isScrolled ? 'text-coke-dark' : 'text-white'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${isScrolled ? 'text-coke-dark' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-lg py-6 px-6 flex flex-col gap-4 md:hidden"
        >
          {['Products', 'Stories', 'Shop', 'Community'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-2xl font-display font-bold text-coke-dark"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="mt-4 bg-coke-red text-white px-6 py-3 rounded-full font-bold text-lg uppercase tracking-wide w-full">
            Join Us
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}
