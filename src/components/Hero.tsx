import { motion, useScroll, useTransform } from 'framer-motion';
import Scene from './Scene';
import Magnetic from './Magnetic';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-charcoal text-cream overflow-hidden pt-32 pb-20">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 w-full relative z-10">
        <motion.div 
          style={{ y: y1, opacity }}
          className="flex flex-col justify-center"
        >
          <div className="space-y-12">
            {/* Top Badge/Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row md:items-center gap-6"
            >
              <div className="flex items-center gap-4">
                <span className="w-12 h-px bg-gold/50" />
                <span className="font-serif italic text-lg md:text-xl text-gold/80 tracking-tight">
                  EKI HARI PRAYITNA — Junior Web Developer
                </span>
              </div>
              <span className="font-ui text-[9px] tracking-[0.5em] uppercase opacity-30 px-4 py-2 border border-cream/10 rounded-full bg-cream/5 backdrop-blur-sm w-fit">
                Univ. Muhammadiyah Purwokerto
              </span>
            </motion.div>
            
            {/* Main Monumental Heading */}
            <div className="relative">
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.7 }}
                className="text-display-huge font-display font-medium uppercase leading-[0.95] tracking-tighter"
              >
                <div className="overflow-hidden">
                  <motion.span 
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
                    className="inline-block"
                  >
                    EKI HARI<br />PRAYITNA
                  </motion.span>
                </div>
                <div className="overflow-hidden mt-6 flex items-center gap-8 flex-wrap">
                  <motion.span 
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1 }}
                    className="inline-block italic font-serif normal-case text-gold leading-none"
                  >
                    Portfolio
                  </motion.span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 1.2, ease: "circOut" }}
                    className="hidden lg:inline-block h-px w-48 bg-cream/10 origin-left"
                  />
                </div>
              </motion.h1>
            </div>
          </div>

          {/* Subtitle and CTA */}
          <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 0.6, x: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="md:col-span-6 lg:col-span-5"
            >
              <p className="text-body-xl leading-relaxed font-body tracking-tight text-balance opacity-80">
                Membangun pengalaman web yang mulus dengan estetika frontend yang kuat dan integrasi backend yang andal.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-6 lg:col-span-7 flex justify-end"
            >
              <Magnetic strength={0.3}>
                <a href="#works" className="btn-primary group py-6! px-12! md:py-8! md:px-16! overflow-hidden relative border-cream/10">
                  <span className="relative z-10 flex items-center font-display text-xl md:text-2xl tracking-tight">
                    LIHAT KARYA SAYA
                    <motion.span 
                      animate={{ x: [0, 8, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="ml-6 md:ml-8"
                    >
                      →
                    </motion.span>
                  </span>
                  <motion.div 
                    whileHover={{ y: 0 }}
                    initial={{ y: "100%" }}
                    className="absolute inset-0 bg-gold z-0"
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-6"
      >
        <span className="font-ui text-[9px] tracking-[0.6em] uppercase opacity-20 select-none">SCROLL</span>
        <div className="w-px h-16 bg-linear-to-b from-cream/20 via-cream/10 to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gold w-full h-1/3"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
