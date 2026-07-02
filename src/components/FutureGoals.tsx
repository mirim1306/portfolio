import { Award, Target, Rocket, Heart } from 'lucide-react';

export default function FutureGoals() {
  const goals = [
    {
      title: '더 복잡한 전략 게임 개발',
      icon: <Target className="w-5 h-5 text-blue-400" />,
      desc: '체스 카드, 레인보우 홀덤처럼 규칙이 치밀하게 맞물려 작동하고 플레이어의 다양한 인터랙션을 요구하는 고난도 전략 장르의 핵심 시뮬레이션 시스템을 설계 개발할 것입니다.'
    },
    {
      title: 'AI 구현 능력 향상',
      icon: <Award className="w-5 h-5 text-purple-400" />,
      desc: '오목이나 체스 등에 탑재한 탐색 예측 로직을 한 단계 심화 학습하여, 유저의 전략적 플레이에 유연하고 실감 나게 피드백하는 고도화된 의사결정 인공지능 에이전트를 개발하겠습니다.'
    },
    {
      title: '백엔드 및 배포 기술 학습',
      icon: <Rocket className="w-5 h-5 text-emerald-400" />,
      desc: 'Spring Framework와 관계형 DB(MySQL, Oracle) 활용 지식을 실전 수준으로 가속하고, 안정적인 호스팅 실현을 위한 현대적인 애플리케이션 빌드 배포 기법과 백엔드 구조를 탄탄히 마스터하겠습니다.'
    },
    {
      title: '사용자에게 즐거운 경험을 제공하는 게임 개발',
      icon: <Heart className="w-5 h-5 text-rose-400" />,
      desc: '미세 버그를 원천 봉쇄하는 철저한 예외 처리와 매끄러운 2D 물리 반동 처리를 기반으로 하여, 지연 없이 쾌적하게 구동되는 순수하고 차별화된 플레이의 감동을 선사하는 개발자가 되겠습니다.'
    }
  ];

  return (
    <section id="future-goals" className="py-20 px-4 max-w-5xl mx-auto scroll-mt-12 font-sans">
      
      {/* Title */}
      <div className="mb-12 text-center sm:text-left font-sans">
        <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">05 / LEARNING JOURNEY</span>
        <h2 className="text-3xl font-sans font-black tracking-tight text-white uppercase mt-1">
          향후 목표 및 학습 과정
        </h2>
        <div className="h-1 w-12 bg-indigo-500 mt-2 rounded mx-auto sm:mx-0" />
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-sans">
        {goals.map((gl, idx) => (
          <div 
            key={idx}
            className="bg-slate-950/60 p-5 rounded-2xl border border-indigo-500/10 shadow hover:border-indigo-400/25 transition-all relative overflow-hidden font-sans"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/15">
                {gl.icon}
              </div>
              <h3 className="text-sm sm:text-base font-sans font-bold text-white uppercase tracking-wide">
                {gl.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pl-1 font-sans">
              {gl.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}
