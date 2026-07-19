import { motion } from 'motion/react';
import { Globe, LineChart, Cpu, Code2, Sparkles, Check } from 'lucide-react';
import { Service } from '../types';

export default function ServicesGrid() {
  const services: Service[] = [
    {
      id: "web-dev",
      title: "Premium Website Development",
      description: "Custom-crafted, ultra-fast React/Vite websites designed to capture absolute brand prestige.",
      icon: "globe",
      features: ["Custom UI/UX Craftsmanship", "Next.js & Vite Performance", "Interactive Fluid Animations"]
    },
    {
      id: "ai-auto",
      title: "AI & Custom Software",
      description: "Maximize your operational speed by integrating custom LLMs, chatbots, and advanced digital agents.",
      icon: "cpu",
      features: ["Gemini LLM Integration", "Automated Workflow Engines", "Custom Enterprise Software"]
    },
    {
      id: "seo-growth",
      title: "Search Engine Optimization",
      description: "Rank #1 organically on Google. We optimize site speeds, technical architecture, and content frameworks.",
      icon: "linechart",
      features: ["In-Depth Competitor Audits", "Core Web Vitals Optimization", "High-Converting Landers"]
    },
    {
      id: "brand-identity",
      title: "Brand Engineering & Creative",
      description: "High-end visual asset creations, premium color palettes, luxury copy, and vector graphics.",
      icon: "sparkles",
      features: ["Logo & Style Guide Styling", "Corporate Aesthetic Design", "Marketing Collateral Kits"]
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "globe": return <Globe className="w-6 h-6 text-amber-400" />;
      case "cpu": return <Cpu className="w-6 h-6 text-amber-400" />;
      case "linechart": return <LineChart className="w-6 h-6 text-amber-400" />;
      case "sparkles": return <Sparkles className="w-6 h-6 text-amber-400" />;
      default: return <Code2 className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#09090b] text-white relative overflow-hidden border-t border-white/5">
      {/* Mesh gradients for modern depth */}
      <div className="absolute top-[20%] right-[-10%] w-[450px] aspect-square bg-[#D4AF37]/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[450px] aspect-square bg-amber-900/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left max-w-[580px]">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400 block mb-4">
              Our Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Crafting Digital Solutions for High-Growth <span className="text-gold-gradient">Businesses.</span>
            </h2>
          </div>
          <p className="text-white/60 text-sm md:text-base font-light max-w-[420px] text-left leading-relaxed">
            Every build is tailored from scratch. No clunky templates, no compromises. We build only high-end, responsive assets optimized for business growth.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="group bg-zinc-950/50 border border-white/5 hover:border-amber-400/30 rounded-3xl p-8 md:p-10 flex flex-col justify-between transition-all duration-500 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] relative overflow-hidden"
            >
              {/* Backlight on hover */}
              <div className="absolute top-0 right-0 w-[150px] aspect-square bg-amber-400/2 rounded-full filter blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex flex-col gap-6">
                {/* Icon frame */}
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-white/5 shadow-[0_4px_12px_rgba(0,0,0,0.5)] group-hover:border-amber-400/40 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-500">
                  {getIcon(service.icon)}
                </div>
                
                <div className="text-left">
                  <h3 className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Feature bullet list */}
              <ul className="flex flex-col gap-3.5 border-t border-white/5 pt-6 text-left">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-xs md:text-sm text-white/80">
                    <div className="w-4 h-4 rounded-full bg-amber-400/10 flex items-center justify-center border border-amber-400/20">
                      <Check className="w-2.5 h-2.5 text-amber-400" />
                    </div>
                    <span className="font-light">{feature}</span>
                  </li>
                ))}
              </ul>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
