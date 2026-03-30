import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { 
  Flame, Utensils, Trees, CheckCircle2, Calendar, 
  Users, Wallet, Home, Check, MapPin, Heart
} from 'lucide-react';
import { IMG_boardwalk_hand_in_hand, IMG_campfire_boys, IMG_chairs_lake, IMG_mountains_georgia, IMG_pizza_selfie, IMG_seated_sand_portrait, IMG_sunset_kiss } from './embedded-images';
import { SpeedInsights } from '@vercel/speed-insights/react';

// --- Shared Utilities & Hooks --- //

// Noise Texture (Film Grain)
const GrainOverlay = () => (
  <div 
    className="fixed inset-0 z-50 pointer-events-none opacity-[0.035] md:mix-blend-overlay mix-blend-normal transform-gpu will-change-transform"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
    }}
  />
);

// Advanced Floating Spotlight Cursor
const DynamicCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('button, a, .interactive'));
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        animate={{ 
          x: position.x - 20, 
          y: position.y - 20, 
          scale: isHovering ? 2.5 : 1,
          opacity: isHovering ? 0.5 : 0.8
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28, mass: 0.2 }}
        className="fixed w-10 h-10 border border-white/20 rounded-full z-[100] pointer-events-none hidden md:block mix-blend-screen transform-gpu will-change-transform"
      />
      <motion.div
        animate={{ x: position.x - 400, y: position.y - 400 }}
        transition={{ type: "spring", stiffness: 60, damping: 30, mass: 1 }}
        className="fixed w-[800px] h-[800px] rounded-full pointer-events-none hidden md:block z-0 mix-blend-screen transform-gpu will-change-transform"
        style={{
          background: 'radial-gradient(circle at center, rgba(230,200,150,0.04) 0%, transparent 60%)'
        }}
      />
    </>
  );
};

// Premium Spotlight Feature Card
const SpotlightCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const opacity = useSpring(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (!divRef.current || isFocused) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => { setIsFocused(true); opacity.set(1); };
  const handleBlur = () => { setIsFocused(false); opacity.set(0); };
  const handleMouseEnter = () => { opacity.set(1); };
  const handleMouseLeave = () => { opacity.set(0); };

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative rounded-[2rem] border border-white/10 bg-[#0D0D0D] overflow-hidden group ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.08), transparent 40%)`,
        }}
      />
      <div className="relative h-full w-full z-10 p-10 bg-gradient-to-b from-white/[0.03] to-transparent">
        {children}
      </div>
    </motion.div>
  );
};

