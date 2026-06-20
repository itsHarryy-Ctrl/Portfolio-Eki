

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cream border-t border-charcoal/5 pt-32 pb-12">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 md:gap-0">
          <div className="space-y-8">
            <h2 className="font-display text-[60px] md:text-[120px] leading-[0.8] tracking-tighter text-charcoal select-none opacity-10 uppercase">
              EKI HARI PRAYITNA.
            </h2>
            <div className="max-w-xs">
              <p className="text-body-base text-muted leading-relaxed">
                Pengembang & desainer independen yang berfokus pada kualitas dan tujuan.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-16 md:gap-32">
            <div className="space-y-6">
              <h4 className="font-ui text-[10px] tracking-[0.3em] text-muted uppercase">Tautan</h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Works', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={item === 'Home' ? '#hero' : `#${item.toLowerCase()}`} className="font-display text-lg text-charcoal hover:text-muted transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-ui text-[10px] tracking-[0.3em] text-muted uppercase">Terhubung</h4>
              <ul className="space-y-4">
                <li><a href="https://www.instagram.com/imharryy27" target="_blank" rel="noopener noreferrer" className="font-display text-lg text-charcoal hover:text-muted transition-colors">Instagram</a></li>
                <li><a href="https://www.linkedin.com/in/eki-hari-prayitna-b5226b320" target="_blank" rel="noopener noreferrer" className="font-display text-lg text-charcoal hover:text-muted transition-colors">LinkedIn</a></li>
                <li><a href="https://github.com/itsHarryy-Ctrl" target="_blank" rel="noopener noreferrer" className="font-display text-lg text-charcoal hover:text-muted transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-32 pt-12 border-t border-charcoal/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-serif italic text-muted/60 text-[14px]">
            © {currentYear} Eki Hari Prayitna — Hak cipta dilindungi.
          </div>
          <div className="flex space-x-12">
            <a href="#" className="font-ui text-[11px] tracking-widest text-muted uppercase hover:text-charcoal transition-colors">Privasi</a>
            <a href="#" className="font-ui text-[11px] tracking-widest text-muted uppercase hover:text-charcoal transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
