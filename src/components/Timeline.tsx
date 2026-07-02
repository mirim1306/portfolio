import { Terminal, Code, Layers, Sparkles, ArrowDown } from 'lucide-react';

export default function Timeline() {
  const steps = [
    {
      language: 'Python',
      project: '체스 카드 개발',
      outcome: '객체지향 설계와 게임 상태 관리 학습',
      color: 'from-blue-500/20 to-cyan-500/10',
      borderColor: 'border-blue-500/20',
      badgeColor: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
      icon: <Terminal className="w-5 h-5 text-blue-400" />,
      description: '좌표 이동 벡터 계산 및 기물 포획 처리를 위한 8x8 보드 좌표 시스템을 설계하고, 게임 상태 스냅샷 캐시 기법을 객체지향 패턴으로 개발하였습니다.'
    },
    {
      language: 'Java',
      project: '레인보우 홀덤 개발',
      outcome: '턴 시스템과 게임 로직 구현 경험',
      color: 'from-indigo-500/20 to-blue-500/10',
      borderColor: 'border-indigo-500/20',
      badgeColor: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
      icon: <Layers className="w-5 h-5 text-indigo-400" />,
      description: '동시성 있는 소켓 서버 및 멀티스레드 기반의 턴 진행 제어 시스템을 구축하였습니다. 가중치 베팅 처리, 규칙 매칭 카드 조합 감지 등의 비즈니스 로직을 동시성 락을 설계해 구현했습니다.'
    },
    {
      language: 'JavaScript',
      project: '오목까기 개발',
      outcome: '웹 기반 게임 개발 경험',
      color: 'from-purple-500/20 to-indigo-500/10',
      borderColor: 'border-purple-500/20',
      badgeColor: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
      icon: <Code className="w-5 h-5 text-purple-400" />,
      description: 'HTML5 Canvas를 활용한 브라우저 네이티브 게임 렌더링에 알맞도록 격자 분석 오목 스냅 센서, 2D 탄성 구체 충돌 벡터 물리 법칙 수식 등을 캔버스에 직접 이식하고 제어하였습니다.'
    },
    {
      language: 'React',
      project: 'Spring Framework',
      outcome: '현재 학습 중',
      color: 'from-emerald-500/20 to-teal-500/10',
      borderColor: 'border-emerald-500/20',
      badgeColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
      icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
      description: '웹 프론트엔드의 React 컴포넌트 선언적 뷰 설계와 백엔드 Spring Framework 간의 유연한 API 연계 및 데이터 설계 가공 능력을 다져나가며 한 걸음 더 진화하고 있습니다.'
    }
  ];

  return (
    <section id="timeline" className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-12">
      
      {/* SECTION HEADER */}
      <div className="border-b border-indigo-500/10 pb-8 text-center md:text-left mb-16 font-sans">
        <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">03 / LEVEL EVOLUTION</span>
        <h2 className="text-3xl font-sans font-extrabold tracking-tight text-white uppercase mt-1">
          기술 성장 과정
        </h2>
        <div className="h-1 w-16 bg-indigo-500 rounded-full mt-3 mx-auto md:mx-0" />
        <p className="text-gray-400 text-sm mt-3 leading-relaxed">
          다양한 언어와 프레임워크를 학습하며 기초 프로그래밍부터 객체지향 설계, 안정적인 멀티스레드 흐름 제어, 그리고 브라우저 기반 시뮬레이터 렌더링에 이르기까지 점진적으로 누적된 기술 성장을 보여줍니다.
        </p>
      </div>

      {/* CONTINUOUS IMPROVEMENT FLOW DIAGRAM */}
      <div className="space-y-8 relative font-sans">
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center">
            
            {/* STAGE MAIN ROW CARD */}
            <div className={`w-full bg-gradient-to-br ${step.color} border ${step.borderColor} p-6 md:p-8 rounded-2xl relative shadow-lg hover:border-indigo-400/30 transition-all duration-300 group`}>
              
              {/* STAGE HEADER METADATA */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-500/10 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 rounded-xl border border-indigo-500/20">
                    {step.icon}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-gray-500 block uppercase tracking-widest">CHRONOLOGICAL ENGINE</span>
                    <h3 className="text-md font-sans font-black text-white uppercase tracking-wide">
                      {step.language}
                    </h3>
                  </div>
                </div>
                <span className={`font-mono text-[9px] font-black uppercase px-2.5 py-1 rounded border ${step.badgeColor}`}>
                  STAGE 0{idx + 1}
                </span>
              </div>

              {/* GROWTH STEPS (RECRUITER REQUESTED DISPLAY FLOW) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pl-1">
                
                {/* Language / Stack Title */}
                <div className="md:col-span-3">
                  <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-bold mb-0.5">{step.language}</div>
                  <div className="text-white font-sans font-extrabold text-sm">사용 언어</div>
                </div>

                {/* Arrow Connector ↓ */}
                <div className="md:col-span-1 flex md:justify-center">
                  <span className="text-indigo-500/60 font-semibold text-lg md:rotate-[-90deg]">↓</span>
                </div>

                {/* Chess Card / Project Name */}
                <div className="md:col-span-4">
                  <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-bold mb-0.5">{step.project}</div>
                  <div className="text-gray-200 font-sans font-medium text-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                    수행 단계
                  </div>
                </div>

                {/* Arrow Connector ↓ */}
                <div className="md:col-span-1 flex md:justify-center">
                  <span className="text-indigo-500/60 font-semibold text-lg md:rotate-[-90deg]">↓</span>
                </div>

                {/* Output Core Knowledge */}
                <div className="md:col-span-3 font-sans">
                  <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-bold mb-0.5">성장 포인트</div>
                  <div className="text-emerald-400 font-sans font-bold text-xs leading-relaxed bg-emerald-500/5 border border-emerald-500/10 px-2.5 py-1 rounded">
                    {step.outcome}
                  </div>
                </div>

              </div>

              {/* BRIEF SYSTEM SUMMARY DESCRIPTOR */}
              <div className="mt-5 pt-4 border-t border-indigo-500/5">
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>

            </div>

            {/* FLOW INDICATOR ↓ BETWEEN CARDS */}
            {idx < steps.length - 1 && (
              <div className="py-4 flex flex-col items-center gap-1 animate-pulse">
                <div className="h-6 w-0.5 bg-gradient-to-b from-indigo-500/40 to-indigo-500/10" />
                <ArrowDown className="w-4 h-4 text-indigo-400/80" />
                <div className="h-6 w-0.5 bg-gradient-to-b from-indigo-500/10 to-indigo-500/40" />
              </div>
            )}

          </div>
        ))}
      </div>

    </section>
  );
}
