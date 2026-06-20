import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from './Magnetic';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'BERANDA', href: '#hero' },
    { name: 'TENTANG', href: '#about' },
    { name: 'PENGALAMAN', href: '#experience' },
    { name: 'KARYA', href: '#works' },
    { name: 'KONTAK', href: '#contact' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-60 transition-all duration-700 ${
          isScrolled || isMenuOpen 
            ? 'py-4 bg-charcoal/80 backdrop-blur-2xl border-b border-cream/5' 
            : 'py-10 md:py-14 bg-transparent'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
          <Magnetic strength={0.2}>
            <a href="#hero" onClick={() => setIsMenuOpen(false)} className="font-display text-2xl md:text-3xl font-medium tracking-tighter text-cream group">
              EKI<span className="text-gold group-hover:pl-1 transition-all">.</span>
            </a>
          </Magnetic>
          
          <div className="hidden md:flex items-center space-x-12 lg:space-x-16">
            {[
              { label: 'TENTANG', href: '#about' },
              { label: 'KARYA', href: '#works' },
              { label: 'KONTAK', href: '#contact' }
            ].map((item) => (
              <Magnetic key={item.label} strength={0.15}>
                <a 
                  href={item.href}
                  className="font-ui text-[10px] tracking-[0.4em] text-cream/40 hover:text-cream transition-all duration-500 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
                </a>
              </Magnetic>
            ))}
          </div>

          <Magnetic strength={0.2}>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
              className="w-10 h-10 md:w-12 md:h-12 flex flex-col items-center justify-center space-y-1.5 group relative"
            >
              <motion.span 
                animate={isMenuOpen ? { rotate: 45, y: 4, backgroundColor: "#F5EEE6" } : { rotate: 0, y: 0, backgroundColor: "#F5EEE6" }}
                className="w-6 h-px transition-all duration-500" 
              />
              <motion.span 
                animate={isMenuOpen ? { rotate: -45, y: -4, backgroundColor: "#F5EEE6" } : { rotate: 0, y: 0, backgroundColor: "#F5EEE6" }}
                className="w-8 h-px transition-all duration-500" 
              />
            </button>
          </Magnetic>
        </div>
      </motion.nav>

      {/* Mobile/Full Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-charcoal z-55 flex flex-col items-center justify-center"
          >
            <div className="space-y-8 text-center">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <a 
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-display text-5xl md:text-7xl text-cream hover:text-gold transition-colors block leading-none tracking-tighter"
                  >
                    {item.name}
                  </a>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1 }}
              className="absolute bottom-12 text-cream font-serif italic text-lg"
            >
              Curated by Eki Portfolio © 2026
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
