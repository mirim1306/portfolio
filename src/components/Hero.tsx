import { motion } from 'motion/react';
import { Gamepad2, ArrowDown, Code, Cpu } from 'lucide-react';

export default function Hero() {
  const handleScrollDown = () => {
    const nextSec = document.getElementById('about');
    if (nextSec) {
      nextSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden py-16 font-sans">
      
      {/* Premium dark matrix/vector graphics background effect */}
      <div className="absolute inset-0 bg-radial-at-c from-slate-950 via-slate-950 to-slate-950 -z-20" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      {/* Hero Badge Tag */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-indigo-500/30 rounded-full text-xs font-sans text-indigo-300 font-semibold uppercase tracking-wider mb-6 shadow-sm"
      >
        <Gamepad2 className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
        <span>소프트웨어 엔지니어링 포트폴리오</span>
      </motion.div>

      {/* Name and Slogans */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="max-w-3xl font-sans"
      >
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tight text-white uppercase select-none leading-tight">
          김태환
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 block text-2xl sm:text-4xl mt-3 font-semibold tracking-widest">
            경험으로 성장하는 개발자
          </span>
        </h1>
        
        <p className="text-gray-200 text-sm sm:text-base max-w-2xl mx-auto mt-8 leading-relaxed font-sans font-medium bg-slate-950/40 p-5 border border-indigo-500/10 rounded-2xl">
          게임 개발을 시작으로 웹 서비스 개발까지 다양한 프로젝트를 경험하며 새로운 기술을 배우고 프로젝트에 적용하고 있습니다.<br className="hidden sm:inline" />
          문제를 해결하는 과정을 즐기며, 경험을 통해 꾸준히 성장하는 개발자가 되고자 합니다.
        </p>
      </motion.div>

      {/* Metrics / Keywords Row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl w-full mt-12 bg-slate-950/40 p-4 rounded-2xl border border-indigo-500/10 backdrop-blur-sm shadow-inner font-sans"
      >
        <div className="text-center p-2 border-r border-indigo-500/10 last:border-0 sm:last:border-r font-sans">
          <div className="flex items-center justify-center text-blue-400 gap-1.5">
            <Code className="w-3.5 h-3.5" />
            <span className="font-sans text-xs font-bold uppercase tracking-wider">사용 언어 (Languages)</span>
          </div>
          <p className="text-white font-bold text-sm mt-1 font-sans">Java • Python • JS</p>
        </div>

        <div className="text-center p-2 border-r border-indigo-500/10 last:border-0 font-sans">
          <div className="flex items-center justify-center text-purple-400 gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span className="font-sans text-xs font-bold uppercase tracking-wider">핵심 역량 (Focus Areas)</span>
          </div>
          <p className="text-white font-bold text-sm mt-1 font-sans">상태 동기화 • 최적 알고리즘</p>
        </div>

        <div className="text-center p-2 col-span-2 sm:col-span-1 font-sans">
          <div className="flex items-center justify-center text-indigo-400 gap-1.5">
            <Gamepad2 className="w-3.5 h-3.5" />
            <span className="font-sans text-xs font-bold uppercase tracking-wider">주요 개발작 (Showcases)</span>
          </div>
          <p className="text-white font-bold text-sm mt-1 font-sans">3대 핵심 시뮬레이션</p>
        </div>
      </motion.div>

      {/* Primary CTA scroll trigger */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="mt-14 font-sans"
      >
        <button 
          onClick={handleScrollDown}
          className="flex flex-col items-center gap-2 group text-indigo-300 hover:text-white transition-colors cursor-pointer focus:outline-none select-none bg-indigo-500/5 hover:bg-indigo-500/10 px-5 py-3 rounded-2xl border border-indigo-500/15 font-sans"
        >
          <span className="font-sans text-[11px] uppercase font-bold tracking-widest group-hover:translate-y-1 transition-transform">
            프로젝트 개발 로그 탐색하기
          </span>
          <ArrowDown className="w-4 h-4 text-indigo-400 animate-bounce" />
        </button>
      </motion.div>

    </section>
  );
}
