import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Sparkles, 
  Tv, 
  MapPin, 
  BookOpen, 
  ArrowUpRight, 
  MessageSquare, 
  ChevronRight 
} from 'lucide-react';
import founderImg from '../assets/images/regenerated_image_1784449449799.png';

export default function FounderSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // 3D Tilt Effect State for Portrait
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Max rotation 10 degrees
    setTilt({
      x: -(y / (rect.height / 2)) * 10,
      y: (x / (rect.width / 2)) * 10
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "100+", label: "Projects Completed" },
    { value: "50+", label: "Happy Clients" },
    { value: "24×7", label: "Dedicated Support" }
  ];

  const channels = [
    {
      id: "ch-01",
      name: "HKB News",
      category: "Digital News Network",
      description: "A growing digital news platform delivering trusted updates, ground reports, interviews, and public-interest journalism across multiple categories.",
      icon: <Tv className="w-6 h-6 text-amber-400" />,
      link: "https://www.youtube.com/@hkbnews_",
      accent: "from-amber-500/20 to-transparent"
    },
    {
      id: "ch-02",
      name: "PD News",
      category: "Regional News Platform",
      description: "Focused on delivering local and regional news with credibility, transparency, and community engagement.",
      icon: <MapPin className="w-6 h-6 text-amber-400" />,
      link: "#",
      accent: "from-amber-600/20 to-transparent"
    },
    {
      id: "ch-03",
      name: "Hindustan Ka Badshah",
      category: "National Digital Magazine",
      description: "A premium digital magazine featuring interviews, business stories, social initiatives, inspirational personalities, culture, and national coverage.",
      icon: <BookOpen className="w-6 h-6 text-amber-400" />,
      link: "#",
      accent: "from-amber-400/20 to-transparent"
    }
  ];

  return (
    <div ref={containerRef} className="relative bg-[#050505] text-white overflow-hidden py-16 md:py-32">
      {/* Cinematic Golden Ambient Lights */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full filter blur-[160px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-amber-500/5 rounded-full filter blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[20%] w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full filter blur-[160px] pointer-events-none" />

      {/* 1. FOUNDER INTRODUCTION SECTION */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 mb-32">
        {/* Section Heading */}
        <div className="text-left mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400">
              MEET OUR FOUNDER
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-none"
          >
            The Vision Behind <br />
            <span className="text-gold-gradient">MH Media Solutions.</span>
          </motion.h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* LEFT COLUMN: Large Premium Founder Portrait */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              style={{ y: imageY }}
              className="relative w-full max-w-[420px] aspect-[3/4]"
            >
              {/* Soft gold glow behind image */}
              <div className="absolute -inset-4 bg-amber-400/10 rounded-[44px] filter blur-2xl pointer-events-none" />
              
              {/* Outer Glass Frame container */}
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{
                  rotateX: tilt.x,
                  rotateY: tilt.y,
                  transformPerspective: 1000
                }}
                transition={{ type: "spring", stiffness: 150, damping: 20 }}
                className="w-full h-full rounded-[40px] p-2 bg-gradient-to-br from-white/10 to-white/0 border border-white/10 backdrop-blur-md shadow-2xl overflow-hidden cursor-pointer group"
              >
                <div className="w-full h-full rounded-[32px] overflow-hidden relative">
                  {/* Subtle vignette/gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-10 transition-opacity group-hover:opacity-60 duration-500" />
                  
                  {/* Image with scroll reveal and hover zoom */}
                  <motion.img 
                    src={founderImg} 
                    alt="Vinod Sharma portrait" 
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />

                  {/* Absolute Badge on Portrait */}
                  <div className="absolute bottom-6 left-6 right-6 z-20 bg-black/60 border border-white/5 backdrop-blur-md p-4 rounded-2xl">
                    <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-0.5">Founding Visionary</span>
                    <span className="text-lg font-bold text-white tracking-wide">Vinod Sharma</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Copywriting & Highlighting */}
          <div className="lg:col-span-7 flex flex-col justify-between text-left">
            <motion.div
              style={{ y: textY }}
              className="flex flex-col gap-6"
            >
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-[0.2em] block mb-2">
                  Founder & Editor-in-Chief
                </span>
                <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Vinod Sharma
                </h3>
              </div>

              <div className="flex flex-col gap-5 text-white/70 text-sm md:text-base font-light leading-relaxed">
                <p>
                  Vinod Sharma is the Founder of <strong className="text-white font-medium">MH Media Solutions</strong> and Founder & Editor-in-Chief of <strong className="text-amber-400 font-medium">HKB News</strong>. Driven by innovation and digital excellence, he has built a growing media and technology ecosystem focused on helping businesses, startups, entrepreneurs, and communities establish a strong digital presence.
                </p>
                <p>
                  His vision combines journalism, branding, technology, marketing, and digital transformation to create impactful solutions that deliver measurable results.
                </p>
              </div>

              {/* Glassmorphism Vision Card */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 shadow-xl backdrop-blur-xl hover:border-amber-400/20 transition-all duration-300 mt-4"
              >
                <h4 className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Our Vision
                </h4>
                <p className="text-white/80 text-sm leading-relaxed font-light">
                  To empower businesses, brands, and creators through innovative digital solutions while building one of India's most trusted media and technology networks.
                </p>
              </motion.div>

              {/* Animated Statistic Cards */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.03 }}
                    className="p-5 rounded-2xl bg-zinc-950/60 border border-white/5 hover:border-amber-400/20 transition-all duration-300 flex flex-col gap-1 text-left relative overflow-hidden group shadow-lg cursor-pointer"
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 via-amber-400/[0.02] to-amber-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <span className="text-2xl md:text-3xl font-extrabold text-amber-400 tracking-tight group-hover:text-amber-300 transition-colors">
                      {stat.value}
                    </span>
                    <span className="text-[10px] md:text-xs text-white/50 font-mono tracking-wider uppercase">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* 2. OUR MEDIA NETWORK SECTION */}
      <div id="media-network" className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 py-16 border-t border-white/5 mb-24">
        {/* Header */}
        <div className="text-left mb-16 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400">
              OUR MEDIA NETWORK
            </span>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            Building Trusted <span className="text-gold-gradient">Media Platforms.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/60 text-sm md:text-base font-light leading-relaxed"
          >
            Building trusted media platforms that inform, inspire, and connect audiences across India.
          </motion.p>
        </div>

        {/* Media Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {channels.map((chan, idx) => (
            <motion.div
              key={chan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative rounded-[30px] p-8 bg-white/[0.02] border border-white/10 hover:border-amber-400/40 transition-all duration-500 shadow-2xl overflow-hidden flex flex-col justify-between h-full group"
            >
              {/* Gradient card accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${chan.accent} opacity-40 pointer-events-none`} />

              <div>
                {/* Logo top placeholder */}
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-950/80 border border-white/10 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                    {chan.icon}
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-white/30 uppercase tracking-widest">
                    {chan.id}
                  </span>
                </div>

                {/* Category badge */}
                <div className="inline-block mb-3 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                    {chan.category}
                  </span>
                </div>

                {/* Name */}
                <h4 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-amber-300 transition-colors">
                  {chan.name}
                </h4>

                {/* Description */}
                <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light mb-8">
                  {chan.description}
                </p>
              </div>

              {/* Visit button CTA with magnetic feel */}
              <div className="border-t border-white/5 pt-6 mt-auto">
                <a
                  href={chan.link}
                  target={chan.link !== '#' ? "_blank" : undefined}
                  rel={chan.link !== '#' ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider group-hover:text-white transition-colors cursor-pointer interactive-cursor"
                >
                  Visit Channel
                  <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. FOUNDER QUOTE SECTION */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center relative py-12 px-6 md:px-16"
        >
          {/* Accent lighting for quote */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/[0.02] via-amber-400/[0.04] to-amber-400/[0.02] rounded-3xl filter blur-xl -z-10" />
          
          <span className="text-5xl md:text-7xl font-serif text-amber-400/20 block mb-2 select-none">“</span>
          
          <p className="text-xl md:text-3xl font-extrabold text-white leading-relaxed tracking-tight italic mb-8 max-w-4xl mx-auto">
            "Technology, Media and Innovation together have the power to transform businesses, empower communities, and create lasting impact."
          </p>
          
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400 font-bold">
              — Vinod Sharma
            </span>
            <span className="text-[10px] text-white/40 font-mono">
              Founder, MH Media Solutions
            </span>
          </div>
        </motion.div>
      </div>

      {/* 4. FINAL CTA SECTION */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="relative rounded-[40px] overflow-hidden p-8 md:p-20 bg-zinc-950/40 border border-white/5 backdrop-blur-md shadow-2xl text-center">
          {/* Subtle glow behind final CTA */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-amber-400/5 rounded-full filter blur-[100px] pointer-events-none" />

          <div className="max-w-2xl mx-auto flex flex-col items-center gap-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shadow-xl"
            >
              <Sparkles className="w-5 h-5 animate-pulse" />
            </motion.div>

            <div className="flex flex-col gap-4">
              <motion.h3
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-none"
              >
                Let's Build The <br />
                <span className="text-gold-gradient">Future Together.</span>
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/60 text-xs md:text-sm font-light leading-relaxed max-w-lg mx-auto"
              >
                Whether you're launching a startup, growing your business, or building your digital presence, MH Media Solutions is your trusted technology and media partner.
              </motion.p>
            </div>

            {/* Buttons with premium styling and glow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-xl bg-gold-gradient text-black font-extrabold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.45)] transition-all duration-300 interactive-cursor flex items-center justify-center gap-2"
              >
                Start Your Project
                <ChevronRight className="w-4 h-4" />
              </motion.a>
              
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-xl bg-zinc-900 border border-white/10 hover:border-amber-400/40 text-white font-bold text-xs uppercase tracking-widest hover:bg-black transition-all duration-300 interactive-cursor flex items-center justify-center gap-2"
              >
                Contact Us
                <MessageSquare className="w-4 h-4 text-amber-400" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
