import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import FloatingComposition from './FloatingComposition';
import AnimatedCounter from './AnimatedCounter';

export default function HeroSection() {
  const titleWords = "Transforming Businesses Into Powerful Digital Brands.".split(" ");

  const wordRevealVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as any }
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const stats = [
    { value: "100+", label: "Projects Completed" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "24×7", label: "Dedicated Support" },
    { value: "5+", label: "Years Experience" }
  ];

  return (
    <section 
      id="home" 
      className="min-h-screen bg-[#050505] text-white pt-28 md:pt-36 pb-20 relative flex flex-col justify-between overflow-hidden"
    >
      {/* Background Decorative Mesh & Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square bg-[#D4AF37]/10 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] aspect-square bg-yellow-900/10 rounded-full filter blur-[180px] pointer-events-none" />
      
      {/* Moving Ambient Dots Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1.5px,transparent_1.5px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 my-auto">
        
        {/* Left Side: Massive Typography */}
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-zinc-950/60 border border-amber-400/20 rounded-full px-4 py-1.5 mb-6 hover:border-amber-400/40 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400">
              Premium Digital Growth Agency
            </span>
          </motion.div>

          {/* Animated Word Reveal Heading */}
          <motion.h1 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05] text-white mb-6 select-none"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.8rem)' }}
          >
            {titleWords.map((word, i) => (
              <motion.span 
                key={i} 
                variants={wordRevealVariants}
                className={`inline-block mr-3 ${word.toLowerCase().includes("brands") || word.toLowerCase().includes("digital") ? 'text-gold-gradient' : ''}`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Luxury Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white/70 text-base md:text-lg max-w-[620px] font-light leading-relaxed mb-10"
          >
            We help startups, businesses, creators and enterprises scale through premium website development, SEO, branding, AI automation, software development and high-converting digital marketing strategies.
          </motion.p>

          {/* Buttons Layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 items-center w-full mb-12 interactive-cursor"
          >
            {/* Primary Magnetic Button */}
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full bg-gold-gradient text-black font-extrabold text-xs md:text-sm uppercase tracking-wider shadow-[0_4px_30px_rgba(212,175,55,0.25)] hover:shadow-[0_0_35px_rgba(212,175,55,0.55)] transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
            >
              Start Your Project
              <ArrowUpRight size={16} />
            </a>

            {/* Secondary Glass CTA */}
            <a 
              href="#portfolio" 
              className="px-8 py-4 rounded-full bg-zinc-950/60 border border-white/10 hover:border-amber-400/40 text-white font-bold text-xs md:text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-1"
            >
              View Portfolio
            </a>
          </motion.div>

          {/* Floating Statistic counters */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8 w-full border-t border-white/5 pt-8"
          >
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                className="flex flex-col gap-1.5 text-left"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="text-2xl md:text-3xl font-extrabold text-amber-400">
                  <AnimatedCounter value={stat.value} />
                </span>
                <span className="text-[10px] md:text-xs font-mono uppercase text-white/50 tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Right Side: Futuristic layered compositions */}
        <div className="lg:col-span-5 flex items-center justify-center relative w-full h-full">
          <FloatingComposition />
        </div>

      </div>

      {/* Centered Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="flex justify-center w-full relative z-10 mt-6 select-none cursor-pointer"
      >
        <a href="#about" className="flex flex-col items-center gap-1">
          <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-white/30">Scroll to explore</span>
          <ChevronDown size={14} className="text-amber-400/80" />
        </a>
      </motion.div>
    </section>
  );
}
