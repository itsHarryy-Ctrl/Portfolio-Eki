import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

const skills = [
  { category: "Frontend", items: ["HTML/CSS/JS", "React", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "PHP", "MySQL"] },
  { category: "Tools", items: ["Git", "Figma", "VS Code", "Vite"] },
  { category: "Soft Skills", items: ["Problem Solving", "Teamwork", "Time Management", "Communication"] },
];

const experiences = [
  {
    role: "Mahasiswa Teknik Informatika",
    company: "Univ. Muhammadiyah Purwokerto",
    period: "Sekarang",
    description: "Aktif mempelajari dan membangun aplikasi web. Terlibat dalam berbagai proyek untuk meningkatkan keterampilan pengembangan frontend dan backend."
  },
  {
    role: "Junior Web Developer",
    company: "Proyek Pribadi",
    period: "2024 — Sekarang",
    description: "Mengembangkan antarmuka web modern dan logika backend untuk memperkuat pemahaman tentang teknologi web."
  },
];

const ExperienceAndSkills = () => {
  return (
    <section id="experience" className="section-padding bg-pure relative overflow-hidden border-t border-charcoal/5">
      {/* Decorative background numbers */}
      <div className="absolute top-[15%] left-[-2%] text-[350px] font-display text-charcoal opacity-[0.012] select-none pointer-events-none tracking-tighter leading-none">
        02
      </div>
      <div className="absolute bottom-[10%] right-[-2%] text-[350px] font-display text-charcoal opacity-[0.012] select-none pointer-events-none tracking-tighter leading-none">
        03
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Rebalanced Grid: More Centered and Balanced */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          
          {/* Skills Column */}
          <div className="space-y-20">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 mb-4"
              >
                <span className="w-12 h-px bg-charcoal/10" />
                <span className="font-ui text-[11px] tracking-[0.5em] uppercase opacity-40">02 — COMPETENCIES</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-display-medium font-display text-charcoal leading-none tracking-tight"
              >
                Digital <br /> <span className="italic font-serif text-muted">Aura.</span>
              </motion.h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
              {skills.map((skill, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className="space-y-6 group"
                >
                  <h4 className="font-display text-lg text-charcoal flex items-center space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold scale-0 group-hover:scale-100 transition-transform duration-300" />
                    <span className="tracking-tighter uppercase font-medium">{skill.category}</span>
                  </h4>
                  <ul className="space-y-3">
                    {skill.items.map((item, i) => (
                      <li key={i} className="text-body-base text-muted/80 flex flex-col space-y-1 group/item">
                        <span className="group-hover/item:text-charcoal transition-colors duration-300 tracking-tight">{item}</span>
                        <div className="w-0 h-px bg-gold/30 group-hover/item:w-full transition-all duration-700 ease-in-out" />
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div className="space-y-20 lg:pt-0 pt-20">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 mb-4"
              >
                <span className="w-12 h-px bg-charcoal/10" />
                <span className="font-ui text-[11px] tracking-[0.5em] uppercase opacity-40">03 — THE JOURNEY</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-display-medium font-display text-charcoal leading-none tracking-tight"
              >
                Professional <br /> <span className="italic font-serif text-muted">Evolution.</span>
              </motion.h2>
            </div>

            <div className="space-y-4">
              {experiences.map((exp, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.15 }}
                  className="group relative py-12 px-0 lg:px-6 border-b border-charcoal/5 last:border-0 transition-all duration-700 ease-[0.16,1,0.3,1] cursor-default"
                >
                  <div className="absolute inset-0 bg-cream/50 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-[0.16,1,0.3,1] -z-10 rounded-3xl" />
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline gap-6 mb-8">
                    <div className="space-y-2">
                      <h3 className="text-3xl font-display text-charcoal group-hover:text-gold transition-colors duration-500 tracking-tighter leading-tight">
                        {exp.role}
                      </h3>
                      <p className="font-serif italic text-muted text-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        {exp.company}
                      </p>
                    </div>
                    <Magnetic strength={0.1}>
                      <span className="font-ui text-[9px] tracking-[0.4em] text-muted/40 group-hover:text-charcoal group-hover:bg-gold/10 group-hover:border-gold/20 transition-all duration-500 uppercase px-5 py-2.5 border border-charcoal/5 rounded-full bg-pure/50 backdrop-blur-sm whitespace-nowrap">
                        {exp.period}
                      </span>
                    </Magnetic>
                  </div>
                  <p className="text-xl font-body text-muted/70 leading-relaxed max-w-xl group-hover:text-charcoal transition-colors duration-500">
                    {exp.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceAndSkills;
