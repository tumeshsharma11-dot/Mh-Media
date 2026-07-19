import { motion } from 'motion/react';

export default function TrustedMarquee() {
  const brands = [
    "AURA CREATIVE", "VORTEX LTD", "EQUINOX CAPITAL", "VALKYRIE DESIGNS", 
    "PRESTIGE HOMES", "LUMINA VENTURES", "APEX GROUP", "ZENITH HEALTH"
  ];

  // Repeat brands to create infinite scrolling effect
  const scrollingBrands = [...brands, ...brands, ...brands];

  return (
    <div className="py-12 bg-zinc-950 border-y border-white/5 overflow-hidden select-none relative">
      <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear"
          }}
          className="flex gap-20 items-center justify-start min-w-full"
        >
          {scrollingBrands.map((brand, i) => (
            <span
              key={i}
              className="text-xs md:text-sm tracking-[0.4em] font-mono font-bold text-white/30 hover:text-amber-400/85 transition-colors duration-300"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
