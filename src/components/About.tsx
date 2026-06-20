import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={container} id="about" className="section-padding bg-cream relative overflow-hidden border-t border-charcoal/5">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left: Image Column */}
          <div className="lg:col-span-5">
            <motion.div 
              style={{ y }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-4/5 w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] group"
            >
              <img 
                src="/photos/formal.png" 
                alt="Eki Hari Prayitna" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay Text */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-charcoal/80 to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="font-display text-cream text-3xl tracking-tight mb-1">EKI HARI PRAYITNA</p>
                  <p className="font-serif italic text-gold/90 text-sm">Junior Web Developer</p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right: Content Column */}
          <div className="lg:col-span-7 pt-8 lg:pt-16">
            <div className="space-y-16">
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 mb-4"
                >
                  <span className="w-8 h-px bg-charcoal/20" />
                  <span className="font-ui text-[11px] tracking-[0.4em] uppercase opacity-40">01 — THE PROFILE</span>
                </motion.div>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-display-large font-display text-charcoal leading-[0.95] tracking-tighter"
                >
                  Engineering <br />
                  <span className="italic font-serif text-muted pl-[10%] block md:inline">Aesthetics.</span>
                </motion.h2>
              </div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-2xl md:text-3xl font-body text-charcoal leading-snug max-w-2xl"
              >
                Sebagai mahasiswa Teknik Informatika di Universitas Muhammadiyah Purwokerto, saya memiliki keahlian khusus dalam pengembangan frontend serta pemahaman yang terus berkembang pada sistem backend.
              </motion.p>

              <div className="w-full h-px bg-charcoal/5" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="font-ui text-[10px] tracking-[0.3em] uppercase opacity-40 mb-4 block">PENDIDIKAN</h3>
                  <div className="space-y-2">
                     <p className="text-xl font-display text-charcoal">Univ. Muhammadiyah Purwokerto</p>
                     <p className="text-body-base text-muted/80 leading-relaxed">S1 Teknik Informatika, Sekarang.</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="space-y-4"
                >
                  <h3 className="font-ui text-[10px] tracking-[0.3em] uppercase opacity-40 mb-4 block">VISI</h3>
                  <p className="text-body-base text-muted/80 leading-relaxed">
                    Menciptakan aplikasi web modern dengan desain responsif dan pengalaman pengguna yang intuitif.
                  </p>
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="pt-8"
              >
                <a href="#experience" className="btn-secondary">My Journey →</a>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
