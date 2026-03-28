/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Mountain, 
  Flame, 
  UtensilsCrossed, 
  Calendar, 
  MapPin, 
  ChevronDown, 
  Wind,
  Moon,
  Coffee,
  Users,
  DollarSign,
  Home,
  CheckCircle2,
  Car,
  Plane,
  Target,
  MessageSquare,
  Clock,
  Plus,
  Minus
} from 'lucide-react';
import { useRef, useState } from 'react';
import { cn } from './lib/utils';

const IMAGES = {
  hero: "/mountains-georgia.jpg",
  cabin: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000",
  fire: "https://images.unsplash.com/photo-1521230690277-45782d836594?auto=format&fit=crop&q=80&w=1000",
  grill: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1000",
  scenery: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000",
  northGA: "/mountains-georgia.jpg",
  smokies: "https://images.unsplash.com/photo-1596750763499-527b2cfefb0d?auto=format&fit=crop&q=80&w=1000",
  lakeHouse: "/chairs-lake.jpg",
  sunsetKiss: "/sunset-kiss.jpg",
  seatedPortrait: "/seated-sand-portrait.jpg",
  campfire: "/campfire-boys.jpg",
  pizzaSelfie: "/pizza-selfie.jpg",
  boardwalk: "/boardwalk-hand-in-hand.jpg",
  whiskey: "https://images.unsplash.com/photo-1527281405159-35d5b5d7114c?auto=format&fit=crop&q=80&w=1000",
};

const CONTENT = {
  nav: {
    logo: "Gino's BP",
    itinerary: "Plan",
    rsvp: "Poll"
  },
  hero: {
    subtitle: "The Last Mountain Weekend",
    title: "Gino's",
    titleAccent: "Bachelor",
    dates: "TBD (Take Poll)",
    location: "North GA / Smokies",
    ctaPrimary: "Take the Poll",
    ctaSecondary: "See the Plan"
  },
  vision: {
    subtitle: "The Idea",
    heading: "A cabin weekend with the boys",
    description: "Nothing crazy complicated. Good house, good views, grill, fire pit, a couple things to do during the day if we want, and plenty of time to just hang out. Mostly just trying to put together a really good weekend for Gino."
  },
  features: [
    { title: "Fire pit nights", desc: "Sit outside, have a few drinks, smoke, talk shit, and hang out effortlessly.", img: IMAGES.fire, icon: <Flame className="w-6 h-6" /> },
    { title: "Good food", desc: "Grill, order in, cook something, whatever makes sense. Main thing is the house accommodates it.", img: IMAGES.grill, icon: <UtensilsCrossed className="w-6 h-6" /> },
    { title: "Mountain vibes", desc: "Fresh air, phenomenal views, slower pace, and enough around if we actually want to move.", img: IMAGES.scenery, icon: <Mountain className="w-6 h-6" /> }
  ],
  lockingIn: {
    subtitle: "Diagnostics",
    heading: "A few things we need to get a read on",
    items: [
      { title: "Headcount", value: "Who can make it", desc: "Just getting a rough sense of who thinks they can come.", icon: <Users className="w-5 h-5" /> },
      { title: "Timing", value: "Which weekends work best", desc: "Mostly just to see where dates line up.", icon: <Calendar className="w-5 h-5" /> },
      { title: "Budget", value: "Budget range", desc: "Helps narrow down what kind of place actually makes sense.", icon: <DollarSign className="w-5 h-5" /> },
      { title: "Setup", value: "What kind of setup we want", desc: "House stuff, location, and a couple things people would actually want to do.", icon: <Home className="w-5 h-5" /> }
    ]
  },
  destinations: {
    subtitle: "Options",
    heading: "A few good directions to start with",
    items: [
      { title: "North Georgia", location: "Blue Ridge / Ellijay", desc: "Probably the easiest place to start. Mountains, cabins, easier from Florida, and a good mix of nice houses and stuff to do.", img: IMAGES.northGA, status: "Main Option" },
      { title: "Smokies / East TN", location: "East Tennessee", desc: "Also a solid option if we want more cabin choices and a little more around nearby.", img: IMAGES.smokies, status: "Backup" },
      { title: "ATL Lake House", location: "Lake Lanier / Oconee", desc: "Possible wildcard if that becomes a real option. Not counting on it, but worth keeping in mind.", img: IMAGES.lakeHouse, status: "Possible" }
    ]
  },
  gallery: {
    subtitle: "Visuals",
    heading: "Roughly the idea"
  },
  itinerary: {
    subtitle: "Rough Plan",
    heading: "Probably something like this",
    days: [
      { day: "Friday", title: "Roll in", time: "Afternoon", items: ["Get there / check in", "Figure out rooms", "Grocery / beer run", "Grill or order food", "Fire pit / hang out"], icon: <Wind /> },
      { day: "Saturday", title: "Do one real thing, then enjoy the house", time: "Morning", items: ["Coffee / slow start", "ATV, hike, lake, or whatever makes the most sense", "Come back / clean up", "Big dinner", "Hang outside / smoke / drinks / see where the night goes"], icon: <Mountain /> },
      { day: "Sunday", title: "Slow morning", time: "Morning", items: ["Breakfast / leftovers / coffee", "Sit outside and do nothing for a bit", "Pack up", "Head home"], icon: <Coffee /> }
    ]
  },
  cabin: {
    subtitle: "House Stuff",
    heading: "Main thing is just getting a place that feels right",
    description: "Doesn't need to be over the top, just something we'll all actually be happy with. Good common space, grill, fire pit, enough room, nice outside setup, and ideally a few extras that make the house fun even when we're doing absolutely nothing.",
    tags: ["Grill", "Fire pit", "Big TV", "Hot tub", "Good deck / outside setup", "Game room", "Nice view", "Trails nearby"]
  },
  faq: {
    subtitle: "The Intel",
    heading: "Common Questions",
    items: [
      { q: "What's the dress code for the weekend?", a: "Think mountain casual. Flannels, rugged denim, and sturdy boots. Bring a heavy jacket for the fire pit nights as temperatures drop significantly at elevation." },
      { q: "What should I bring to the house?", a: "Your favorite bottle of whiskey or bourbon, a handful of cigars, and any specific snacks you can't live without. We'll handle the heavy lifting on meals and provisions." },
      { q: "How are we handling transportation?", a: "Most of the crew is driving up from ATL. If you're flying in, coordinate in the group chat for a pickup. The final stretch to the house requires a vehicle with decent clearance." },
      { q: "Is there cell service and Wi-Fi?", a: "Cell service is spotty at best once we hit the ridge. However, the house is equipped with high-speed Starlink Wi-Fi so you won't be completely off the grid." },
      { q: "What's the final cost breakdown?", a: "We're still locking in the budget. Take the poll below to let us know what range works for you, and we'll narrow it down from there." }
    ]
  },
  poll: {
    subtitle: "Poll",
    heading: "If you get a sec, fill this out",
    submit: "Submit"
  },
  footer: {
    copy: "Just keeping all of this in one place"
  }
};

