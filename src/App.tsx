import { motion } from 'motion/react';
import { Gamepad2, ArrowUpRight } from 'lucide-react';

// Modular Components
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import FeaturedProjects from './components/FeaturedProjects';
import AdditionalProjects from './components/AdditionalProjects';
import Skills from './components/Skills';
import ProblemSolving from './components/ProblemSolving';
import FutureGoals from './components/FutureGoals';
import Contact from './components/Contact';

export default function App() {
  const navLinks = [
    { name: '소개', href: '#about' },
    { name: '기술 성장 과정', href: '#timeline' },
    { name: '주요 프로젝트', href: '#labs-hub' },
    { name: '프로젝트', href: '#additional-projects' },
    { name: '기술 스택', href: '#skills' },
    { name: '문제 해결 경험', href: '#problem-solving' },
    { name: '연락처', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white selection:bg-indigo-500/30 selection:text-indigo-200" id="top">
      
      {/* 1. Glass Floating Header */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/75 border-b border-indigo-500/10 px-4 md:px-8 py-3.5 flex justify-between items-center transition-all">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-mono font-black border border-indigo-400/20">
            K
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-xs tracking-wider text-white uppercase select-none leading-none">
              Kim Taehwan
            </span>
            <span className="font-mono text-[8px] text-indigo-400 font-bold uppercase tracking-widest mt-0.5 select-none leading-none">
              Game Dev Labs
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="font-mono text-[10px] sm:text-xs text-gray-400 hover:text-white uppercase font-bold tracking-widest transition-colors select-none"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Anchor Badge */}
        <div className="flex items-center gap-2 bg-indigo-500/5 px-2.5 py-1.5 rounded-full border border-indigo-500/15">
          <span className="text-[9px] font-mono font-bold uppercase text-indigo-300">v1.2 Enhanced</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </header>

      {/* 2. Primary Page Body Layout */}
      <main className="relative pb-20">
        
        {/* Dynamic decorative backdrop grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-50" />

        {/* Section: Hero */}
        <Hero />

        {/* Section: About Me story */}
        <About />

        {/* Section: Technical timeline */}
        <Timeline />

        {/* Section: Featured Projects (Major Showcase with Multi-Media Console) */}
        <FeaturedProjects />

        {/* Section: Additional Projects */}
        <AdditionalProjects />

        {/* Section: Skills Grid (The Arsenal) */}
        <Skills />

        {/* Section: Problem Solving Case Studies */}
        <ProblemSolving />

        {/* Section: Future Goals */}
        <FutureGoals />

        {/* Section: Contact */}
        <Contact />

      </main>

      {/* Elegant Footer */}
      <footer className="border-t border-indigo-500/10 py-8 text-center text-xs text-gray-500 font-sans">
        <p>© 2026 Kim Taehwan. All Rights Reserved. 국내 개발 직군 지원을 위한 포트폴리오.</p>
        <p className="mt-1 text-indigo-400/60 text-[10px] uppercase tracking-widest font-mono">Constructed with React & TypeScript</p>
      </footer>

    </div>
  );
}
