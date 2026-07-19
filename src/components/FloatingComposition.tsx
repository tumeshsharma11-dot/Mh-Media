import { motion } from 'motion/react';
import { Shield, Sparkles, Trophy, Zap } from 'lucide-react';

export default function FloatingComposition() {
  return (
    <div className="relative w-full aspect-square max-w-[450px] flex items-center justify-center p-6 select-none">
      {/* Central Base Card - Luxury Glow */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full rounded-3xl bg-gradient-to-br from-zinc-900 to-black border border-white/5 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between p-8 group"
      >
        <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700" />
        
        {/* Dynamic Abstract Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:100%_8px] pointer-events-none" />

        <div className="flex justify-between items-start">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/10 flex items-center justify-center border border-amber-400/20 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            <Sparkles className="text-amber-400 w-6 h-6" />
          </div>
          <span className="text-[10px] font-mono uppercase text-white/40 tracking-wider">
            Premium Brand Build
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-white">
            Unleashing Digital <span className="text-gold-gradient">Potential.</span>
          </span>
          <span className="text-xs text-white/50 leading-relaxed max-w-[280px]">
            Crafting elegant, performant user interfaces that generate tangible, long-term business results.
          </span>
        </div>
      </motion.div>

      {/* Floating Card 1: SEO Metrics (Top Right) */}
      <motion.div
        initial={{ x: 60, y: -40, opacity: 0 }}
        animate={{ x: 30, y: -30, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -40, x: 35 }}
        className="absolute top-0 right-0 bg-zinc-950/90 border border-white/10 rounded-2xl p-4 flex flex-col gap-1 shadow-2xl backdrop-blur-md max-w-[160px]"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-green-500/10 flex items-center justify-center">
            <Zap className="text-green-400 w-3.5 h-3.5" />
          </div>
          <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider">SEO Rank</span>
        </div>
        <span className="text-xl font-bold text-green-400">#1 Spot</span>
        <span className="text-[9px] text-white/40">Organic traffic +320%</span>
      </motion.div>

      {/* Floating Card 2: Satisfied Clients (Bottom Left) */}
      <motion.div
        initial={{ x: -60, y: 40, opacity: 0 }}
        animate={{ x: -30, y: 30, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: 40, x: -35 }}
        className="absolute bottom-0 left-0 bg-zinc-950/90 border border-amber-400/20 rounded-2xl p-4 flex flex-col gap-1 shadow-2xl backdrop-blur-md max-w-[160px]"
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-400/10 flex items-center justify-center">
            <Trophy className="text-amber-400 w-3.5 h-3.5" />
          </div>
          <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider">Milestone</span>
        </div>
        <span className="text-xl font-extrabold text-white">99%</span>
        <span className="text-[9px] text-white/40">Retention and Trust Rate</span>
      </motion.div>

      {/* Floating Card 3: Enterprise Grade (Top Left) */}
      <motion.div
        initial={{ x: -50, y: -50, opacity: 0 }}
        animate={{ x: -20, y: -20, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -30, x: -25 }}
        className="absolute top-1/4 left-[-10%] bg-zinc-950/90 border border-white/5 rounded-2xl p-3.5 flex items-center gap-3 shadow-2xl backdrop-blur-sm"
      >
        <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/15">
          <Shield className="text-blue-400 w-4.5 h-4.5" />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-bold text-white">Ultra Secure</span>
          <span className="text-[9px] text-white/40">Cloud-native builds</span>
        </div>
      </motion.div>
    </div>
  );
}