const SectionHeading = ({ children, subtitle, className }: { children: React.ReactNode, subtitle?: string, className?: string }) => (
  <div className={cn("mb-12", className)}>
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 0.5, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-[10px] uppercase tracking-[0.3em] font-display mb-2 block"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="text-4xl md:text-6xl font-serif italic"
    >
      {children}
    </motion.h2>
  </div>
);

const Reveal = ({ children, delay = 0, y = 30 }: { children: React.ReactNode, delay?: number, y?: number }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className="text-lg md:text-xl font-serif italic opacity-70 group-hover:opacity-100 transition-opacity">
          {question}
        </span>
        <div className="shrink-0 ml-4 opacity-30 group-hover:opacity-100 transition-opacity">
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-sm md:text-base opacity-50 leading-relaxed max-w-2xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cabinRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const { scrollYProgress: cabinScroll } = useScroll({
    target: cabinRef,
    offset: ["start end", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const cabinParallax = useTransform(cabinScroll, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference">
        <div className="text-xs font-display tracking-[0.4em] uppercase">
          {CONTENT.nav.logo}
        </div>
        <div className="flex gap-8 items-center">
          <a href="#itinerary" className="text-[10px] uppercase tracking-widest hover:opacity-50 transition-opacity hidden md:block">{CONTENT.nav.itinerary}</a>
          <a href="#rsvp" className="text-[10px] uppercase tracking-widest hover:opacity-50 transition-opacity">{CONTENT.nav.rsvp}</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={IMAGES.hero} 
            alt="Mountain Range" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[11px] uppercase tracking-[0.5em] font-display mb-6 block opacity-70">
              {CONTENT.hero.subtitle}
            </span>
            <h1 className="text-[12vw] md:text-[8vw] font-serif italic leading-[0.9] mb-8 tracking-tighter">
              {CONTENT.hero.title} <br />
              <span className="not-italic font-display font-bold uppercase tracking-tighter">{CONTENT.hero.titleAccent}</span>
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mt-12">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 opacity-50" />
                <span className="text-xs tracking-widest uppercase font-display">{CONTENT.hero.dates}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 opacity-50" />
                <span className="text-xs tracking-widest uppercase font-display">{CONTENT.hero.location}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-black rounded-full font-display font-bold uppercase tracking-widest text-[10px] w-full sm:w-auto transition-colors hover:bg-opacity-90"
              >
                {CONTENT.hero.ctaPrimary}
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 glass text-white rounded-full font-display font-bold uppercase tracking-widest text-[10px] w-full sm:w-auto transition-colors hover:bg-white/10"
              >
                {CONTENT.hero.ctaSecondary}
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 opacity-30"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* The Vision / Vibe */}
      <section className="py-24 md:py-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <SectionHeading subtitle={CONTENT.vision.subtitle}>
              {CONTENT.vision.heading}
            </SectionHeading>
            <Reveal delay={0.2}>
              <p className="text-lg md:text-2xl font-light leading-relaxed max-w-xl opacity-70">
                {CONTENT.vision.description}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, x: 40, scale: 1.1 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <img 
                src={IMAGES.fire} 
                alt="Fire pit" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden">
            {CONTENT.features.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-[#0D0D0D] p-12 flex flex-col gap-8 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                  <img src={item.img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="relative z-10">
                  <div className="mb-6 opacity-50">{item.icon}</div>
                  <h3 className="text-2xl font-serif italic mb-4">{item.title}</h3>
                  <p className="text-sm opacity-60 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We're Locking In */}
      <section className="py-24 md:py-40 px-6 max-w-7xl mx-auto">
        <SectionHeading subtitle={CONTENT.lockingIn.subtitle} className="text-center">
          {CONTENT.lockingIn.heading}
        </SectionHeading>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {CONTENT.lockingIn.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass p-8 rounded-3xl border-white/5 flex flex-col gap-6 group transition-all duration-500 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                {item.icon}
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest opacity-40 mb-2 block font-display">{item.title}</span>
                <h4 className="text-xl font-serif italic mb-3">{item.value}</h4>
                <p className="text-xs opacity-50 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Destination Options */}
      <section className="py-24 md:py-40 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle={CONTENT.destinations.subtitle} className="text-center">
            {CONTENT.destinations.heading}
          </SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {CONTENT.destinations.items.map((dest, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[3/4] rounded-[32px] overflow-hidden border border-white/5"
              >
                <img 
                  src={dest.img} 
                  alt={dest.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="mb-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold",
                      dest.status === "Possible" ? "bg-gold text-black" : "bg-white/10 text-white backdrop-blur-md"
                    )}>
                      {dest.status}
                    </span>
                  </div>
                  <h4 className="text-2xl font-serif italic mb-2">{dest.title}</h4>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest opacity-60 mb-4">
                    <MapPin className="w-3 h-3" /> {dest.location}
                  </div>
                  <p className="text-xs opacity-0 group-hover:opacity-70 transition-opacity duration-500 leading-relaxed">
                    {dest.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery / Moments */}
      <section className="py-24 md:py-40 px-6 max-w-7xl mx-auto overflow-hidden">
        <SectionHeading subtitle={CONTENT.gallery.subtitle} className="text-center">
          {CONTENT.gallery.heading}
        </SectionHeading>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16">
          {/* Campfire boys - wide hero shot */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-2 row-span-2 aspect-square md:aspect-auto md:h-[600px] rounded-[40px] overflow-hidden border border-white/5"
          >
            <img src={IMAGES.campfire} alt="Campfire with the boys" className="w-full h-full object-cover object-[center_35%] grayscale hover:grayscale-0 transition-all duration-1000" />
          </motion.div>
          
          {/* Sunset Kiss */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-square rounded-[32px] overflow-hidden border border-white/5"
          >
            <div className="w-full h-full scale-[1.12] origin-center">
              <img src={IMAGES.sunsetKiss} alt="Gino and his girlfriend" className="w-full h-full object-cover object-[center_40%] grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
          </motion.div>
          
          {/* Seated Sand Portrait */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-square rounded-[32px] overflow-hidden border border-white/5"
          >
            <img src={IMAGES.seatedPortrait} alt="Seated portrait" className="w-full h-full object-cover object-bottom grayscale hover:grayscale-0 transition-all duration-1000" />
          </motion.div>
          
          {/* Pizza Selfie - wide */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-2 aspect-[16/9] md:aspect-auto md:h-[288px] rounded-[32px] overflow-hidden border border-white/5"
          >
            <img src={IMAGES.pizzaSelfie} alt="Pizza selfie" className="w-full h-full object-cover object-[center_20%] grayscale hover:grayscale-0 transition-all duration-1000" />
          </motion.div>
          
          {/* Boardwalk */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-square rounded-[32px] overflow-hidden border border-white/5"
          >
            <img src={IMAGES.boardwalk} alt="Boardwalk" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
          </motion.div>
          
          {/* Whiskey */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-square rounded-[32px] overflow-hidden border border-white/5"
          >
            <img src={IMAGES.whiskey} alt="Whiskey" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </section>

      {/* Itinerary */}
      <section id="itinerary" className="py-24 md:py-40 px-6 max-w-4xl mx-auto">
        <SectionHeading subtitle={CONTENT.itinerary.subtitle} className="text-center">
          {CONTENT.itinerary.heading}
        </SectionHeading>
        
        <div className="space-y-24 mt-20">
          {CONTENT.itinerary.days.map((day, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col md:flex-row gap-8 md:gap-24 items-start"
            >
              <div className="w-32 shrink-0">
                <span className="text-4xl font-serif italic block mb-2">{day.day}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-40">{day.time}</span>
              </div>
              <div className="flex-1 space-y-6">
                <h4 className="text-xl font-display font-medium uppercase tracking-tight">{day.title}</h4>
                <ul className="space-y-4">
                  {day.items.map((item, j) => (
                    <motion.li 
                      key={j} 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 0.6, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + (j * 0.1) }}
                      className="flex items-center gap-4 text-sm"
                    >
                      <div className="w-1 h-1 rounded-full bg-white/30" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Cabin */}
      <section ref={cabinRef} className="relative py-40 overflow-hidden">
        <motion.div 
          style={{ y: cabinParallax }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={IMAGES.cabin} 
            alt="Luxury Cabin" 
            className="w-full h-[120%] object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D] via-transparent to-[#0D0D0D]" />
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <Reveal>
            <SectionHeading subtitle={CONTENT.cabin.subtitle}>
              {CONTENT.cabin.heading}
            </SectionHeading>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-2xl mx-auto text-lg opacity-70 mb-12">
              {CONTENT.cabin.description}
            </p>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-4">
            {CONTENT.cabin.tags.map((tag, i) => (
              <motion.span 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="px-6 py-3 rounded-full border border-white/10 text-[10px] uppercase tracking-widest glass"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-40 px-6 max-w-3xl mx-auto">
        <SectionHeading subtitle={CONTENT.faq.subtitle} className="text-center">
          {CONTENT.faq.heading}
        </SectionHeading>
        
        <div className="mt-16 space-y-4">
          {CONTENT.faq.items.map((item, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <FAQItem question={item.q} answer={item.a} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Poll Form / RSVP */}
      <section id="rsvp" className="py-24 md:py-40 px-6">
        <Reveal y={50}>
          <div className="max-w-4xl mx-auto glass p-8 md:p-16 rounded-[40px] border-white/5">
            <SectionHeading subtitle={CONTENT.poll.subtitle} className="text-center">
              {CONTENT.poll.heading}
            </SectionHeading>
            
            <form className="space-y-12 mt-16">
              {/* Availability */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-50">
                  <Clock className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-display">Availability</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Locked in (Oct 16-19)",
                    "Tentative (Need to confirm work)",
                    "Can only do Fri-Sun",
                    "Out for these dates"
                  ].map((option, i) => (
                    <motion.label 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 p-5 rounded-2xl border border-white/5 bg-white/[0.02] cursor-pointer hover:bg-white/[0.05] transition-colors group"
                    >
                      <input type="radio" name="availability" className="sr-only peer" />
                      <div className="w-5 h-5 rounded-full border border-white/20 peer-checked:border-white peer-checked:bg-white transition-all flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-black scale-0 peer-checked:scale-100 transition-transform" />
                      </div>
                      <span className="text-sm opacity-60 group-hover:opacity-100 transition-opacity">{option}</span>
                    </motion.label>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-50">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-display">Budget Comfort Zone</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {["$600 - $800", "$800 - $1,000", "$1,000+"].map((option, i) => (
                    <motion.label 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + (i * 0.05) }}
                      className="flex items-center gap-4 p-5 rounded-2xl border border-white/5 bg-white/[0.02] cursor-pointer hover:bg-white/[0.05] transition-colors group"
                    >
                      <input type="radio" name="budget" className="sr-only peer" />
                      <div className="w-5 h-5 rounded-full border border-white/20 peer-checked:border-white peer-checked:bg-white transition-all flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-black scale-0 peer-checked:scale-100 transition-transform" />
                      </div>
                      <span className="text-sm opacity-60 group-hover:opacity-100 transition-opacity">{option}</span>
                    </motion.label>
                  ))}
                </div>
              </div>

              {/* Travel Mode */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-50">
                  <Car className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-display">Travel Mode</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: "Driving", icon: <Car className="w-4 h-4" /> },
                    { label: "Flying to ATL", icon: <Plane className="w-4 h-4" /> },
                    { label: "Need a Ride", icon: <Users className="w-4 h-4" /> }
                  ].map((option, i) => (
                    <motion.label 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + (i * 0.05) }}
                      className="flex items-center gap-4 p-5 rounded-2xl border border-white/5 bg-white/[0.02] cursor-pointer hover:bg-white/[0.05] transition-colors group"
                    >
                      <input type="radio" name="travel" className="sr-only peer" />
                      <div className="w-5 h-5 rounded-full border border-white/20 peer-checked:border-white peer-checked:bg-white transition-all flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-black scale-0 peer-checked:scale-100 transition-transform" />
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="opacity-40 group-hover:opacity-100 transition-opacity">{option.icon}</span>
                        <span className="text-sm opacity-60 group-hover:opacity-100 transition-opacity">{option.label}</span>
                      </div>
                    </motion.label>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-50">
                  <Target className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-display">Top Activities (Pick 3)</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    "Ridge Hiking", "Archery", "Whiskey Tasting", 
                    "Cigar Lounge", "Lake Fishing", "Off-Roading",
                    "Poker Night", "Chef Dinner", "Hot Tub Chill"
                  ].map((option, i) => (
                    <motion.label 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + (i * 0.05) }}
                      className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.01] cursor-pointer hover:bg-white/[0.04] transition-colors group"
                    >
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-5 h-5 rounded-lg border border-white/20 peer-checked:border-white peer-checked:bg-white transition-all flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-black scale-0 peer-checked:scale-100 transition-transform" />
                      </div>
                      <span className="text-xs opacity-50 group-hover:opacity-100 transition-opacity">{option}</span>
                    </motion.label>
                  ))}
                </div>
              </div>

              {/* Deposit Readiness */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-50">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-display">Deposit Readiness</span>
                </div>
                <motion.label 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center gap-4 p-6 rounded-2xl border border-gold/20 bg-gold/[0.02] cursor-pointer hover:bg-gold/[0.05] transition-colors group"
                >
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-6 h-6 rounded-lg border border-gold/40 peer-checked:border-gold peer-checked:bg-gold transition-all flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-black scale-0 peer-checked:scale-100 transition-transform" />
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-bold text-gold block mb-1">Ready to lock it in</span>
                    <span className="text-[10px] opacity-50 uppercase tracking-wider">I can Venmo the $250 deposit today</span>
                  </div>
                </motion.label>
              </div>

              {/* Extra Notes */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-50">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-display">Extra Notes / Dietaries</span>
                </div>
                <motion.textarea 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                  placeholder="Any specific requests, allergies, or 'must-haves' for the house?"
                  className="w-full h-32 p-6 rounded-3xl border border-white/5 bg-white/[0.02] focus:border-white/20 focus:bg-white/[0.04] outline-none transition-all text-sm opacity-80 placeholder:opacity-30 resize-none"
                />
              </div>

              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full py-6 bg-white text-black rounded-full font-display font-bold uppercase tracking-widest text-sm transition-colors hover:bg-opacity-90"
              >
                {CONTENT.poll.submit}
              </motion.button>
            </form>
            
            <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-[10px] uppercase tracking-[0.3em] opacity-30">
                {CONTENT.footer.copy}
              </div>
              <div className="flex gap-8">
                <a href="#" className="opacity-30 hover:opacity-100 transition-opacity"><Wind className="w-5 h-5" /></a>
                <a href="#" className="opacity-30 hover:opacity-100 transition-opacity"><Moon className="w-5 h-5" /></a>
                <a href="#" className="opacity-30 hover:opacity-100 transition-opacity"><Mountain className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-forest rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cabin rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
