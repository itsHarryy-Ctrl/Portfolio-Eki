import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      // Reset after 3 seconds
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding bg-cream border-t border-charcoal/5">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 mb-4">
                <span className="w-8 h-px bg-charcoal/20" />
                <span className="font-ui text-[11px] tracking-[0.5em] uppercase opacity-40">06 — CONTACT</span>
              </div>
              <h2 className="text-display-large font-display text-charcoal leading-none tracking-tighter">Let's start <br /> <span className="italic font-serif text-muted">a dialogue.</span></h2>
            </div>
            
            <div className="space-y-10 pt-12">
              <motion.div 
                whileHover={{ x: 10 }}
                className="group cursor-pointer"
              >
                <p className="font-ui text-[10px] tracking-[0.4em] text-muted uppercase mb-3 opacity-60">Alamat Email</p>
                <a href="mailto:ekihariprayitna123@gmail.com" className="text-xl md:text-2xl font-body text-charcoal group-hover:text-gold transition-colors duration-500">ekihariprayitna123@gmail.com</a>
              </motion.div>
              
              <motion.div 
                whileHover={{ x: 10 }}
                className="group cursor-pointer"
              >
                <p className="font-ui text-[10px] tracking-[0.4em] text-muted uppercase mb-3 opacity-60">Telepon</p>
                <p className="text-xl md:text-2xl font-body text-charcoal group-hover:text-gold transition-colors duration-500">088214803714</p>
              </motion.div>
              
              <div className="flex flex-wrap gap-x-10 gap-y-6 pt-10">
                <a href="https://www.instagram.com/imharryy27" target="_blank" rel="noopener noreferrer" className="btn-secondary text-[11px]!">INSTAGRAM</a>
                <a href="https://www.linkedin.com/in/eki-hari-prayitna-b5226b320" target="_blank" rel="noopener noreferrer" className="btn-secondary text-[11px]!">LINKEDIN</a>
                <a href="https://github.com/itsHarryy-Ctrl" target="_blank" rel="noopener noreferrer" className="btn-secondary text-[11px]!">GITHUB</a>
              </div>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-pure/40 backdrop-blur-3xl p-10 md:p-16 rounded-4xl border border-charcoal/5 shadow-2xl shadow-charcoal/5 relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
              <div className="flex flex-col space-y-2">
                <label className="font-ui text-[10px] tracking-[0.3em] text-muted uppercase opacity-60">Nama Anda</label>
                <input required type="text" placeholder="John Doe" className="input-natural" />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="font-ui text-[10px] tracking-[0.3em] text-muted uppercase opacity-60">Alamat Email</label>
                <input required type="email" placeholder="john@example.com" className="input-natural" />
              </div>
              <div className="flex flex-col md:col-span-2 space-y-2">
                <label className="font-ui text-[10px] tracking-[0.3em] text-muted uppercase opacity-60">Ceritakan visi Anda</label>
                <textarea required rows={4} placeholder="Apa yang sedang Anda kerjakan?" className="input-natural resize-none"></textarea>
              </div>
              
              <div className="md:col-span-2 pt-10">
                <button 
                  disabled={formState !== 'idle'}
                  type="submit" 
                  className={`w-full h-20 rounded-full font-display text-xl uppercase tracking-[0.2em] flex items-center justify-center space-x-4 transition-all duration-700 relative overflow-hidden group ${
                    formState === 'success' ? 'bg-gold text-charcoal' : 'bg-charcoal text-cream hover:bg-muted'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {formState === 'idle' && (
                      <motion.div 
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center space-x-4"
                      >
                        <span>Kirim Pesan</span>
                        <Send className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </motion.div>
                    )}
                    {formState === 'loading' && (
                      <motion.div 
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center space-x-4"
                      >
                        <div className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                        <span>Mengirim...</span>
                      </motion.div>
                    )}
                    {formState === 'success' && (
                      <motion.div 
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center space-x-4"
                      >
                        <CheckCircle2 className="w-6 h-6" />
                        <span>Pesan Terkirim</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
