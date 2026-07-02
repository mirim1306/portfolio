import { Github, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 max-w-4xl mx-auto scroll-mt-12 bg-gradient-to-b from-slate-950/0 to-slate-950/40 rounded-3xl border-t border-indigo-500/5 mb-12 font-sans">
      
      {/* Title */}
      <div className="mb-10 text-center font-sans">
        <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">06 / COMMUNICATION</span>
        <h2 className="text-3xl font-sans font-black tracking-tight text-white uppercase mt-1">
          연락처
        </h2>
        <div className="h-1 w-12 bg-indigo-500 mt-2 rounded mx-auto" />
        <p className="text-gray-400 text-xs mt-2.5 max-w-sm mx-auto font-sans">개발 자산 교류, 코드 협업 및 신입 개발자 채용과 관련한 연락은 언제나 환영합니다.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 max-w-4xl mx-auto font-sans">
        <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/10 flex items-center gap-3 hover:border-indigo-400/25 transition-all">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-indigo-500/15 flex items-center justify-center text-indigo-400 shrink-0">
            <Github className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-sans text-gray-500 uppercase tracking-widest block">GitHub</span>
            <a 
              href="https://github.com/mirim1306" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-indigo-400 font-semibold text-[11px] sm:text-xs md:text-[11px] lg:text-[12px] xl:text-sm whitespace-nowrap transition-colors mt-0.5 block"
            >
              github.com/mirim1306
            </a>
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/10 flex items-center gap-3 hover:border-indigo-400/25 transition-all">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-indigo-500/15 flex items-center justify-center text-indigo-400 shrink-0">
            <Mail className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-sans text-gray-500 uppercase tracking-widest block">개인 이메일</span>
            <a 
              href="mailto:kimtaehwanlove1@gmail.com"
              className="text-white hover:text-indigo-400 font-semibold text-[11px] sm:text-xs md:text-[11px] lg:text-[12px] xl:text-sm whitespace-nowrap transition-colors mt-0.5 block"
            >
              kimtaehwanlove1@gmail.com
            </a>
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/10 flex items-center gap-3 hover:border-indigo-400/25 transition-all">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-indigo-500/15 flex items-center justify-center text-indigo-400 shrink-0">
            <Mail className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-sans text-gray-500 uppercase tracking-widest block">학교 이메일</span>
            <a 
              href="mailto:s2442@e-mirim.hs.kr"
              className="text-white hover:text-indigo-400 font-semibold text-[11px] sm:text-xs md:text-[11px] lg:text-[12px] xl:text-sm whitespace-nowrap transition-colors mt-0.5 block"
            >
              s2442@e-mirim.hs.kr
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center max-w-md mx-auto">
        <div className="bg-slate-950/40 py-3 px-4 rounded-xl border border-indigo-500/5 text-[11px] leading-relaxed text-gray-400 font-sans inline-block">
          &gt; 대한민국 서울 • 게임 및 소프트웨어 시스템 개발자 김태환.
        </div>
      </div>

    </section>
  );
}
