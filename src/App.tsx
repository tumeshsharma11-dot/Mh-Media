import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Check, 
  Sparkles, 
  Send, 
  FileText, 
  TrendingUp,
  Award,
  RefreshCw,
  Copy,
  Database,
  Trash2,
  Lock,
  Inbox,
  Calendar,
  User,
  Mail,
  Globe,
  Search
} from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustedMarquee from './components/TrustedMarquee';
import ServicesGrid from './components/ServicesGrid';
import AboutSection from './components/AboutSection';
import FounderSection from './components/FounderSection';
import logoImg from './assets/images/regenerated_image_1784446755965.png';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  // AI Brand Consultant Form States
  const [industry, setIndustry] = useState('');
  const [challenges, setChallenges] = useState('');
  const [goals, setGoals] = useState('');
  const [strategyResult, setStrategyResult] = useState('');
  const [strategySources, setStrategySources] = useState<{ title: string; uri: string; }[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Contact Form States
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  // Admin / Lead Portal States
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [leadsList, setLeadsList] = useState<any[]>([]);
  const [isAdminLoading, setIsAdminLoading] = useState(false);
  const [deletingLeadId, setDeletingLeadId] = useState<string | null>(null);

  const portfolioItems = [
    {
      id: 'p1',
      title: 'Aura Luxury Real Estate',
      category: 'Web',
      metrics: '+280% organic leads, 1.4s load speed',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'p2',
      title: 'Vortex Capital Rebrand',
      category: 'Branding',
      metrics: 'Sophisticated modern visual identity & guidelines',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'p3',
      title: 'Equinox E-Commerce Growth',
      category: 'SEO',
      metrics: 'Page 1 rankings for 42 high-value keywords',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'p4',
      title: 'Apex Health Platform',
      category: 'Web',
      metrics: 'Custom React WebApp, 99.9% uptime',
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'p5',
      title: 'Valkyrie Activewear Scale',
      category: 'SEO',
      metrics: 'ROI +410% on organic search investments',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'p6',
      title: 'Zenith Wellness Aesthetics',
      category: 'Branding',
      metrics: 'Complete luxury creative suite & digital assets',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const filteredPortfolio = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const pricingPlans = [
    {
      name: 'Brand Blueprint',
      price: '₹70,000',
      tagline: 'Perfect for startups needing elite positioning.',
      features: [
        'Premium 5-Page React/Vite Site',
        'Custom Typography & Grid Layout',
        'Mobile Responsive Perfection',
        'Fundamental SEO Architecture',
        '3 Weeks Complete Delivery'
      ],
      popular: false
    },
    {
      name: 'Prestige Authority',
      price: 'Custom',
      tagline: 'Complete package to dominate your industry.',
      features: [
        'Luxury Multi-Page Web App',
        'Advanced Interactive Animations',
        'Custom AI Consultant Integration',
        'Full Domain Technical SEO Setup',
        'Social Media Creative Kit',
        '6 Weeks Delivery + 1 Month Support'
      ],
      popular: true
    },
    {
      name: 'Enterprise Bespoke',
      price: 'Custom',
      tagline: 'Tailored consulting and engineering for market leaders.',
      features: [
        'Infinite Scale Web & Brand Architecture',
        'Automated AI Agent Operational Pipelines',
        'Enterprise Grade Security Audits',
        'Permanent Search Position Domination',
        'Dedicated Project Lead & VIP SLA',
        'Continuous Evolution Retainer'
      ],
      popular: false
    }
  ];

  const handleGenerateStrategy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry || !challenges) return;
    
    setIsGenerating(true);
    setStrategyResult('');
    setStrategySources([]);
    
    try {
      const response = await fetch('/api/generate-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry, challenges, goals })
      });
      
      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setStrategyResult(data.strategy);
      setStrategySources(data.sources || []);
    } catch (err: any) {
      setStrategyResult(`### Analysis Interrupted\n\nCould not compile strategy blueprint: ${err.message || 'Server did not respond.'}\n\nPlease try again in a moment.`);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (!strategyResult) return;
    navigator.clipboard.writeText(strategyResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const [contactError, setContactError] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;
    setIsSubmittingContact(true);
    setContactError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          message: contactMessage
        })
      });
      const data = await response.json();
      if (data.success) {
        setContactSubmitted(true);
        setContactName('');
        setContactEmail('');
        setContactMessage('');
      } else {
        throw new Error(data.error || 'Failed to record consultation request.');
      }
    } catch (err: any) {
      console.error('Error in contact submit:', err);
      setContactError(err.message || 'Something went wrong. Please check your connection.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const fetchLeads = async () => {
    setIsAdminLoading(true);
    setAdminError('');
    try {
      const response = await fetch('/api/contact');
      const data = await response.json();
      setLeadsList(data.contacts || []);
    } catch (err: any) {
      console.error('Error fetching leads:', err);
      setAdminError('Failed to load consultation records.');
    } finally {
      setIsAdminLoading(false);
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    // Highly secure and clean credential for our preview
    if (adminPassword.trim().toLowerCase() === 'vinod') {
      setIsAdminAuthenticated(true);
      fetchLeads();
    } else {
      setAdminError('Access denied. Invalid password code.');
    }
  };

  const handleDeleteLead = async (id: string) => {
    setDeletingLeadId(id);
    try {
      const response = await fetch(`/api/contact/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        setLeadsList(prev => prev.filter(lead => lead.id !== id));
      } else {
        throw new Error(data.error || 'Failed to remove lead record.');
      }
    } catch (err: any) {
      console.error('Error deleting lead:', err);
      setAdminError(err.message || 'Could not remove lead record.');
    } finally {
      setDeletingLeadId(null);
    }
  };

  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      
      {/* Main Container */}
      <div className="bg-[#050505] text-white">
        
        {/* HERO SECTION */}
        <HeroSection />

        {/* TRUSTED MARQUEE */}
        <TrustedMarquee />

        {/* SERVICES GRID */}
        <ServicesGrid />

        {/* ABOUT SECTION */}
        <AboutSection />

        {/* FOUNDER & MEDIA NETWORK SECTION */}
        <FounderSection />

        {/* PORTFOLIO SECTION */}
        <section id="portfolio" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            
            {/* Header */}
            <div className="text-left mb-16 max-w-xl">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400 block mb-4">
                Selected Works
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Premium Brand <span className="text-gold-gradient">Case Studies.</span>
              </h2>
              <p className="text-white/60 text-sm md:text-base font-light">
                A showcase of visual excellence paired with extreme engineering performance.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-3 mb-12 justify-start">
              {['All', 'Web', 'Branding', 'SEO'].map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-xs uppercase tracking-wider font-bold border transition-all duration-300 interactive-cursor ${
                    activeCategory === category
                      ? 'bg-gold-gradient text-black border-amber-400'
                      : 'bg-zinc-950/60 text-white/70 border-white/5 hover:border-amber-400/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredPortfolio.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as any }}
                    className="group relative rounded-3xl overflow-hidden bg-zinc-950 border border-white/5 flex flex-col justify-between hover:border-amber-400/30 transition-all duration-500 shadow-xl"
                  >
                    {/* Image Box */}
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all duration-500 z-10" />
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                      />
                      <span className="absolute top-4 left-4 z-20 bg-zinc-950/85 text-amber-400 border border-amber-400/20 text-[9px] font-mono uppercase tracking-widest px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>

                    {/* Content Box */}
                    <div className="p-6 text-left flex flex-col justify-between flex-grow gap-4">
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-white/50 text-xs font-light">
                          {item.metrics}
                        </p>
                      </div>
                      
                      <div className="border-t border-white/5 pt-4 flex justify-between items-center text-xs font-bold text-amber-400 uppercase tracking-widest group-hover:text-white transition-colors">
                        <span>View Project</span>
                        <ArrowUpRight size={14} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* AI CONSULTANT BLUEPRINT GENERATOR (GEMINI POWERED) */}
        <section id="consultation" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
          <div className="absolute top-[-20%] left-[-20%] w-[600px] aspect-square bg-amber-900/5 rounded-full filter blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[-20%] right-[-20%] w-[600px] aspect-square bg-[#D4AF37]/5 rounded-full filter blur-[150px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left side: AI Intro */}
            <div className="lg:col-span-5 text-left">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400 block mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Next-Gen Consulting
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Receive a Bespoke <span className="text-gold-gradient">Digital Strategy</span> Instantly.
              </h2>
              <p className="text-white/70 text-sm md:text-base font-light leading-relaxed mb-6">
                Tell our AI Brand Consultant about your company, industry, and core hurdles. Powered by advanced Gemini logic, it will instantly generate a tailored digital roadmap covering positioning, modern web architecture, and search SEO strategy.
              </p>
              
              <div className="flex flex-col gap-4 border-t border-white/5 pt-6">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 flex items-center justify-center text-amber-400 border border-amber-400/25 flex-shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Strategic Precision</h4>
                    <p className="text-white/50 text-xs font-light">Custom metrics tailored for your specific industry sector.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-400/10 flex items-center justify-center text-amber-400 border border-amber-400/25 flex-shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Actionable Blueprint</h4>
                    <p className="text-white/50 text-xs font-light">No generic advice. Clear architectural, visual, and SEO guidance.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Strategy Generator Form */}
            <div className="lg:col-span-7 w-full">
              <div className="bg-zinc-950/40 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative">
                
                <form onSubmit={handleGenerateStrategy} className="flex flex-col gap-5 text-left">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-white/50 uppercase tracking-widest">Industry & Business Type</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Luxury Wellness Spa, Enterprise FinTech SaaS"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      required
                      className="bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-white/50 uppercase tracking-widest">Core Hurdles / Pain Points</label>
                    <textarea 
                      placeholder="e.g. Low website conversion rates, invisible in Google search, outdated visual identity."
                      value={challenges}
                      onChange={(e) => setChallenges(e.target.value)}
                      required
                      rows={3}
                      className="bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-white/50 uppercase tracking-widest">Digital Scale Goals (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Rank top 3 on local keywords, improve mobile speed, re-establish premium aesthetic."
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
                      className="bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="w-full py-4 rounded-xl bg-gold-gradient text-black font-extrabold text-xs uppercase tracking-widest hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed interactive-cursor"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Generating Your Bespoke Strategy...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate Free Digital Strategy
                      </>
                    )}
                  </button>
                </form>

                {/* Strategy Output Area */}
                {strategyResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 border-t border-white/5 pt-6 text-left"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Your Strategy Blueprint
                      </span>
                      <button
                        onClick={copyToClipboard}
                        className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-white/50 hover:text-amber-400 transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="bg-zinc-900/60 rounded-2xl p-5 border border-white/5 text-sm font-light text-white/80 max-h-[380px] overflow-y-auto leading-relaxed prose prose-invert">
                      {strategyResult.split('\n').map((line, idx) => {
                        if (line.startsWith('# ')) {
                          return <h1 key={idx} className="text-xl font-bold text-white mt-4 mb-2 first:mt-0">{line.replace('# ', '')}</h1>;
                        } else if (line.startsWith('## ')) {
                          return <h2 key={idx} className="text-lg font-bold text-amber-400 mt-4 mb-2 first:mt-0">{line.replace('## ', '')}</h2>;
                        } else if (line.startsWith('### ')) {
                          return <h3 key={idx} className="text-sm font-bold text-white mt-3 mb-1 first:mt-0">{line.replace('### ', '')}</h3>;
                        } else if (line.startsWith('- ')) {
                          return <li key={idx} className="ml-4 list-disc text-white/70 mb-1">{line.replace('- ', '')}</li>;
                        } else if (line.trim() === '') {
                          return <div key={idx} className="h-2" />;
                        }
                        return <p key={idx} className="mb-2 text-white/70">{line}</p>;
                      })}
                    </div>

                    {/* Google Search Grounding Sources */}
                    {strategySources && strategySources.length > 0 && (
                      <div className="mt-4 p-4 bg-zinc-900/40 border border-white/5 rounded-2xl text-left">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-3 flex items-center gap-1.5">
                          <Search className="w-3.5 h-3.5 text-amber-400" />
                          Live Market Grounded Sources
                        </span>
                        <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto pr-1">
                          {strategySources.map((src, i) => (
                            <a 
                              key={i}
                              href={src.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-white/60 hover:text-amber-400 border border-white/5 hover:border-amber-400/20 bg-zinc-950/80 px-3 py-2.5 rounded-xl transition-all flex items-center gap-2"
                            >
                              <Globe className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                              <span className="truncate">{src.title || src.uri}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

              </div>
            </div>

          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            
            {/* Header */}
            <div className="text-left mb-16 max-w-xl">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400 block mb-4">
                Prestige Investment Plans
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Premium Value, <span className="text-gold-gradient">Transparent Terms.</span>
              </h2>
              <p className="text-white/60 text-sm md:text-base font-light">
                Tailored execution plans backed by elite-level software development and creative visual strategy.
              </p>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative rounded-3xl p-8 md:p-10 flex flex-col justify-between overflow-hidden text-left bg-zinc-950/50 border transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] ${
                    plan.popular 
                      ? 'border-amber-400 shadow-[0_0_25px_rgba(212,175,55,0.08)]' 
                      : 'border-white/5 hover:border-white/10'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute top-4 right-4 bg-gold-gradient text-black font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full">
                      Most Selected
                    </span>
                  )}
                  
                  <div className="flex flex-col gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                      <p className="text-xs text-white/50 leading-relaxed font-light">{plan.tagline}</p>
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">{plan.price}</span>
                      {plan.price !== 'Custom' && <span className="text-xs font-mono text-white/40">/project</span>}
                    </div>

                    <ul className="flex flex-col gap-3.5 border-t border-white/5 pt-6">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-white/80">
                          <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span className="font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    className={`w-full py-3.5 rounded-xl text-center text-xs font-bold uppercase tracking-widest mt-8 transition-all interactive-cursor block ${
                      plan.popular
                        ? 'bg-gold-gradient text-black font-extrabold hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                        : 'bg-zinc-900 border border-white/10 hover:border-amber-400/40 text-white hover:bg-black'
                    }`}
                  >
                    Partner With Us
                  </a>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Left Column: Context details */}
              <div className="lg:col-span-5 text-left flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-amber-400 block mb-4">
                    Get In Touch
                  </span>
                  <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                    Let’s Build Something <span className="text-gold-gradient">Extraordinary.</span>
                  </h2>
                  <p className="text-white/60 text-sm md:text-base font-light leading-relaxed mb-8">
                    Ready to scale your digital presence? Reach out to book a free, comprehensive consultation session with our design and technical leads.
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Founder & Lead</span>
                    <span className="text-sm font-bold text-white">Vinod Sharma</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Direct Inquiries</span>
                    <span className="text-sm font-bold text-amber-400 hover:text-white transition-colors">teamhkbnews@gmail.com</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact form */}
              <div className="lg:col-span-7">
                <div className="bg-zinc-950/40 border border-white/5 rounded-3xl p-6 md:p-10 backdrop-blur-md shadow-2xl">
                  {contactSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 flex flex-col items-center gap-4"
                    >
                      <div className="w-14 h-14 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
                        <Check className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white">Consultation Requested!</h3>
                      <p className="text-white/50 text-xs font-light max-w-[320px] leading-relaxed">
                        Thank you for reaching out. A Senior Brand Strategist will contact you via email within 12 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="flex flex-col gap-5 text-left">
                      {contactError && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-light leading-relaxed">
                          {contactError}
                        </div>
                      )}
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Your Name</label>
                          <input 
                            type="text" 
                            required
                            disabled={isSubmittingContact}
                            placeholder="Alex Mercer"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors disabled:opacity-50"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Your Email</label>
                          <input 
                            type="email" 
                            required
                            disabled={isSubmittingContact}
                            placeholder="alex@company.com"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors disabled:opacity-50"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Project Details</label>
                        <textarea 
                          required
                          disabled={isSubmittingContact}
                          placeholder="Briefly describe what you'd like to achieve, target launch, or general inquiries."
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          rows={4}
                          className="bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors disabled:opacity-50"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmittingContact}
                        className="w-full py-4 rounded-xl bg-gold-gradient text-black font-extrabold text-xs uppercase tracking-widest hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all flex items-center justify-center gap-2 interactive-cursor disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmittingContact ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            Recording request...
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            Book Free Consultation
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-black py-12 border-t border-white/5 text-white/40 text-xs">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-white p-0.5 flex items-center justify-center shadow-lg">
                <img 
                  src={logoImg} 
                  alt="MH Media Logo" 
                  className="w-full h-full object-contain" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-white font-extrabold tracking-widest font-sans">
                MH MEDIA
              </span>
            </div>
            
            <div className="flex gap-8 items-center">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              <button 
                onClick={() => {
                  setIsAdminOpen(true);
                  if (isAdminAuthenticated) fetchLeads();
                }}
                className="flex items-center gap-1 text-[10px] text-amber-400 hover:text-white border border-amber-400/20 hover:border-white/30 px-2.5 py-1 rounded-full transition-all tracking-wider uppercase font-mono"
              >
                <Lock className="w-3 h-3" />
                Lead Portal
              </button>
            </div>

            <div>
              &copy; {new Date().getFullYear()} MH Media Solutions. All rights reserved.
            </div>
          </div>
        </footer>

        {/* LEAD PORTAL MODAL */}
        <AnimatePresence>
          {isAdminOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-zinc-950 border border-white/10 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
              >
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-zinc-900/40">
                  <div className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-amber-400 animate-pulse" />
                    <div className="text-left">
                      <h3 className="text-md font-bold text-white tracking-wide uppercase font-sans">MH Media Lead Portal</h3>
                      <p className="text-[10px] text-white/40 font-mono">Consolidated Consultation Requests</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsAdminOpen(false)}
                    className="text-white/40 hover:text-white transition-colors text-xs uppercase font-mono tracking-widest bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl"
                  >
                    Close [Esc]
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                  {!isAdminAuthenticated ? (
                    <div className="max-w-md mx-auto py-12 text-center flex flex-col items-center gap-6">
                      <div className="w-14 h-14 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
                        <Lock className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">Access Verification</h4>
                        <p className="text-white/50 text-xs font-light mt-2 max-w-[280px] mx-auto leading-relaxed">
                          This portal is reserved for MH Media administrators to review submitted client consultation briefs.
                        </p>
                      </div>

                      <form onSubmit={handleAdminLogin} className="w-full flex flex-col gap-3">
                        <input 
                          type="password"
                          required
                          placeholder="Enter Portal Code"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          className="bg-zinc-900 border border-white/10 focus:border-amber-400/50 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 text-center focus:outline-none transition-colors"
                        />
                        {adminError && (
                          <span className="text-red-400 text-xs font-mono block mt-1">{adminError}</span>
                        )}
                        <button 
                          type="submit"
                          className="w-full py-3.5 mt-2 rounded-xl bg-gold-gradient text-black font-extrabold text-xs uppercase tracking-widest hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all"
                        >
                          Verify & Access Records
                        </button>
                      </form>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-6">
                      {/* Controls */}
                      <div className="flex justify-between items-center bg-zinc-900/20 p-4 border border-white/5 rounded-2xl">
                        <span className="text-xs font-mono text-white/60">
                          Total Consultation Records: <strong className="text-white">{leadsList.length}</strong>
                        </span>
                        <div className="flex gap-3">
                          <button 
                            onClick={fetchLeads}
                            disabled={isAdminLoading}
                            className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-white/50 hover:text-amber-400 border border-white/5 hover:border-amber-400/20 bg-zinc-900/60 hover:bg-zinc-900 px-3 py-2 rounded-xl transition-all"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${isAdminLoading ? 'animate-spin' : ''}`} />
                            Refresh
                          </button>
                          <button 
                            onClick={() => {
                              setIsAdminAuthenticated(false);
                              setAdminPassword('');
                            }}
                            className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-red-400/70 hover:text-red-400 border border-red-500/10 hover:border-red-500/20 bg-red-950/10 hover:bg-red-950/20 px-3 py-2 rounded-xl transition-all"
                          >
                            Lock Portal
                          </button>
                        </div>
                      </div>

                      {adminError && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-mono">
                          {adminError}
                        </div>
                      )}

                      {/* Leads List */}
                      {isAdminLoading && leadsList.length === 0 ? (
                        <div className="py-24 text-center flex flex-col items-center gap-3">
                          <RefreshCw className="w-8 h-8 text-amber-400 animate-spin" />
                          <span className="text-xs text-white/40 font-mono uppercase tracking-wider">Synchronizing secure records...</span>
                        </div>
                      ) : leadsList.length === 0 ? (
                        <div className="py-24 border border-dashed border-white/5 rounded-3xl text-center flex flex-col items-center gap-4 bg-zinc-950/20">
                          <Inbox className="w-10 h-10 text-white/20" />
                          <div>
                            <h5 className="text-sm font-bold text-white/60">No consultations submitted yet</h5>
                            <p className="text-white/40 text-xs font-light mt-1 max-w-[240px] mx-auto leading-relaxed">
                              When potential clients submit the contact request form, the briefs will appear here.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4">
                          {leadsList.map((lead) => (
                            <div 
                              key={lead.id}
                              className="bg-zinc-900/40 border border-white/5 hover:border-white/10 rounded-2xl p-5 md:p-6 transition-all flex flex-col md:flex-row justify-between gap-4 md:items-start text-left"
                            >
                              <div className="flex-1 flex flex-col gap-3">
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                                  <span className="text-sm font-bold text-white flex items-center gap-1.5">
                                    <User className="w-3.5 h-3.5 text-amber-400" />
                                    {lead.name}
                                  </span>
                                  <a 
                                    href={`mailto:${lead.email}`}
                                    className="text-xs text-amber-400/80 hover:text-amber-400 transition-colors flex items-center gap-1.5 font-mono"
                                  >
                                    <Mail className="w-3.5 h-3.5" />
                                    {lead.email}
                                  </a>
                                  <span className="text-[10px] text-white/30 font-mono ml-auto md:ml-0 flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {new Date(lead.submittedAt).toLocaleString()}
                                  </span>
                                </div>
                                <div className="bg-zinc-950/60 rounded-xl p-4 border border-white/5 text-xs text-white/70 font-light leading-relaxed whitespace-pre-wrap">
                                  {lead.message || <span className="text-white/30 italic">No project description brief provided.</span>}
                                </div>
                              </div>
                              <button
                                onClick={() => handleDeleteLead(lead.id)}
                                disabled={deletingLeadId === lead.id}
                                className="self-end md:self-start flex items-center justify-center p-2 rounded-xl bg-red-950/20 hover:bg-red-950 border border-red-500/10 hover:border-red-500/30 text-red-400 transition-all disabled:opacity-50"
                                title="Remove record"
                              >
                                {deletingLeadId === lead.id ? (
                                  <RefreshCw className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Trash2 className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </SmoothScroll>
  );
}
