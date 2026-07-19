import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../assets/images/regenerated_image_1784446755965.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled 
            ? 'bg-[#050505]/85 backdrop-blur-md py-4 border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.8)]' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Left */}
          <a href="#home" className="flex items-center gap-3 group interactive-cursor">
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-white p-0.5 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all group-hover:shadow-[0_0_20px_rgba(212,175,55,0.25)]">
              <img 
                src={logoImg} 
                alt="MH Media Logo" 
                className="w-full h-full object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-white font-extrabold tracking-widest text-lg md:text-xl font-sans group-hover:text-amber-400 transition-colors duration-300">
              MH MEDIA
            </span>
          </a>

          {/* Desktop Navigation Center */}
          <div className="hidden lg:flex items-center gap-8 bg-zinc-950/40 border border-white/5 px-6 py-2 rounded-full backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/70 hover:text-amber-400 text-xs uppercase font-semibold tracking-widest transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-gold-gradient hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side Luxury CTA */}
          <div className="hidden lg:block interactive-cursor">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-black text-white text-xs uppercase font-bold tracking-widest border border-amber-400/30 px-6 py-3 rounded-full hover:border-amber-400 hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-500 transform hover:scale-105"
            >
              <Calendar size={14} className="text-amber-400" />
              Book Free Consultation
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[68px] left-0 w-full bg-[#050505]/95 border-b border-white/10 backdrop-blur-lg z-30 lg:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white/80 hover:text-amber-400 text-sm font-semibold tracking-widest uppercase transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center inline-flex justify-center items-center gap-2 bg-gold-gradient text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
              >
                <Calendar size={14} />
                Book Free Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