// Masked Word Reveal Animation
const AnimatedText = ({ text, className = "" }: { text: string, className?: string }) => {
  const words = text.split(" ");
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
        hidden: {},
      }}
      className={`flex flex-wrap ${className}`}
    >
      {words.map((word, index) => (
        <span key={index} className="overflow-hidden pb-2 mr-[0.25em]">
          <motion.span
            variants={{
              hidden: { y: "150%", filter: "blur(4px)", rotateZ: 5 },
              visible: { y: "0%", filter: "blur(0px)", rotateZ: 0 }
            }}
            transition={{ type: "spring", damping: 30, stiffness: 200, mass: 1.5 }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
};

// Smooth Generic Reveal
const Reveal = ({ children, delay = 0, className = "", ...props }: { children: React.ReactNode, delay?: number, className?: string, [key: string]: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
    {...props}
  >
    {children}
  </motion.div>
);

// Magnetic Hover Button wrapper
const MagneticButton = ({ children, onClick, className = "", primary = false }: any) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    setPosition({ x: (clientX - (left + width / 2)) * 0.2, y: (clientY - (top + height / 2)) * 0.2 });
  };
  const reset = () => setPosition({ x: 0, y: 0 });

  const baseStyles = "relative px-10 py-5 rounded-2xl font-medium tracking-wide transition-all overflow-hidden group interactive";
  const colors = primary 
    ? "bg-white text-black hover:scale-[1.02] shadow-[0_0_40px_-10px_rgba(255,255,255,0.4)]" 
    : "border border-white/20 text-white hover:bg-white/5 hover:border-white/40";

  return (
    <motion.button
      ref={ref} onClick={onClick} onMouseMove={handleMouse} onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`${baseStyles} ${colors} ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

// Checkbox / Radio item with SVG Path animation & Hover glows
const PollOption = ({ label, selected, onClick, type = 'radio', hint = '' }: any) => (
  <motion.button
    type="button" onClick={onClick} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 400, damping: 25 }}
    className={`w-full text-left px-6 py-5 rounded-2xl border transition-all duration-300 relative overflow-hidden group flex items-start justify-between interactive
      ${selected ? 'bg-white/10 border-white/50 shadow-[0_0_20px_-10px_rgba(255,255,255,0.3)]' : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/[0.08]'} 
      font-light`}
  >
    <div className="flex-1 pr-4">
      <span className={selected ? 'text-white font-medium tracking-wide' : 'text-white/80 group-hover:text-white transition-colors tracking-wide'}>
        {label}
      </span>
      {hint && <span className="block text-sm mt-1.5 text-white/40">{hint}</span>}
    </div>
    
    <div className={`mt-0.5 shrink-0 flex items-center justify-center transition-all duration-300
      ${type === 'checkbox' ? 'w-6 h-6 rounded-md border-2' : 'w-6 h-6 rounded-full border-2'}
      ${selected ? 'border-white bg-white text-black' : 'border-white/20 group-hover:border-white/40'}
    `}>
      {selected && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 25 }}>
          <Check size={16} strokeWidth={4} />
        </motion.div>
      )}
    </div>
  </motion.button>
);

// Wedding Countdown Component
const WeddingCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const weddingDate = new Date('2026-11-08T00:00:00').getTime();
    const update = () => {
      const now = new Date().getTime();
      const diff = weddingDate - now;
      if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="relative z-10 py-20 md:py-28 px-6">
      {/* Subtle glow behind the section */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] rounded-full bg-white/[0.015] blur-[100px]" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-white/20" />
            <div className="w-12 h-px bg-white/20" />
          </div>
          <h3 className="text-[10px] md:text-[11px] font-bold tracking-[0.4em] uppercase text-white/40 mb-4">Wedding Countdown</h3>
          <p className="text-lg md:text-xl text-white/50 font-light mb-12">November 8, 2026</p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="grid grid-cols-4 gap-3 md:gap-5 max-w-lg mx-auto">
            {units.map((unit, i) => (
              <div key={unit.label} className="relative group">
                <div className="relative rounded-2xl md:rounded-3xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-white/15 hover:bg-white/[0.04] aspect-square flex flex-col items-center justify-center">
                  {/* Inner subtle gradient */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
                  <motion.span
                    key={unit.value}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative block text-2xl md:text-4xl lg:text-5xl font-light tracking-tight text-white tabular-nums"
                  >
                    {String(unit.value).padStart(2, '0')}
                  </motion.span>
                  <span className="relative block text-[7px] md:text-[9px] uppercase tracking-[0.2em] text-white/30 font-medium mt-1.5 md:mt-2">
                    {unit.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-12 flex items-center justify-center gap-3">
            <div className="w-8 h-px bg-white/10" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/20 font-medium">Until the big day</span>
            <div className="w-8 h-px bg-white/10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

// --- Main App --- //

export default function App() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 400]);
  const heroScale = useTransform(scrollY, [0, 1000], [1, 1.1]);
  const headerOpacity = useTransform(scrollY, [0, 200], [0, 1]);
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', status: '', weekends: [] as string[], format: '',
    budget: '', transport: '', activities: [] as string[], setup: [] as string[],
    saturdayNight: '', strippers: '', depositTiming: '', depositAmount: '', anythingElse: ''
  });

  const handleCheckbox = (f: 'weekends' | 'activities' | 'setup', v: string) => setFormData(p => ({ ...p, [f]: p[f].includes(v) ? p[f].filter(x => x !== v) : [...p[f], v] }));
  const handleRadio = (f: keyof typeof formData, v: string) => setFormData(p => ({ ...p, [f]: v }));
  const handleText = (e: any) => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    // Client-side validation
    if (!formData.name.trim()) { setSubmitError('Please enter your name.'); return; }
    if (!formData.status) { setSubmitError('Please select your status.'); return; }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/submit-poll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="bg-[#050505] text-white font-sans selection:bg-white selection:text-black">
      <GrainOverlay />
      <DynamicCursor />

      {/* Ambient Depth Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden md:mix-blend-screen mix-blend-normal opacity-60 transform-gpu will-change-transform">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#1b120c] md:blur-[140px] blur-[80px] transform-gpu will-change-transform" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-[#081711] md:blur-[150px] blur-[90px] transform-gpu will-change-transform" />
      </div>

      {/* Header */}
      <motion.header 
        style={{ backgroundColor: useTransform(headerOpacity, v => `rgba(5, 5, 5, ${v * 0.8})`) }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-8 py-5 md:py-6 backdrop-blur-2xl border-b border-white/[0.03] transition-colors"
      >
        <div className="text-xs font-bold tracking-[0.3em] uppercase opacity-90 font-serif">Gino’s BP</div>
        <div className="flex gap-5 md:gap-8">
          <button onClick={() => scrollTo('plan')} className="text-[10px] md:text-xs font-bold hover:text-white hover:opacity-100 transition-all uppercase tracking-[0.3em] opacity-50 interactive">Plan</button>
          <button onClick={() => scrollTo('poll')} className="text-[10px] md:text-xs font-bold hover:text-white hover:opacity-100 transition-all uppercase tracking-[0.3em] opacity-50 interactive">Poll</button>
        </div>
      </motion.header>      {/* ── New Hero Section (from 1223.html) ── */}
      <section id="hero" className="relative h-screen w-full overflow-hidden flex flex-col">
        {/* Hero Background */}
        <motion.div 
          style={{ y: heroY, scale: heroScale, transformOrigin: 'center center' }} 
          className="absolute inset-0 z-0 transform-gpu will-change-transform"
        >
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070" 
            referrerPolicy="no-referrer"
            alt="Mountain Landscape" 
            className="w-full h-full object-cover"
          />
          {/* Overlay gradient matching 1223.html */}
          <div 
            className="absolute inset-0" 
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.30) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.45) 100%)',
              backgroundColor: 'rgba(0,0,0,0.22)'
            }}
          />
        </motion.div>

        {/* Main Hero Content */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            {/* Eyebrow */}
            <span className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] font-medium mb-4 opacity-90">
              The Last Mountain Weekend
            </span>

            {/* Serif Title */}
            <h2 
              className="italic text-[3rem] md:text-[4.5rem] lg:text-[5rem] font-light leading-none mb-[-0.2em] relative z-20"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Gino's
            </h2>

            {/* Bold Title */}
            <h1 className="text-[3rem] md:text-[5rem] lg:text-[9rem] font-bold tracking-[-0.02em] leading-none uppercase relative z-10">
              Bachelor's
            </h1>

            {/* Meta Row */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 mt-8 mb-12 opacity-90">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase font-medium">
                <Calendar className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span>TBD (Take Poll)</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase font-medium">
                <MapPin className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span>North GA / Smokies</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('poll')}
                className="px-10 py-3 bg-white text-black rounded-full text-[11px] font-bold uppercase tracking-[0.15em] cursor-pointer transition-colors hover:bg-[#e5e5e5]"
              >
                Take the Poll
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('plan')}
                className="px-10 py-3 rounded-full text-[11px] font-bold uppercase tracking-[0.15em] cursor-pointer border border-white/40 backdrop-blur-md transition-colors hover:bg-white/10"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              >
                See the Plan
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Hero Footer */}
        <div className="relative z-20 flex flex-col items-center pb-12 px-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1, delay: 1 }}
            className="max-w-xl text-center text-[13px] leading-[1.7] opacity-70 font-light tracking-[0.03em]"
          >
            Put this together so it's easier to see where everyone's at on dates, budget, and what kind of trip we want to do for Gino. Nothing locked yet — just trying to make it easier to figure out.
          </motion.p>

          {/* Bouncing Chevron */}
          <motion.div 
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mt-8 opacity-40"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Wedding Countdown */}
      <WeddingCountdown />

      {/* Subtle Section Divider */}
      <div className="w-full flex justify-center py-4">
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      {/* Idea Section */}
      <section className="min-h-[50vh] md:min-h-[60vh] flex flex-col items-center justify-center px-5 md:px-6 py-20 md:py-32 relative z-10 w-full max-w-5xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-8 opacity-40">
            <div className="w-12 h-px bg-white" /><h3 className="text-[10px] font-bold tracking-[0.3em] uppercase">The idea</h3>
          </div>
          <AnimatedText text="A cabin weekend" className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tighter leading-tight" />
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif italic text-white/50 mb-8 md:mb-12">with the boys</h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-white/60 leading-[1.6] font-light max-w-4xl">
            Nothing crazy complicated. Good house, good views, grill, fire pit, a couple things to do during the day if we want, and plenty of time to just hang out. Mostly just trying to put together a really good weekend for Gino.
          </p>
        </Reveal>
      </section>

      {/* Feature grid - Updated to Spotlight Cards */}
      <section className="px-5 md:px-6 py-16 md:py-24 z-10 relative">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <Reveal delay={0.1}>
            <SpotlightCard className="h-full">
              <Flame className="w-12 h-12 text-white/40 mb-10 group-hover:scale-110 group-hover:text-amber-500/80 transition-all duration-700" strokeWidth={1} />
              <h4 className="text-3xl font-light tracking-tight mb-4">Fire pit nights</h4>
              <p className="text-white/50 text-xl leading-relaxed font-light">Sit outside, have a few drinks, smoke, talk shit, and hang out effortlessly.</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.2}>
            <SpotlightCard className="h-full">
              <Utensils className="w-12 h-12 text-white/40 mb-10 group-hover:scale-110 group-hover:text-emerald-500/80 transition-all duration-700" strokeWidth={1} />
              <h4 className="text-3xl font-light tracking-tight mb-4">Good food</h4>
              <p className="text-white/50 text-xl leading-relaxed font-light">Grill, order in, cook something, whatever makes sense. Main thing is the house accommodates it.</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.3}>
            <SpotlightCard className="h-full">
              <Trees className="w-12 h-12 text-white/40 mb-10 group-hover:scale-110 group-hover:text-blue-500/80 transition-all duration-700" strokeWidth={1} />
              <h4 className="text-3xl font-light tracking-tight mb-4">Mountain vibes</h4>
              <p className="text-white/50 text-xl leading-relaxed font-light">Fresh air, phenomenal views, slower pace, and enough around if we actually want to move.</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Masonic Gallery for Personal Photos */}
      <section className="px-5 md:px-6 py-20 md:py-32 z-10 relative">
        <div className="max-w-[1400px] w-full mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-6">
            <Reveal>
              <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-6">Visuals</h3>
              <AnimatedText text="Roughly the idea" className="text-5xl md:text-7xl font-light tracking-tighter" />
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-white/40 text-2xl max-w-md font-light">Good house, brilliant views, incredible weekend. That’s the entire goal right here.</p>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

            {/* Primary Feature: Campfire Boys - Wide hero to keep everyone */}
            <Reveal delay={0.1} className="md:col-span-12 relative group overflow-hidden rounded-[2.5rem] interactive aspect-[4/3] md:aspect-[21/9] shadow-2xl">
              <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-1000 pointer-events-none" />
              <div className="absolute inset-0 scale-[1.08] origin-left">
                <motion.img 
                  whileHover={{ scale: 1.05 }} transition={{ duration: 1.5, ease: 'easeOut' }}
                  src={IMG_campfire_boys}
                  className="w-full h-full object-cover object-top" 
                />
              </div>
            </Reveal>

            {/* Sunset Kiss - Scale 1.12 to crop out Insta arrows, Tall wrapper */}
            <Reveal delay={0.3} className="md:col-span-4 relative group overflow-hidden rounded-[2.5rem] interactive aspect-[3/4] shadow-2xl">
              <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-1000 pointer-events-none" />
              <div className="absolute inset-0 scale-[1.12] origin-center">
                <motion.img 
                  whileHover={{ scale: 1.05 }} transition={{ duration: 1.5, ease: 'easeOut' }}
                  src={IMG_sunset_kiss}
                  className="w-full h-full object-cover object-[center_40%]" 
                />
              </div>
            </Reveal>
            
            {/* Seated Sand Pier Shot - Pinned to bottom, Square to capture vertical space */}
             <Reveal delay={0.4} className="md:col-span-4 relative group overflow-hidden rounded-[2.5rem] interactive aspect-[3/4] shadow-2xl">
              <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-1000 pointer-events-none" />
              <div className="absolute inset-0 origin-bottom">
                <motion.img 
                  whileHover={{ scale: 1.05 }} transition={{ duration: 1.5, ease: 'easeOut' }}
                  src={IMG_seated_sand_portrait}
                  className="w-full h-full object-cover object-bottom" 
                />
              </div>
            </Reveal>

             {/* Pizza Selfie - Tall Wrapper */}
             <Reveal delay={0.5} className="md:col-span-4 relative group overflow-hidden rounded-[2.5rem] interactive aspect-[3/4] shadow-2xl">
              <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-1000 pointer-events-none" />
              <div className="absolute inset-0 scale-[1.05] origin-center">
                <motion.img 
                  whileHover={{ scale: 1.05 }} transition={{ duration: 1.5, ease: 'easeOut' }}
                  src={IMG_pizza_selfie}
                  className="w-full h-full object-cover object-[center_20%]" 
                />
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* "What we're figuring out" section */}
      <section className="py-16 md:py-24 px-5 md:px-6 z-10 relative">
        <div className="max-w-[1400px] w-full mx-auto">
          <Reveal>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Diagnostics</h3>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-light tracking-tighter text-center mb-16 md:mb-24 text-white/90">A few things we need to get a read on</h2>
          </Reveal>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-8">
            <Reveal delay={0.1}>
              <SpotlightCard>
                <div className="flex items-start gap-8">
                  <Users className="w-10 h-10 text-white/30 shrink-0" strokeWidth={1} />
                  <div>
                    <h4 className="text-2xl font-light mb-3 opacity-90">Who can make it</h4>
                    <p className="text-white/50 text-xl leading-relaxed font-light">Just getting a rough sense of who thinks they can come.</p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
            <Reveal delay={0.2}>
              <SpotlightCard>
                <div className="flex items-start gap-8">
                  <Calendar className="w-10 h-10 text-white/30 shrink-0" strokeWidth={1} />
                  <div>
                    <h4 className="text-2xl font-light mb-3 opacity-90">Which weekends work best</h4>
                    <p className="text-white/50 text-xl leading-relaxed font-light">Mostly just to see where dates line up.</p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
            <Reveal delay={0.3}>
              <SpotlightCard>
                <div className="flex items-start gap-8">
                  <Wallet className="w-10 h-10 text-white/30 shrink-0" strokeWidth={1} />
                  <div>
                    <h4 className="text-2xl font-light mb-3 opacity-90">Budget range</h4>
                    <p className="text-white/50 text-xl leading-relaxed font-light">Helps narrow down what kind of place actually makes sense.</p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
            <Reveal delay={0.4}>
              <SpotlightCard>
                <div className="flex items-start gap-8">
                  <Home className="w-10 h-10 text-white/30 shrink-0" strokeWidth={1} />
                  <div>
                    <h4 className="text-2xl font-light mb-3 opacity-90">What kind of setup we want</h4>
                    <p className="text-white/50 text-xl leading-relaxed font-light">House stuff, location, and a couple things people would actually want to do.</p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Destination options */}
      <section className="py-20 md:py-32 px-5 md:px-6 z-10 relative">
        <div className="max-w-[1400px] mx-auto">
          <Reveal>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Options</h3>
            <AnimatedText text="A few good directions to start with" className="text-3xl md:text-4xl lg:text-6xl font-light tracking-tighter text-center mb-16 md:mb-24 justify-center" />
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { 
                name: "North Georgia", status: "Main option",
                desc: "Probably the easiest place to start. Mountains, cabins, easier from Florida, and a good mix of nice houses and stuff to do.",
                img: IMG_mountains_georgia
              },
              { 
                name: "Smokies / East TN", status: "Backup",
                desc: "Also a solid option if we want more cabin choices and a little more around nearby.",
                img: "https://images.unsplash.com/photo-1596750763499-527b2cfefb0d?auto=format&fit=crop&q=80&w=800"
              },
              { 
                name: "ATL lake house", status: "Possible",
                desc: "Possible wildcard if that becomes a real option. Not counting on it, but worth keeping in mind.",
                img: IMG_chairs_lake
              }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -10 }} className="group cursor-default block h-full interactive">
                  <div className="aspect-[3/4] rounded-[2rem] overflow-hidden mb-8 relative border border-white/5 shadow-2xl">
                    <motion.img 
                      whileHover={{ scale: 1.1 }} transition={{ duration: 1.5, ease: "easeOut" }}
                      src={item.img} alt={item.name} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                    />
                    <div className="absolute top-6 left-6">
                      <span className="px-5 py-2.5 backdrop-blur-2xl bg-[#050505]/60 rounded-full text-[10px] uppercase tracking-[0.2em] text-white border border-white/10 font-bold">
                        {item.status}
                      </span>
                    </div>
                  </div>
                  <h4 className="text-3xl font-light tracking-tight mb-4">{item.name}</h4>
                  <p className="text-white/50 text-xl leading-relaxed font-light">{item.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rough plan / itinerary section */}
      <section id="plan" className="py-24 md:py-40 relative z-10 w-full">
        <div className="absolute inset-0 bg-white/[0.01] border-y border-white/[0.03] backdrop-blur-sm -z-10" />
        <div className="max-w-4xl w-full mx-auto px-5 md:px-6">
          <Reveal>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Rough plan</h3>
            <AnimatedText text="Probably something like this" className="text-4xl md:text-6xl font-light tracking-tighter text-center mb-32 justify-center" />
          </Reveal>
          
          <div className="space-y-24 relative pl-4 md:pl-0">
            {/* Timeline Line */}
            <div className="absolute left-[8px] md:left-[23px] top-6 bottom-10 w-[2px] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />

            {[
              {
                day: "Friday", title: "Roll in",
                items: ["Get there / check in", "Figure out rooms", "Grocery / beer run", "Grill or order food", "Fire pit / hang out"]
              },
              {
                day: "Saturday", title: "Do one real thing, then enjoy the house",
                items: ["Coffee / slow start", "ATV, hike, lake, or whatever makes the most sense", "Come back / clean up", "Big dinner", "Hang outside / smoke / drinks / see where the night goes"]
              },
              {
                day: "Sunday", title: "Slow morning",
                items: ["Breakfast / leftovers / coffee", "Sit outside and do nothing for a bit", "Pack up", "Head home"]
              },
              {
                day: "Optional Monday", title: "Bonus day if we do the longer version", isFaded: true,
                items: ["Sleep in", "One easy move", "Head back later"]
              }
            ].map((block, i) => (
              <Reveal key={i} delay={0.1}>
                <div className={`relative pl-12 md:pl-24 ${block.isFaded ? 'opacity-40' : ''}`}>
                  <div className="absolute left-[-2px] md:left-[13px] top-2 w-5 h-5 rounded-full bg-white ring-[8px] ring-[#050505] shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-[0.3em] mb-4 block">{block.day}</span>
                  <h4 className="text-3xl md:text-4xl font-light tracking-tight mb-8 text-white">{block.title}</h4>
                  <ul className="text-white/50 leading-relaxed font-light text-xl space-y-4">
                    {block.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-4">
                        <span className="text-white/20 mt-1.5">—</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* House section with Glassmorphic tags */}
      <section className="py-20 md:py-32 px-5 md:px-6 z-10 relative">
        <div className="max-w-5xl mx-auto w-full">
          <Reveal>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-6">House stuff</h3>
            <AnimatedText text="Main thing is just getting a place that feels right" className="text-3xl md:text-4xl lg:text-6xl font-light tracking-tighter mb-8 md:mb-10 leading-[1.1]" />
            <p className="text-xl md:text-2xl text-white/50 leading-[1.6] max-w-4xl mb-14 md:mb-20 font-light">
              Doesn’t need to be over the top, just something we’ll all actually be happy with. Good common space, grill, fire pit, enough room, nice outside setup, and ideally a few extras that make the house fun even when we’re doing absolutely nothing.
            </p>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="flex flex-wrap gap-4">
              {[
                "Grill", "Fire pit", "Big TV", "Hot tub", "Good deck / outside setup", 
                "Game room", "Nice view", "Basketball court if possible", 
                "Trails nearby", "ATV nearby"
              ].map((tag, i) => (
                <motion.span 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)", y: -5 }}
                  key={i} 
                  className="px-8 py-4 rounded-full border border-white/10 bg-white/[0.03] text-lg font-light tracking-wide text-white/90 cursor-default transition-colors duration-300 backdrop-blur-2xl shadow-xl interactive"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Poll section - Polished and Premium */}
      <section id="poll" className="py-24 md:py-40 px-4 md:px-6 z-10 relative">
        <div className="max-w-3xl mx-auto w-full bg-[#0D0D0D]/60 backdrop-blur-3xl border border-white/5 rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 shadow-[0_0_100px_-20px_rgba(0,0,0,1)]">
          <Reveal>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40 mb-6 text-center">Poll</h3>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tighter mb-6 md:mb-8 text-center bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">If you get a sec, fill this out</h2>
            <p className="text-lg md:text-xl text-white/50 text-center mb-14 md:mb-20 font-light leading-relaxed max-w-lg mx-auto">
              Just helps get a better sense of dates, budget, and what kind of trip people are up for. Nothing locked yet.
            </p>
          </Reveal>

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="text-center flex flex-col items-center justify-center min-h-[400px]"
              >
                <motion.div 
                  initial={{ rotate: -90, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="w-24 h-24 bg-gradient-to-tr from-white/10 to-white/5 rounded-full flex items-center justify-center mb-10 border border-white/20 shadow-[0_0_50px_-10px_rgba(255,255,255,0.2)]"
                >
                  <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-4xl font-light tracking-tight mb-4 text-white">Got it — helps a lot.</h3>
                <p className="text-2xl text-white/40 font-light">I’ll use this to narrow things down.</p>
              </motion.div>
            ) : (
              <motion.form 
                key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: 'blur(10px)' }}
                onSubmit={handleSubmit} className="space-y-16"
              >
                {/* 1. Contact Info */}
                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">Contact Info</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input 
                      type="text" name="name" required value={formData.name} onChange={handleText}
                      className="w-full sm:col-span-2 interactive bg-[#050505]/50 border border-white/10 rounded-2xl px-6 py-6 focus:outline-none focus:border-white/50 focus:bg-white/[0.05] transition-all text-xl font-light shadow-inner"
                      placeholder="Your name"
                    />
                    <input 
                      type="email" name="email" required value={formData.email} onChange={handleText}
                      className="w-full interactive bg-[#050505]/50 border border-white/10 rounded-2xl px-6 py-6 focus:outline-none focus:border-white/50 focus:bg-white/[0.05] transition-all text-xl font-light shadow-inner"
                      placeholder="Email address"
                    />
                    <input 
                      type="tel" name="phone" required value={formData.phone} onChange={handleText}
                      className="w-full interactive bg-[#050505]/50 border border-white/10 rounded-2xl px-6 py-6 focus:outline-none focus:border-white/50 focus:bg-white/[0.05] transition-all text-xl font-light shadow-inner"
                      placeholder="Phone number"
                    />
                  </div>
                </div>

                {/* Iterate normal form elements using PollOption precisely */}
                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">Where are you at right now?</label>
                  <p className="text-white/40 mt-1 font-light">Just put whatever feels most accurate right now.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {["In", "Probably in", "Maybe", "Can’t do it"].map(opt => (
                      <PollOption key={opt} label={opt} selected={formData.status === opt} onClick={() => handleRadio('status', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">Which weekends work?</label>
                  <div className="space-y-4">
                    {["Sept 25–27", "Oct 2–4", "Oct 16–18"].map(opt => (
                      <PollOption key={opt} label={opt} type="checkbox" selected={formData.weekends.includes(opt)} onClick={() => handleCheckbox('weekends', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">What format works best for you?</label>
                  <div className="space-y-4">
                    {["2 nights", "2 nights + early arrival if it works", "I’m good either way"].map(opt => (
                      <PollOption key={opt} label={opt} selected={formData.format === opt} onClick={() => handleRadio('format', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">What all-in range feels about right for you?</label>
                  <p className="text-white/40 mt-1 font-light">Roughly including house, travel, food/drinks, and whatever we do.</p>
                  <div className="grid grid-cols-2 gap-4">
                    {["Under $500", "$500–700", "$700–900", "$900+"].map(opt => (
                      <PollOption key={opt} label={opt} selected={formData.budget === opt} onClick={() => handleRadio('budget', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">How would you probably get there?</label>
                  <div className="grid grid-cols-2 gap-4">
                    {["Drive", "Fly if needed", "Either", "Need a ride"].map(opt => (
                      <PollOption key={opt} label={opt} selected={formData.transport === opt} onClick={() => handleRadio('transport', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">What would you actually be into?</label>
                  <div className="space-y-4">
                    {["ATV / UTV", "Hiking", "Lake / boat day", "Brewery / town stop", "Mostly just hanging at the house"].map(opt => (
                      <PollOption key={opt} label={opt} type="checkbox" selected={formData.activities.includes(opt)} onClick={() => handleCheckbox('activities', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">What do you care about most in the place?</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {["Grill", "Fire pit", "Big TV", "Hot tub", "Great view", "Game room", "Basketball court", "Nearby trails"].map(opt => (
                      <PollOption key={opt} label={opt} type="checkbox" selected={formData.setup.includes(opt)} onClick={() => handleCheckbox('setup', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight">What’s the Saturday night looking like?</label>
                  <div className="space-y-4">
                    {["Chill", "Drinks and hang", "Let’s have a night", "I’ll know when I get there"].map(opt => (
                       <PollOption key={opt} label={opt} selected={formData.saturdayNight === opt} onClick={() => handleRadio('saturdayNight', opt)} />
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="block text-2xl font-light tracking-tight flex items-center gap-3">Hiring strippers? <span className="text-3xl grayscale">👀</span></label>
                  <div className="space-y-4">
                    {["No lol", "Maybe if Chris is funding it", "Let’s keep it moving"].map(opt => (
                      <PollOption key={opt} label={opt} selected={formData.strippers === opt} onClick={() => handleRadio('strippers', opt)} />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/5 pt-12">
                  <div className="space-y-6">
                    <label className="block text-2xl font-light tracking-tight">Mid-April for a first deposit?</label>
                    <div className="space-y-4">
                      {["Yes", "Probably", "Depends on total cost", "Not sure yet"].map(opt => (
                        <PollOption key={opt} label={opt} selected={formData.depositTiming === opt} onClick={() => handleRadio('depositTiming', opt)} />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <label className="block text-2xl font-light tracking-tight">What first deposit feels reasonable?</label>
                    <div className="space-y-4">
                      {["$100", "$150", "$200", "Depends on the place"].map(opt => (
                        <PollOption key={opt} label={opt} selected={formData.depositAmount === opt} onClick={() => handleRadio('depositAmount', opt)} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6 border-t border-white/5 pt-12">
                  <label className="block text-2xl font-light tracking-tight">Anything else?</label>
                  <textarea 
                    name="anythingElse" value={formData.anythingElse} onChange={handleText} rows={4}
                    className="w-full interactive bg-[#050505]/50 border border-white/10 rounded-2xl px-6 py-6 focus:outline-none focus:border-white/50 focus:bg-white/[0.05] transition-all text-xl font-light resize-none shadow-inner"
                    placeholder="Ideas, restrictions, strong opinions, whatever."
                  />
                </div>

                <div className="pt-20 text-center relative pointer-events-auto">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                  {/* Error message */}
                  <AnimatePresence>
                    {submitError && (
                      <motion.p
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="text-red-400/80 text-sm font-light mb-6"
                      >
                        {submitError}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <MagneticButton primary onClick={() => {}} className={`w-full md:w-auto px-24 py-6 shadow-[0_0_50px_-10px_rgba(255,255,255,0.3)] ${isSubmitting ? 'opacity-50 pointer-events-none' : ''}`}>
                    <button type="submit" disabled={isSubmitting} className="w-full font-medium text-xl flex items-center justify-center gap-3">
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white/70" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Submitting…
                        </>
                      ) : 'Submit'}
                    </button>
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Footer */}
      {/* Section Divider Before Footer */}
      <div className="w-full flex justify-center py-4">
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <footer className="py-20 md:py-32 px-6 text-center z-10 relative">
        <div className="flex flex-col items-center gap-4">
          <Heart className="w-4 h-4 text-white/15" strokeWidth={1.5} />
          <span className="opacity-30 text-[10px] tracking-[0.4em] uppercase font-bold">Just keeping all of this in one place</span>
        </div>
      </footer>
      <SpeedInsights />
    </div>
  );
}
