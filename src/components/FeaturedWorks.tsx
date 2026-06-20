import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Magnetic from './Magnetic';

const projects = [
  {
    title: "HMTI App",
    category: "Web Application",
    image: "/assets/hmtiapp.png",
    link: "https://hmti-app-hmti.vercel.app/",
    grid: "md:col-span-7",
    offset: "lg:mt-0"
  },
  {
    title: "Warung Venty",
    category: "E-Commerce",
    image: "/assets/warungventy.png",
    link: "https://warung-venty.vercel.app",
    grid: "md:col-span-5",
    offset: "lg:mt-32"
  }
];

const FeaturedWorks = () => {
  return (
    <section id="works" className="section-padding bg-cream border-t border-charcoal/5">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-4 mb-4">
              <span className="w-8 h-px bg-charcoal/20" />
              <span className="font-ui text-[11px] tracking-[0.5em] uppercase opacity-40">04 — PROJECTS</span>
            </div>
            <h2 className="text-display-medium font-display text-charcoal leading-none tracking-tight">Selected <br /> <span className="italic font-serif text-muted">Projects.</span></h2>
          </motion.div>
          
          <Magnetic strength={0.1}>
            <button className="btn-secondary text-[10px]! pb-2">
              View all projects
            </button>
          </Magnetic>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
              className={`${project.grid} ${project.offset} group`}
            >
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="relative aspect-video overflow-hidden rounded-3xl bg-charcoal/5 shadow-2xl shadow-charcoal/5 block cursor-pointer">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-top grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-[2px]">
                   <div className="w-20 h-20 rounded-full bg-cream text-charcoal flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-700 ease-[0.16,1,0.3,1]">
                     <ArrowUpRight className="w-8 h-8" />
                   </div>
                </div>
              </a>
              
              <div className="flex justify-between items-start mt-10 px-2">
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-display text-charcoal tracking-tighter group-hover:text-gold transition-colors duration-500">{project.title}</h3>
                  <p className="font-serif italic text-xl text-muted/60">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section - Refined */}
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-48 bg-charcoal rounded-[3.5rem] p-12 md:p-24 lg:p-32 text-center space-y-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 space-y-8">
            <h3 className="text-display-medium md:text-display-large font-display text-cream leading-[0.9] tracking-tighter">
              Have a vision? <br /> <span className="text-gold italic font-serif">Let's build it.</span>
            </h3>
            <p className="text-xl md:text-2xl font-body text-cream/40 max-w-2xl mx-auto leading-relaxed">
              Saya saat ini tersedia untuk peluang magang dan proyek lepas.
            </p>
            <div className="pt-12">
              <Magnetic strength={0.2}>
                <button className="btn-primary group py-7! px-16! border-cream/10! overflow-hidden relative">
                  <span className="relative z-10 font-display text-2xl tracking-tight transition-colors duration-500 group-hover:text-charcoal">START A CONVERSATION</span>
                  <div className="absolute inset-0 bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom rounded-full" />
                </button>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedWorks;
