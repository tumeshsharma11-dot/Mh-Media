import { motion } from 'motion/react';
import { Target, Award, Sparkles, MoveRight } from 'lucide-react';

export default function AboutSection() {
  const coreValues = [
    {
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      title: "Obsession with Detail",
      description: "We tune typography tracking, render timings, layout ratios, and spring physics until they look absolutely flawless."
    },
    {
      icon: <Target className="w-5 h-5 text-amber-400" />,
      title: "Result-Driven Engineering",
      description: "We don't build useless features or design noise. Every element, interaction, and database query is built to scale conversion rates."
    },
    {
      icon: <Award className="w-5 h-5 text-amber-400" />,
      title: "Prestige Standards",
      description: "Our agency works only with clients ready to push the visual standards of their industry to the absolute ceiling."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#050505] text-white relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[40%] left-[-20%] w-[500px] aspect-square bg-[#D4AF37]/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left column: Compelling brand statement */}
        <div className="lg:col-span-6 text-left">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400 block mb-4">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Engineering Prestige Backed by <span className="text-gold-gradient">Premium Experience.</span>
          </h2>
          <p className="text-white/70 text-base font-light leading-relaxed mb-6">
            At MH Media Solutions, we reject the ordinary. We believe that a company's website is the single most important asset in establishing absolute industry authority and premium market placement.
          </p>
          <p className="text-white/65 text-sm font-light leading-relaxed mb-8">
            Our team comprises elite designers, software developers, and SEO masterminds. By combining exquisite visual art with extreme speed and modern AI integrations, we build high-converting digital vehicles that scale revenue and client engagement.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors duration-300 group interactive-cursor"
          >
            Learn more about our process
            <MoveRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>

        {/* Right column: Values Stack & Interactive bento style layout */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {coreValues.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-6 rounded-2xl bg-zinc-950/40 border border-white/5 hover:border-amber-400/20 transition-all duration-300 flex items-start gap-5 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center border border-amber-400/15 flex-shrink-0">
                {value.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {value.title}
                </h3>
                <p className="text-white/55 text-xs md:text-sm font-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
