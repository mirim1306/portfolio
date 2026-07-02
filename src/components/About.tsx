import { Gamepad2, Heart, Award, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 max-w-5xl mx-auto scroll-mt-12">
      
      {/* Title */}
      <div className="mb-10 text-center sm:text-left">
        <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">01 / OVERVIEW</span>
        <h2 className="text-3xl font-sans font-black tracking-tight text-white uppercase mt-1">
          소개
        </h2>
        <div className="h-1 w-12 bg-indigo-500 mt-2 rounded mx-auto sm:mx-0" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Story Text Column */}
        <div className="md:col-span-12 lg:col-span-7 space-y-5 leading-relaxed text-gray-300 text-sm sm:text-base font-sans">
          <p className="text-gray-100 font-semibold text-lg">
            "게임을 통한 프로그래밍의 입문부터 웹 서비스 개발까지, 도전을 멈추지 않고 끊임없이 성장합니다."
          </p>

          <p>
            저는 게임 개발을 직접 손으로 시작하며 프로그래밍 전반에 대한 첫 재미를 느끼고 깊은 관심을 가지게 되었습니다. 단순한 픽셀의 움직임을 넘어, 복잡한 게임 시스템의 규칙을 코드로 정형화하고 유기적으로 연결된 세계를 구현하는 과정 속에서 개발자로서의 탄탄한 기본기와 논리적 사고를 기를 수 있었습니다.
          </p>

          <p>
            이후 게임 분야에서 축적한 완성도 높은 시스템 제어와 정밀한 데이터 정합성 관리 경험을 바탕으로, 웹 서비스 및 프레임워크 기반의 애플리케이션 개발까지 기술적 영역을 주도적으로 확장하고 있습니다. 프론트엔드부터 백엔드까지 전체 흐름을 주관하며 실제 유저에게 편리함과 가치를 주는 제품을 만드는 즐거움을 배우고 있습니다.
          </p>

          <p>
            직면하는 다양한 버그나 예상치 못한 에러, 고해상도 병목 현상과 같은 문제를 분석하고 정복해내는 과정을 진심으로 즐깁니다. 새로운 기술과 도구를 두려워하지 않고 배움의 원동력으로 삼으며, 언제나 더 효율적인 아키텍처와 최적화 방안을 모색합니다.
          </p>

          <p className="border-l-4 border-indigo-500 pl-3 py-1 font-medium text-xs sm:text-sm text-indigo-300 bg-indigo-500/5 rounded-r">
            저에게 모든 프로젝트는 단순한 작업물이 아닌, 기술의 한계를 깨고 역량을 단단하게 가꾸는 최고의 성장의 기회입니다. 매 순간 경험을 소중히 흡수하고 다음 도전에 완벽히 이식해 나가는 신뢰도 높은 개발자가 되고자 합니다.
          </p>
        </div>

        {/* Visual Callout Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-slate-950 p-6 rounded-2xl border border-indigo-500/10 shadow-lg relative overflow-hidden">
            <div className="absolute right-3 top-3 opacity-10">
              <Sparkles className="w-16 h-16 text-indigo-400" />
            </div>
            
            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="w-8 h-8 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 border border-blue-500/10">
                <Gamepad2 className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white font-sans uppercase tracking-wider">도전과 성장</h4>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              모든 프로젝트는 저에게 더 높은 기술적 단계를 밟아 나가게 하는 소중한 도구이자 성장의 기회입니다. 새로운 도구를 배우고 프로젝트의 비즈니스 구조에 맞게 커스텀해 내는 일련의 과정에 아낌없이 열정을 투자합니다.
            </p>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-indigo-500/10 shadow-lg relative overflow-hidden">
            <div className="absolute right-3 top-3 opacity-10">
              <Award className="w-16 h-16 text-indigo-400" />
            </div>
            
            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="w-8 h-8 rounded-full bg-purple-500/15 flex items-center justify-center text-purple-400 border border-purple-500/10">
                <Heart className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white font-sans uppercase tracking-wider">기술적 조화</h4>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              게임 내 연산 및 그래픽스 핸들링부터 웹 풀스택에 이르기까지, 다양한 패러다임을 오가며 균형 있는 시야를 넓혀왔습니다. 마주한 시스템의 한계를 명확히 인지하고 정합성 높은 솔루션으로 극복하는 과정을 즐깁니다.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}
