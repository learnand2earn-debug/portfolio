import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Video,
  Sparkles,
  Palette,
  Smartphone,
  Play,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Check,
  Layers,
  Compass,
  Tv,
  Globe,
  Sliders,
  Award,
  Film,
  Dribbble,
  Instagram,
  Youtube,
  Facebook,
  Linkedin,
  Send,
  Eye,
  Settings,
  ChevronRight,
  Maximize2,
  Lock,
  Pause,
  SlidersHorizontal,
  Menu,
  X
} from "lucide-react";

import Loader from "./components/Loader";
import ParticleBackground from "./components/ParticleBackground";
import Cursor from "./components/Cursor";
import MagneticButton from "./components/MagneticButton";
import TiltCard from "./components/TiltCard";
import Counter from "./components/Counter";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("hero");
  const [timelinePlayhead, setTimelinePlayhead] = useState(38); // percentage
  const [isTimelinePlaying, setIsTimelinePlaying] = useState(true);
  const [selectedVideoTrack, setSelectedVideoTrack] = useState<"v1" | "v2" | "v3">("v1");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact Form States
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Video Editing",
    message: ""
  });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    try {
      const response = await fetch("https://formspree.io/f/mvznvyll", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", service: "Video Editing", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Track coordinates for relative light source
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Update simulator playhead automatically when "playing"
  useEffect(() => {
    if (!isTimelinePlaying) return;
    const interval = setInterval(() => {
      setTimelinePlayhead((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 50);
    return () => clearInterval(interval);
  }, [isTimelinePlaying]);

  // Handle active navigation highlights based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "software", "experience", "languages", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
      setActiveTab(id);
    }
  };

  // Color grade simulation coefficients based on interactive wheels
  const [lift, setLift] = useState(1);
  const [gamma, setGamma] = useState(1);
  const [gain, setGain] = useState(1);

  return (
    <div className="relative min-h-screen selection:bg-rich-violet/40 selection:text-white cursor-none bg-[#12081F] text-[#f3f4f6] overflow-x-hidden">
      
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Custom Trailing Cursor Follower */}
          <Cursor />

          {/* Mouse follow glowing atmosphere overlay */}
          <div
            className="pointer-events-none fixed inset-0 z-0 opacity-45 mix-blend-screen transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(109, 58, 239, 0.12), transparent 80%)`,
            }}
          />

          {/* Ambient Particles Layer */}
          <div className="absolute inset-0 z-0">
            <ParticleBackground />
          </div>

          {/* Floating Navigation Header */}
          <header className="fixed top-0 left-0 right-0 z-40 px-4 py-4 md:px-8">
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mx-auto max-w-7xl rounded-full border border-white/5 bg-[#12081F]/40 px-6 py-3.5 backdrop-blur-xl flex items-center justify-between shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
            >
              {/* Logo / Brand Name */}
              <button
                onClick={() => scrollTo("hero")}
                className="group flex items-center gap-2 font-bold tracking-widest text-white cursor-none"
              >
                <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-royal-purple text-xs font-black shadow-[0_0_15px_rgba(109,58,239,0.5)] transition-transform duration-300 group-hover:rotate-12">
                  IM
                  <div className="absolute inset-px rounded-md bg-gradient-to-tr from-transparent to-white/20" />
                </div>
                <span className="hidden sm:inline-block text-xs font-mono tracking-[0.25em] uppercase text-gradient">
                  Ibraheem Mughal
                </span>
              </button>

              {/* Navigation Tabs - Desktop */}
              <nav className="hidden lg:flex items-center gap-1">
                {[
                  { id: "hero", label: "Hero" },
                  { id: "about", label: "About" },
                  { id: "skills", label: "Skills" },
                  { id: "software", label: "Software" },
                  { id: "experience", label: "Experience" },
                  { id: "languages", label: "Languages" },
                  { id: "contact", label: "Contact" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => scrollTo(tab.id)}
                    className={`relative px-4 py-1.5 font-mono text-[11px] tracking-wider uppercase cursor-none transition-colors duration-300 ${
                      activeTab === tab.id
                        ? "text-lavender-glow"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="active-indicator"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-royal-purple via-lavender-glow to-rich-violet rounded-full"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </nav>

              {/* Hire Me Navigation CTA */}
              <div className="flex items-center gap-3">
                <MagneticButton
                  onClick={() => scrollTo("contact")}
                  className="rounded-full bg-gradient-to-r from-royal-purple to-rich-violet px-5 py-2 text-xs font-semibold tracking-wider text-white shadow-[0_4px_15px_rgba(75,29,143,0.35)] hover:shadow-[0_4px_25px_rgba(109,58,239,0.5)] transition-all duration-300"
                >
                  HIRE ME
                </MagneticButton>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors"
                  aria-label="Toggle Menu"
                >
                  {mobileMenuOpen ? (
                    <X className="h-4 w-4 text-lavender-glow" />
                  ) : (
                    <Menu className="h-4 w-4 text-lavender-glow" />
                  )}
                </button>
              </div>
            </motion.div>
          </header>

          {/* Mobile Fullscreen Menu Overlay */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 z-30 flex flex-col justify-center items-center bg-[#12081F]/95 backdrop-blur-2xl lg:hidden"
              >
                <nav className="flex flex-col items-center gap-6">
                  {[
                    { id: "hero", label: "Hero" },
                    { id: "about", label: "About" },
                    { id: "skills", label: "Skills" },
                    { id: "software", label: "Software" },
                    { id: "experience", label: "Experience" },
                    { id: "languages", label: "Languages" },
                    { id: "contact", label: "Contact" },
                  ].map((tab, idx) => (
                    <motion.button
                      key={tab.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ delay: idx * 0.05 + 0.1, duration: 0.4 }}
                      onClick={() => {
                        scrollTo(tab.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`font-mono text-lg tracking-[0.2em] uppercase transition-colors duration-300 ${
                        activeTab === tab.id
                          ? "text-lavender-glow font-bold"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </motion.button>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>

          <main className="relative z-10 mx-auto max-w-7xl px-4 md:px-8 pt-20">
            
            {/* 1. HERO SECTION */}
            <section
              id="hero"
              className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center items-center py-16 text-center"
            >
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                {/* Large aesthetic glowing orb behind Hero */}
                <div className="h-[500px] w-[500px] rounded-full bg-rich-violet/10 blur-[130px]" />
              </div>

              {/* Tag indicator */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 flex items-center gap-2 rounded-full border border-lavender-glow/20 bg-royal-purple/10 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lavender-glow opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lavender-glow"></span>
                </span>
                <span className="font-mono text-[10px] sm:text-xs font-semibold tracking-widest text-[#B794F6] uppercase">
                  Available for Remote Booking & Retainers
                </span>
              </motion.div>

              {/* High-Impact Main Heading */}
              <h1 className="relative max-w-4xl text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight mb-8">
                <motion.span
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                  className="block text-gradient leading-none"
                >
                  Video Editor
                </motion.span>
                <div className="h-2"></div>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-[#B794F6] via-[#6D3AEF] to-[#4B1D8F] py-2"
                >
                  & VFX Artist
                </motion.span>
              </h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="max-w-2xl text-base sm:text-lg md:text-xl text-[#f3f4f6]/70 mb-12 font-light leading-relaxed"
              >
                Creating Cinematic Stories, High-Retention Reels & Professional Visual Effects.
              </motion.p>

              {/* Interactive Audio/Video Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <MagneticButton
                  onClick={() => scrollTo("about")}
                  className="w-48 rounded-lg bg-gradient-to-r from-royal-purple via-rich-violet to-lavender-glow p-[1px] shadow-[0_0_15px_rgba(109,58,239,0.3)] hover:shadow-[0_0_30px_rgba(183,148,246,0.5)] transition-all"
                >
                  <div className="flex items-center justify-center gap-2 rounded-[7px] bg-[#12081F] px-8 py-3.5 text-xs font-semibold tracking-wider text-white transition-all hover:bg-transparent">
                    <Film className="h-4 w-4 text-lavender-glow group-hover:rotate-12 transition-transform" />
                    PORTFOLIO
                  </div>
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollTo("contact")}
                  className="w-48 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 px-8 py-4 text-xs font-semibold tracking-wider text-white transition-all backdrop-blur-md"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Mail className="h-4 w-4 text-lavender-glow" />
                    HIRE ME NOW
                  </div>
                </MagneticButton>
              </motion.div>

              {/* Scroll down decoration indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="hidden sm:flex absolute bottom-6 flex-col items-center gap-1 select-none"
              >
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/30">
                  SCROLL TO EXPLORE
                </span>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  className="h-5 w-px bg-lavender-glow/55"
                />
              </motion.div>
            </section>


            {/* ABOUT SECTION */}
            <section id="about" className="py-24 relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* About Text Content */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8 }}
                  className="lg:col-span-7 flex flex-col justify-center"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-1 w-8 bg-rich-violet rounded-full" />
                    <span className="font-mono text-xs tracking-widest uppercase text-lavender-glow">
                      CREATOR ARCHETYPE
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
                    Ibraheem Mughal
                  </h2>
                  
                  <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-light mb-8">
                    Creative and detail-oriented Video Editor and VFX Artist with 2 years of professional experience using DaVinci Resolve and CapCut. Specialized in high-retention short-form content, cinematic editing, advanced motion graphics, color grading, tracking, masking, and Fusion workflows.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="border-l-2 border-rich-violet/40 pl-4 py-1">
                      <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Major Suites</p>
                      <p className="text-sm font-semibold text-white/90">DaVinci Resolve & CapCut</p>
                    </div>
                    <div className="border-l-2 border-rich-violet/40 pl-4 py-1">
                      <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Workflow Depth</p>
                      <p className="text-sm font-semibold text-white/90">Fusion, Keyframing, Tracking</p>
                    </div>
                  </div>
                </motion.div>

                {/* About Premium Metaphors / Counters Panel */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8 }}
                  className="lg:col-span-5"
                >
                  <TiltCard className="relative overflow-hidden w-full flex flex-col justify-between aspect-square border-white/5">
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 h-40 w-40 rounded-full bg-rich-violet/20 blur-3xl pointer-events-none" />
                    
                    {/* Floating HUD-like elements */}
                    <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
                      <div>
                        <p className="font-mono text-[10px] tracking-widest text-[#B794F6] uppercase">SYSTEM.STATUS</p>
                        <p className="text-xs font-semibold text-white/60">ONLINE & RENDERING</p>
                      </div>
                      <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_2px_rgba(34,197,94,0.5)]" />
                    </div>

                    {/* Numeric achievements strictly using requested information */}
                    <div className="space-y-6 my-auto">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-royal-purple/20 border border-white/10 font-mono text-3xl font-bold text-lavender-glow">
                          <Counter end={2} suffix="" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Years Professional Experience</h4>
                          <p className="text-xs text-gray-400">Perfecting cinematic stories & timelines</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-royal-purple/20 border border-white/10 font-mono text-3xl font-bold text-lavender-glow">
                          <Counter end={3} suffix="" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Software Suites</h4>
                          <p className="text-xs text-gray-400">DaVinci Resolve, CapCut & Photoshop</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-royal-purple/20 border border-white/10 font-mono text-3xl font-bold text-lavender-glow">
                          <Counter end={4} suffix="" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Specialization Verticals</h4>
                          <p className="text-xs text-gray-400">Editing, VFX, Color grade & Short-form</p>
                        </div>
                      </div>
                    </div>

                    {/* Authenticated label lock to stay safe from fake credits */}
                    <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between text-[10px] font-mono text-gray-500">
                      <span>LOCATION: PAKISTAN</span>
                      <span>SECURE LOCAL HOST</span>
                    </div>
                  </TiltCard>
                </motion.div>
              </div>
            </section>


            {/* WORKFLOW DISCIPLINE: RESOLVE SIMULATOR (HIGH CRAFTSMANSHIP) */}
            <section className="py-20 relative">
              <div className="flex flex-col items-center text-center mb-12">
                <div className="flex items-center gap-2 mb-3">
                  <SlidersHorizontal className="h-4 w-4 text-lavender-glow" />
                  <span className="font-mono text-xs tracking-widest uppercase text-lavender-glow">WORKSTATION INSIGHT</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                  DaVinci Resolve Timeline & VFX Workstation
                </h3>
                <p className="text-sm text-gray-400 max-w-2xl font-light">
                  Explore how Ibraheem shapes narratives behind the console. Interact with different timeline track clusters to inspect our core editing layers and VFX pipelines.
                </p>
              </div>

              {/* Console Dashboard Mock */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full rounded-2xl border border-white/5 bg-[#12081F]/90 p-4 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-md overflow-hidden relative"
              >
                {/* Header of DaVinci Resolve */}
                <div className="flex justify-between items-center bg-black/40 -mx-4 md:-mx-6 -mt-4 md:-mt-6 px-4 md:px-6 py-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-[#B794F6] uppercase">PROJECT: IBRAHEEM_MUGHAL_VFX.DRP</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsTimelinePlaying(!isTimelinePlaying)}
                      className="cursor-none flex items-center justify-center p-1.5 rounded bg-rich-violet/20 hover:bg-rich-violet/40 text-lavender-glow border border-lavender-glow/20"
                    >
                      {isTimelinePlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    </button>
                    <span className="font-mono text-[9px] text-white/50">TIME: 24.00 FPS</span>
                  </div>
                </div>

                {/* Main panel layout: split screen Preview & Metadata */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
                  
                  {/* Left Column: Color Grade Sandbox Preview Box */}
                  <div className="lg:col-span-8 bg-black/60 rounded-xl aspect-[16/9] relative overflow-hidden border border-white/5 flex flex-col justify-between">
                    
                    {/* Animated Cinematic Overlay */}
                    <div 
                      className="absolute inset-0 z-0 flex items-center justify-center bg-cover bg-center transition-all duration-300"
                      style={{
                        filter: `contrast(${lift}) brightness(${gamma}) saturate(${gain})`,
                        backgroundImage: selectedVideoTrack === "v1" 
                          ? "url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80')" 
                          : selectedVideoTrack === "v2" 
                          ? "url('https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80')" 
                          : "url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80')"
                      }}
                    >
                      <div className="absolute inset-0 bg-rich-violet/10 mix-blend-color" />
                    </div>

                    <div className="relative z-10 p-3 bg-gradient-to-b from-black/70 to-transparent flex justify-between items-center text-xs font-mono">
                      <span className="text-[#B794F6] flex items-center gap-1.5 uppercase font-semibold">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B794F6] opacity-70"></span>
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#B794F6]"></span>
                        </span>
                        Track V{selectedVideoTrack.slice(1).toUpperCase()}: {selectedVideoTrack === "v1" ? "Cinematic Cut" : selectedVideoTrack === "v2" ? "Color Correction & Grades" : "2D/3D Fusion Composite"}
                      </span>
                      <span className="text-white/40">1080p DCI @ 2.39:1</span>
                    </div>

                    {/* Custom simulated audio tracker bars */}
                    <div className="relative z-10 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <div className="flex items-end gap-[2px] h-8 overflow-hidden opacity-85">
                        {Array.from({ length: 48 }).map((_, i) => {
                          const heightFactor = Math.sin((i + timelinePlayhead) * 0.4) * 0.5 + 0.5;
                          return (
                            <div 
                              key={i} 
                              className="w-1 bg-[#B794F6]" 
                              style={{ 
                                height: `${isTimelinePlaying ? heightFactor * 100 : (i % 6) * 12 + 10}%`,
                                backgroundColor: i % 8 === 0 ? "#4B1D8F" : i % 3 === 0 ? "#6D3AEF" : "#B794F6"
                              }} 
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Mini Inspector controls (Interactive Color Grading Sandbox) */}
                  <div className="lg:col-span-4 bg-black/30 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
                    <div>
                      <h4 className="font-mono text-[11px] tracking-widest text-[#B794F6] uppercase mb-1">COLOR WHEEL METRICS</h4>
                      <p className="text-[10px] text-gray-400 mb-4">Adjust dials below to manipulate real-time values on the viewer canvas.</p>

                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-gray-400 mb-1">
                            <span>LIFT (Contrast)</span>
                            <span className="text-[#B794F6]">{lift.toFixed(2)}</span>
                          </div>
                          <input 
                            type="range" 
                            min="0.5" 
                            max="1.5"
                            step="0.05"
                            value={lift} 
                            onChange={(e) => setLift(parseFloat(e.target.value))}
                            className="w-full accent-rich-violet"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-gray-400 mb-1">
                            <span>GAMMA (Midtones)</span>
                            <span className="text-[#B794F6]">{gamma.toFixed(2)}</span>
                          </div>
                          <input 
                            type="range" 
                            min="0.5" 
                            max="1.5"
                            step="0.05"
                            value={gamma} 
                            onChange={(e) => setGamma(parseFloat(e.target.value))}
                            className="w-full accent-rich-violet"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-gray-400 mb-1">
                            <span>GAIN (Highlights Saturation)</span>
                            <span className="text-[#B794F6]">{gain.toFixed(2)}</span>
                          </div>
                          <input 
                            type="range" 
                            min="0.5" 
                            max="1.5"
                            step="0.05"
                            value={gain} 
                            onChange={(e) => setGain(parseFloat(e.target.value))}
                            className="w-full accent-rich-violet"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => { setLift(1); setGamma(1); setGain(1); }}
                      className="cursor-none mt-6 w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-mono tracking-wider border border-white/5 text-gray-400 hover:text-white"
                    >
                      RESET COLOR NODES
                    </button>
                  </div>
                </div>

                {/* Sub-Timeline Tracks container */}
                <div className="border-t border-white/5 pt-4 overflow-x-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
                  <div className="min-w-[700px] relative">
                    <div className="h-px bg-white/10 relative mb-4">
                      {/* Time playhead marker tracking with state */}
                      <div 
                        className="absolute top-0 h-4 w-px bg-red-500 z-10" 
                        style={{ left: `${timelinePlayhead}%` }}
                      >
                        <div className="absolute top-[-4px] left-[-4px] w-2.5 h-2.5 bg-red-500 rotate-45" />
                      </div>
                    </div>

                    {/* Video & Audio track headers & content rows */}
                    <div className="space-y-2">
                      
                      {/* Track V3 */}
                      <div 
                        onClick={() => setSelectedVideoTrack("v3")}
                        className={`grid grid-cols-12 gap-2 p-2 rounded cursor-none transition-all ${selectedVideoTrack === "v3" ? "bg-rich-violet/20 border-l-2 border-rich-violet" : "hover:bg-white/5"}`}
                      >
                        <div className="col-span-4 sm:col-span-2 text-[10px] font-mono text-gray-500 font-semibold flex items-center">
                          V3 Composite SFX
                        </div>
                        <div className="col-span-8 sm:col-span-10 relative h-6 bg-white/5 rounded overflow-hidden">
                          <div className="absolute left-[15%] right-[55%] h-full bg-royal-purple/40 border border-royal-purple/80 rounded flex items-center px-2 text-[8px] font-mono text-lavender-glow">
                            2D/3D Fusion Tracker.node
                          </div>
                          <div className="absolute left-[50%] right-[10%] h-full bg-rich-violet/40 border border-rich-violet/80 rounded flex items-center px-2 text-[8px] font-mono text-lavender-glow">
                            Mask_Grading_Core.node
                          </div>
                        </div>
                      </div>

                      {/* Track V2 */}
                      <div 
                        onClick={() => setSelectedVideoTrack("v2")}
                        className={`grid grid-cols-12 gap-2 p-2 rounded cursor-none transition-all ${selectedVideoTrack === "v2" ? "bg-rich-violet/20 border-l-2 border-rich-violet" : "hover:bg-white/5"}`}
                      >
                        <div className="col-span-4 sm:col-span-2 text-[10px] font-mono text-gray-500 font-semibold flex items-center">
                          V2 Color Nodes
                        </div>
                        <div className="col-span-8 sm:col-span-10 relative h-6 bg-white/5 rounded overflow-hidden">
                          <div className="absolute left-[5%] right-[40%] h-full bg-royal-purple/40 border border-royal-purple/80 rounded flex items-center px-2 text-[8px] font-mono text-lavender-glow">
                            LUT_S-Log3_Cinematic.look
                          </div>
                          <div className="absolute left-[65%] right-[5%] h-full bg-rich-violet/40 border border-rich-violet/80 rounded flex items-center px-2 text-[8px] font-mono text-lavender-glow">
                            ShotMatch_Resolve18.look
                          </div>
                        </div>
                      </div>

                      {/* Track V1 */}
                      <div 
                        onClick={() => setSelectedVideoTrack("v1")}
                        className={`grid grid-cols-12 gap-2 p-2 rounded cursor-none transition-all ${selectedVideoTrack === "v1" ? "bg-rich-violet/20 border-l-2 border-rich-violet" : "hover:bg-white/5"}`}
                      >
                        <div className="col-span-4 sm:col-span-2 text-[10px] font-mono text-gray-500 font-semibold flex items-center">
                          V1 Cinematic Cut
                        </div>
                        <div className="col-span-8 sm:col-span-10 relative h-6 bg-white/5 rounded overflow-hidden">
                          <div className="absolute left-0 right-[70%] h-full bg-royal-purple/40 border border-royal-purple/80 rounded flex items-center px-2 text-[8px] font-mono text-lavender-glow">
                            Timeline_ARoll_01.mp4
                          </div>
                          <div className="absolute left-[32%] right-[25%] h-full bg-rich-violet/40 border border-rich-violet/80 rounded flex items-center px-2 text-[8px] font-mono text-lavender-glow">
                            HighRetention_BrollReel.mp4
                          </div>
                          <div className="absolute left-[78%] right-0 h-full bg-royal-purple/40 border border-royal-purple/80 rounded flex items-center px-2 text-[8px] font-mono text-lavender-glow">
                            Ending_Title_Final.vfx
                          </div>
                        </div>
                      </div>

                      {/* Track A1 */}
                      <div className="grid grid-cols-12 gap-2 p-2 rounded hover:bg-white/5">
                        <div className="col-span-4 sm:col-span-2 text-[10px] font-mono text-gray-500 font-semibold flex items-center">
                          A1 Audio Sync
                        </div>
                        <div className="col-span-8 sm:col-span-10 relative h-6 bg-white/5 rounded overflow-hidden">
                          <div className="absolute left-0 right-0 h-full bg-sky-950/30 border border-sky-800/40 rounded flex items-center px-2 text-[8px] font-mono text-sky-300">
                            Stereo_Master_Audio_Sync.wav
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </motion.div>
            </section>


            {/* SKILLS SECTION (BENTO GRID WITH TILT CARD SUPPORT) */}
            <section id="skills" className="py-24 relative">
              <div className="flex flex-col items-center text-center mb-16">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs tracking-widest uppercase text-lavender-glow">CAPABILITIES DECK</span>
                </div>
                <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
                  Professional Toolbox & Skills
                </h3>
                <p className="text-sm sm:text-base text-gray-400 max-w-2xl font-light">
                  Highly structural and technical skill matrix focusing on high-retention short form and cinematic narrative construction.
                </p>
              </div>

              {/* Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* 1. Video Editing */}
                <TiltCard className="border-white/5 group h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-purple/20 border border-royal-purple/20 mb-6 group-hover:scale-110 transition-transform">
                    <Video className="h-6 w-6 text-lavender-glow" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Video Editing</h4>
                  <ul className="space-y-3">
                    {[
                      "Advanced Timeline Cutting",
                      "Multi-cam Editing",
                      "High-Retention Pacing",
                      "Audio Syncing"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <Check className="h-4 w-4 text-lavender-glow flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>

                {/* 2. VFX & Motion Graphics */}
                <TiltCard className="border-white/5 group h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-purple/20 border border-royal-purple/20 mb-6 group-hover:scale-110 transition-transform">
                    <Sparkles className="h-6 w-6 text-lavender-glow" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">VFX & Motion Graphics</h4>
                  <ul className="space-y-3">
                    {[
                      "2D/3D Fusion Effects",
                      "Keyframing",
                      "Advanced Masking",
                      "Motion Tracking",
                      "Text Animations"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <Check className="h-4 w-4 text-lavender-glow flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>

                {/* 3. Color Grading */}
                <TiltCard className="border-white/5 group h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-purple/20 border border-royal-purple/20 mb-6 group-hover:scale-110 transition-transform">
                    <Palette className="h-6 w-6 text-lavender-glow" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Color Grading</h4>
                  <ul className="space-y-3">
                    {[
                      "Color Correction",
                      "Shot Matching",
                      "LUTs Application",
                      "Cinematic Color Grading"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <Check className="h-4 w-4 text-lavender-glow flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>

                {/* 4. Short-Form Content */}
                <TiltCard className="border-white/5 group h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-purple/20 border border-royal-purple/20 mb-6 group-hover:scale-110 transition-transform">
                    <Smartphone className="h-6 w-6 text-lavender-glow" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Short-Form Content</h4>
                  <ul className="space-y-3">
                    {[
                      "TikTok Videos",
                      "Instagram Reels",
                      "YouTube Shorts"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <Check className="h-4 w-4 text-lavender-glow flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>

              </div>
            </section>


            {/* SOFTWARE EXPERTISE SECTION */}
            <section id="software" className="py-24 relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Visual software icons block */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-8 bg-rich-violet rounded-full" />
                    <span className="font-mono text-xs tracking-widest uppercase text-lavender-glow">
                      CREATIVE ENGINE
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                    Primary Software Stack
                  </h3>

                  <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                    Powering cinematic grades and rapid, viral pacing through advanced industry standard editors. Fully customized shortcut layouts mapped for optimal turnaround times.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                    {[
                      { name: "DaVinci Resolve", sub: "Advanced Studio", initial: "Dr" },
                      { name: "CapCut Standard", sub: "PC & Mobile Work", initial: "Cc" },
                      { name: "Adobe Photoshop", sub: "Layouts & Assets", initial: "Ps" }
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-white/5 bg-white/5 flex flex-col justify-between">
                        <div className="h-8 w-8 rounded-lg bg-royal-purple/20 border border-royal-purple/30 text-xs font-mono font-bold text-lavender-glow flex items-center justify-center">
                          {item.initial}
                        </div>
                        <div className="mt-4">
                          <h5 className="font-bold text-xs text-white uppercase tracking-wider">{item.name}</h5>
                          <p className="text-[10px] text-gray-500 font-mono">{item.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Software Skill Meters (interactive progress bars) */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="space-y-8 bg-black/25 p-8 rounded-2xl border border-white/5 backdrop-blur-sm"
                >
                  {/* Skill item: Resolve */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-end font-mono text-xs">
                      <span className="text-white font-bold tracking-wider">DAVINCI RESOLVE</span>
                      <span className="text-[#B794F6]">ADVANCED | 95%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "95%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-royal-purple via-rich-violet to-lavender-glow"
                        style={{ boxShadow: "0 0 10px rgba(183,148,246,0.3)" }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>Timeline cutting, Color grading nodes</span>
                      <span>95 RENDERING VALUE</span>
                    </div>
                  </div>

                  {/* Skill item: CapCut */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-end font-mono text-xs">
                      <span className="text-white font-bold tracking-wider">CAPCUT (PC & MOBILE)</span>
                      <span className="text-[#B794F6]">90%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "90%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-royal-purple via-rich-violet to-lavender-glow"
                        style={{ boxShadow: "0 0 10px rgba(183,148,246,0.3)" }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>Trending transitions, High-Retention Reels pacing</span>
                      <span>90 RENDERING VALUE</span>
                    </div>
                  </div>

                  {/* Skill item: Photoshop */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-end font-mono text-xs">
                      <span className="text-white font-bold tracking-wider">ADOBE PHOTOSHOP</span>
                      <span className="text-[#B794F6]">85%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-royal-purple via-rich-violet to-lavender-glow"
                        style={{ boxShadow: "0 0 10px rgba(183,148,246,0.3)" }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                      <span>VFX Matte paintings, VFX elements & asset layout</span>
                      <span>85 RENDERING VALUE</span>
                    </div>
                  </div>
                </motion.div>

              </div>
            </section>


            {/* EXPERIENCE SECTION (VERTICAL TIMELINE WORKFLOW) */}
            <section id="experience" className="py-24 relative">
              <div className="flex flex-col items-center text-center mb-20">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs tracking-widest uppercase text-lavender-glow">WORK CHRONICLE</span>
                </div>
                <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
                  Professional Experience
                </h3>
                <p className="text-sm sm:text-base text-gray-400 max-w-2xl font-light">
                  A timeline of shaping narratives, correcting shots, and delivering high-retention stories over 2 years of dedicated workflows.
                </p>
              </div>

              {/* Vertical Timeline */}
              <div className="relative max-w-3xl mx-auto">
                {/* Continuous Center timeline line */}
                <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

                {/* Timeline Items strictly using requested text */}
                <div className="space-y-12">
                  
                  {/* Event 1 */}
                  <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative flex flex-col md:flex-row items-start md:items-center"
                  >
                    <div className="absolute left-6 md:left-1/2 h-4 w-4 rounded-full bg-lavender-glow -translate-x-1/2 border-4 border-[#12081F] z-10 shadow-[0_0_15px_3px_rgba(183,148,246,0.6)]" />
                    
                    <div className="pl-14 md:pl-0 md:w-1/2 md:pr-12 md:text-right">
                      <div className="inline-block px-3 py-1 rounded bg-royal-purple/30 border border-royal-purple/40 font-mono text-[10px] text-lavender-glow tracking-widest mb-3 uppercase">
                        Cinematic Narrative
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                        Commercial & Social Cut
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                        Conducted professional video editing and color grading for commercial, educational and social media content.
                      </p>
                    </div>
                  </motion.div>

                  {/* Event 2 */}
                  <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative flex flex-col md:flex-row items-start md:items-center md:flex-row-reverse"
                  >
                    <div className="absolute left-6 md:left-1/2 h-4 w-4 rounded-full bg-lavender-glow -translate-x-1/2 border-4 border-[#12081F] z-10 shadow-[0_0_15px_3px_rgba(183,148,246,0.6)]" />
                    
                    <div className="pl-14 md:pl-0 md:w-1/2 md:pl-12">
                      <div className="inline-block px-3 py-1 rounded bg-royal-purple/30 border border-royal-purple/40 font-mono text-[10px] text-lavender-glow tracking-widest mb-3 uppercase">
                        Short-Form Pacing
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                        High-Retention Reelcraft
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                        Created high-retention short-form reels tailored for fast-paced mobile engagement and platform algorithms.
                      </p>
                    </div>
                  </motion.div>

                  {/* Event 3 */}
                  <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative flex flex-col md:flex-row items-start md:items-center"
                  >
                    <div className="absolute left-6 md:left-1/2 h-4 w-4 rounded-full bg-lavender-glow -translate-x-1/2 border-4 border-[#12081F] z-10 shadow-[0_0_15px_3px_rgba(183,148,246,0.6)]" />
                    
                    <div className="pl-14 md:pl-0 md:w-1/2 md:pr-12 md:text-right">
                      <div className="inline-block px-3 py-1 rounded bg-royal-purple/30 border border-royal-purple/40 font-mono text-[10px] text-lavender-glow tracking-widest mb-3 uppercase">
                        Advanced Fusion Pipeline
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                        Fusion Node Compositing
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                        Produced 2D and 3D Fusion motion graphics featuring smooth node setups, text transitions, tracking, and keyframing.
                      </p>
                    </div>
                  </motion.div>

                  {/* Event 4 */}
                  <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative flex flex-col md:flex-row items-start md:items-center md:flex-row-reverse"
                  >
                    <div className="absolute left-6 md:left-1/2 h-4 w-4 rounded-full bg-lavender-glow -translate-x-1/2 border-4 border-[#12081F] z-10 shadow-[0_0_15px_3px_rgba(183,148,246,0.6)]" />
                    
                    <div className="pl-14 md:pl-0 md:w-1/2 md:pl-12">
                      <div className="inline-block px-3 py-1 rounded bg-royal-purple/30 border border-royal-purple/40 font-mono text-[10px] text-lavender-glow tracking-widest mb-3 uppercase">
                        Fast Pipeline
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                        Trending VFX & Speed Deliveries
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                        Delivered fast-turnaround projects with trending effects and transitions, maintaining top high-retention ratios.
                      </p>
                    </div>
                  </motion.div>

                  {/* Event 5 */}
                  <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative flex flex-col md:flex-row items-start md:items-center"
                  >
                    <div className="absolute left-6 md:left-1/2 h-4 w-4 rounded-full bg-lavender-glow -translate-x-1/2 border-4 border-[#12081F] z-10 shadow-[0_0_15px_3px_rgba(183,148,246,0.6)]" />
                    
                    <div className="pl-14 md:pl-0 md:w-1/2 md:pr-12 md:text-right">
                      <div className="inline-block px-3 py-1 rounded bg-royal-purple/30 border border-royal-purple/40 font-mono text-[10px] text-lavender-glow tracking-widest mb-3 uppercase">
                        Master Storytelling
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-2 uppercase tracking-wide">
                        Raw Footage Metamorphosis
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                        Transformed raw footage into structured cinematic stories, carefully syncing soundscapes and pacing transitions.
                      </p>
                    </div>
                  </motion.div>

                </div>
              </div>
            </section>


            {/* LANGUAGES SECTION */}
            <section id="languages" className="py-24 relative">
              <div className="flex flex-col items-center text-center mb-16">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs tracking-widest uppercase text-lavender-glow">COGNITIVE TOOLS</span>
                </div>
                <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
                  Languages
                </h3>
                <p className="text-sm text-gray-400 max-w-2xl font-light">
                  Multicultural and multilingual communication enabling seamless collaboration with global creative agencies.
                </p>
              </div>

              {/* Languages Display Badges strictly based on requested languages */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { name: "Urdu", level: "Native", desc: "Fluent daily narrative structure", percent: "100%" },
                  { name: "Punjabi", level: "Native", desc: "Regional cultural pacing dialect", percent: "100%" },
                  { name: "English", level: "Professional", desc: "Global industry integration & client communication", percent: "85%" }
                ].map((lang, idx) => (
                  <div key={idx} className="h-full">
                    <TiltCard className="border-white/5 bg-[#12081F]/40 p-6 flex flex-col justify-between h-full">
                      <div>
                        <span className="font-mono text-[11px] tracking-widest text-[#B794F6] uppercase">{lang.level}</span>
                        <h4 className="text-xl font-bold text-white mt-1 uppercase tracking-wide">{lang.name}</h4>
                        <p className="text-xs text-gray-400 mt-2 font-mono font-light">{lang.desc}</p>
                      </div>
                      <div className="mt-6">
                        <div className="flex justify-between text-[10px] font-mono text-gray-500 mb-1">
                          <span>PROFICIENCY</span>
                          <span>{lang.percent}</span>
                        </div>
                        <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: lang.percent }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="h-full bg-rich-violet rounded-full" 
                          />
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                ))}
              </div>
            </section>


            {/* CONTACT SECTION */}
            <section id="contact" className="py-24 relative mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Contact visual title */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="lg:col-span-6 space-y-6"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-8 bg-rich-violet rounded-full" />
                    <span className="font-mono text-xs tracking-widest uppercase text-lavender-glow">
                      INBOUND GATES
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-5xl font-bold tracking-tight text-gradient">
                    Let's Render Your Story
                  </h3>

                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light">
                    Have raw timelines ready for cinematic transformations? Book Ibraheem Mughal for contract work, viral short form editing retainer slots, or major VFX Fusion compositing.
                  </p>

                  <div className="space-y-4 pt-4">
                    
                    {/* Phone */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-purple/20 border border-white/5">
                        <Phone className="h-5 w-5 text-lavender-glow" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Phone</p>
                        <a href="tel:03079197000" className="text-sm font-semibold text-white cursor-none hover:text-lavender-glow transition-all">03079197000</a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-purple/20 border border-white/5">
                        <Mail className="h-5 w-5 text-lavender-glow" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Email Interface</p>
                        <a href="mailto:im7172373@gmail.com" className="text-sm font-semibold text-white cursor-none hover:text-lavender-glow transition-all">im7172373@gmail.com</a>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-purple/20 border border-white/5">
                        <MapPin className="h-5 w-5 text-lavender-glow" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Studio Location</p>
                        <p className="text-sm font-semibold text-white">Gujranwala, Punjab, Pakistan</p>
                      </div>
                    </div>

                    {/* Social Coordinates */}
                    <div className="pt-6 border-t border-white/5 space-y-4">
                      <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Social Coordinates</p>
                      <div className="flex gap-4">
                        <MagneticButton
                          onClick={() => window.open("https://linkedin.com/in/ibraheem-mughal", "_blank")}
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-purple/20 border border-white/5 hover:border-lavender-glow/40 transition-colors"
                        >
                          <Linkedin className="h-5 w-5 text-lavender-glow" />
                        </MagneticButton>
                        <MagneticButton
                          onClick={() => window.open("https://facebook.com", "_blank")}
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-purple/20 border border-white/5 hover:border-lavender-glow/40 transition-colors"
                        >
                          <Facebook className="h-5 w-5 text-lavender-glow" />
                        </MagneticButton>
                      </div>
                    </div>

                  </div>
                </motion.div>

                {/* Substantive Contact Card form (using requested info without faking backend servers) */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="lg:col-span-6"
                >
                  <div className="rounded-2xl glass-card p-6 md:p-8 space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-royal-purple/20 blur-2xl pointer-events-none" />
                    
                    <h4 className="font-mono text-xs tracking-widest text-lavender-glow uppercase border-b border-white/5 pb-3">DIRECT INBOUND ROUTE</h4>
                    
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lavender-glow/40 focus:ring-1 focus:ring-lavender-glow/40 transition-all duration-300 cursor-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. john@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lavender-glow/40 focus:ring-1 focus:ring-lavender-glow/40 transition-all duration-300 cursor-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Select Service</label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full bg-[#1A0C2E]/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-lavender-glow/40 focus:ring-1 focus:ring-lavender-glow/40 transition-all duration-300 cursor-none"
                        >
                          <option value="Video Editing" className="bg-[#12081F] text-white">Video Editing (Commercial / Social)</option>
                          <option value="VFX Compositing" className="bg-[#12081F] text-white">VFX & Motion Compositing</option>
                          <option value="Short-Form Reels" className="bg-[#12081F] text-white">High-Retention Short-Form Reels</option>
                          <option value="Retainer / Collaboration" className="bg-[#12081F] text-white">Retainer / Collaboration</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Project Brief / Message</label>
                        <textarea
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Describe your project timeline, style preferences, or goals..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lavender-glow/40 focus:ring-1 focus:ring-lavender-glow/40 transition-all duration-300 cursor-none resize-none"
                        />
                      </div>

                      {formStatus === "success" && (
                        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-xs text-green-400 font-mono">
                          ✓ Transmission complete! Ibraheem will review your coordinates shortly.
                        </div>
                      )}

                      {formStatus === "error" && (
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400 font-mono">
                          ✗ Transmission failed. Please try again or email directly.
                        </div>
                      )}

                      <MagneticButton
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="w-full rounded-xl bg-gradient-to-r from-royal-purple to-rich-violet py-4 text-xs font-bold tracking-wider text-white shadow-[0_5px_15px_rgba(109,58,239,0.3)] hover:shadow-[0_5px_25px_rgba(183,148,246,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {formStatus === "submitting" ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            TRANSMITTING...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" /> TRANSMIT SIGNAL
                          </>
                        )}
                      </MagneticButton>
                    </form>

                    <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/5">
                      <button 
                        type="button"
                        onClick={() => window.open("mailto:im7172373@gmail.com", "_blank")}
                        className="text-[10px] font-mono text-gray-500 hover:text-lavender-glow transition-colors cursor-none flex items-center gap-1"
                      >
                        <Mail className="h-3 w-3" /> DIRECT EMAIL
                      </button>
                      <span className="text-white/10 font-mono text-[10px]">|</span>
                      <button 
                        type="button"
                        onClick={() => window.open("tel:03079197000", "_blank")}
                        className="text-[10px] font-mono text-gray-500 hover:text-lavender-glow transition-colors cursor-none flex items-center gap-1"
                      >
                        <Phone className="h-3 w-3" /> CALL DIRECT
                      </button>
                    </div>

                    <div className="text-[10px] text-gray-500 font-mono text-center">
                      SECURE CLIENT-PORTAL | GUJRANWALA PIPELINE
                    </div>
                  </div>
                </motion.div>

              </div>
            </section>

          </main>

          {/* Aesthetic Luxury Footer */}
          <footer className="relative z-10 border-t border-white/5 py-12 bg-[#12081F]">
            <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="text-center md:text-left">
                <div className="font-bold tracking-widest text-white text-sm mb-2 uppercase flex items-center justify-center md:justify-start gap-1">
                  <span>Ibraheem Mughal</span>
                  <span className="text-xs font-mono text-lavender-glow font-light">| CREATOR</span>
                </div>
                <p className="text-[11px] text-gray-500 font-mono uppercase tracking-widest">
                  © {new Date().getFullYear()} Ibraheem Mughal. Crafted with Luxury VFX specs.
                </p>
              </div>

              {/* Social links & system status */}
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="flex gap-4">
                  <a
                    href="https://linkedin.com/in/ibraheem-mughal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-lavender-glow transition-colors cursor-none"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-lavender-glow transition-colors cursor-none"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
                <div className="text-[10px] font-mono text-gray-500 tracking-wider">
                  DEVELOPER SYSTEM STATUS: OK
                </div>
              </div>

            </div>
          </footer>
        </>
      )}

    </div>
  );
}
