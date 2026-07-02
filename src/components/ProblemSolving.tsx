import { useState } from 'react';
import { Cpu, Terminal, CheckCircle2 } from 'lucide-react';
import { ProblemCase } from '../types';

export default function ProblemSolving() {
  const [activeCaseId, setActiveCaseId] = useState<string>('case-chess-card');

  const cases: ProblemCase[] = [
    {
      id: 'case-chess-card',
      title: '체스 카드: 체스 상태와 카드 상태 동기화 문제 해결',
      challenge: '체스판 상의 기물 정보 관리 상태와, 전투 발생 시 개시되는 카드 대결 배틀 상태 간의 전이 과정에서 기물의 입은 피해량과 정보 유실 및 비동화 오류가 초기 테스트 시 도출되었습니다.',
      investigation: '체스 보드 인스턴스와 카드 대결 시나리오 힙 메모리가 독립적으로 운용되면서, 카드 결투 승패 및 피해량 잔여 오프셋 결과 처리가 체스판으로 즉각 격리 바인딩되지 못하고 데이터 정합성이 훼손되는 흐름이 포착되었습니다.',
      solution: '게임 씬 전환 전후 버퍼 캐시(State Snapshot Cache)를 도입해 카드 결투 직전 상태의 보드 스냅샷을 보존하고, 결투 정리가 끝남과 동시에 해당 피해량 정보 수치를 캡처 회수하여 체스 보드 모델에 트랜잭션 방식으로 실시간 매칭 결합시켰습니다.',
      takeaway: '다중 게임 모델 또는 상태가 복합 교차되는 기동 시스템에서는 독립 버퍼 연산을 바탕으로 양방향 데이터 정합성 인계를 안전하고 오염 없이 통합 통제하는 씬 격리 기법이 중요함을 체득했습니다.'
    },
    {
      id: 'case-rainbow-holdem',
      title: '레인보우 홀덤: 승패 계산 로직 최적화',
      challenge: '커스텀 컬러 무지개 족보 및 공동 카드 매칭 계산 시, 동점 혹은 다각적 베팅 지분 상황에서 복잡한 다중 순합 검색 연산이 루프를 돌며 배당 지급 계산 속도가 저하되는 지체가 발생했습니다.',
      investigation: '색상 일치 가중치 및 숫자 순열을 매번 단순 반복 조회하면서 연산 복잡도가 극대화되었고, 동점자 생성 시 사이드 팟(Split Pot) 분별 지분 백분율 처리에 불필요한 부동소수점 오버헤드가 누적되었습니다.',
      solution: '컬러 가중 및 순율을 단시간에 조회할 수 있는 단일 검증용 비트 마스킹 분할 처리기를 개발하고, 지분 배당 처리를 정교한 정합 비교 매니저(Comparator) 클래스로 리팩토링하여 승패 판정 연산 비용을 80% 이상 최적화했습니다.',
      takeaway: '동시 베팅과 복합 상위 족보 연산 등이 수반되는 비즈니스 설계에서는 단일 비트 마스킹 및 클래스 구조화된 규칙 매니징 정형이 시스템 성능과 신뢰도를 모두 견고히 받쳐줌을 배웠습니다.'
    },
    {
      id: 'case-omok-battle',
      title: '오목까기: AI 착수 우선순위 개선',
      challenge: '착수 예측을 위한 미니맥스 알고리즘과 휴리스틱 적용 시 무차별적인 격자 전수조사로 인하여 탐색 영역 점유 속도가 폭주하여 브라우저 스레드가 일시 응답 지연을 보이는 등의 우선순위 병목 현상이 있었습니다.',
      investigation: '아무도 두지 않은 외곽 공백 영역까지 AI가 동일한 비중으로 가중 탐색을 행하며 불필요한 가치 연산을 수행하는 낭비 구간을 발견했습니다.',
      solution: '알이 실제로 놓인 주요 픽셀 좌표 주변 2칸 이내 구역만으로 수색 공간을 격리 전정(Pruning)하고, 삼목 상황 및 수비 가치점 배열 정렬 우선순위 스코어링 테이블을 구축해 적합점을 최단 시간에 특정하도록 우선순위를 개선했습니다.',
      takeaway: '휴리스틱 모델을 활용한 공간 분할 및 연산 차단 전정 기법은 최악 조건 연산 부하를 크게 낮추어, 싱글 스레드 클라이언트 렌더링 환경에서의 상호작용 속도를 매우 안전하게 지켜준다는 사실을 학습했습니다.'
    }
  ];

  const currentCase = cases.find(c => c.id === activeCaseId) || cases[0];

  return (
    <section id="problem-solving" className="py-20 px-4 max-w-5xl mx-auto scroll-mt-12 font-sans">
      
      {/* Title */}
      <div className="mb-10 text-center sm:text-left font-sans">
        <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">04 / DISCOVERY EXPERIENCE</span>
        <h2 className="text-3xl font-sans font-black tracking-tight text-white uppercase mt-1">
          문제 해결 경험
        </h2>
        <div className="h-1 w-12 bg-indigo-500 mt-2 rounded mx-auto sm:mx-0" />
        <p className="text-gray-400 text-xs mt-2.5 font-sans">개발 중 부닥친 기술적인 장애와 병목 요소를 차분하게 찾아내 깊숙이 극복해 낸 트러블슈팅 사례 연구입니다.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch font-sans">
        
        {/* Left selector menu */}
        <div className="md:col-span-4 flex flex-row md:flex-col gap-2.5 overflow-x-auto md:overflow-visible pb-3 md:pb-0 scrollbar-none font-sans">
          {cases.map((cs) => (
            <button
              key={cs.id}
              onClick={() => setActiveCaseId(cs.id)}
              className={`px-4 py-3 rounded-xl text-left font-sans font-medium text-xs border cursor-pointer select-none transition-all flex items-center gap-2.5 shrink-0 md:shrink-1
                ${activeCaseId === cs.id 
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg font-bold' 
                  : 'bg-slate-950/80 text-gray-400 border-indigo-500/10 hover:text-white'}`}
            >
              <Cpu className="w-4 h-4 shrink-0 text-indigo-400" />
              <span>{cs.title}</span>
            </button>
          ))}
        </div>

        {/* Right Details Card */}
        <div className="md:col-span-8 bg-slate-950 p-6 rounded-2xl border border-indigo-500/15 relative overflow-hidden font-sans">
          
          <div className="absolute right-4 top-4 opacity-[0.02]">
            <Terminal className="w-56 h-56 text-indigo-400" />
          </div>

          <h3 className="text-base sm:text-lg font-sans font-bold text-white mb-5 flex items-center gap-2 border-b border-indigo-500/10 pb-3">
            <span className="px-2.5 py-0.5 bg-indigo-500/10 text-indigo-300 font-sans text-[10px] uppercase rounded border border-indigo-500/15">
              사례 분석 (Case Analysis)
            </span>
            <span>{currentCase.title}</span>
          </h3>

          <div className="space-y-4 text-xs sm:text-sm font-sans">
            <div>
              <strong className="text-rose-400 uppercase font-sans tracking-wider text-[11px] block mb-1">
                [01] 병목 지점 및 도전 과제 (The Bottleneck Challenge)
              </strong>
              <p className="text-gray-300 leading-relaxed pl-1 font-sans">
                {currentCase.challenge}
              </p>
            </div>

            <div>
              <strong className="text-yellow-400 uppercase font-sans tracking-wider text-[11px] block mb-1">
                [02] 로그 추적 및 정밀 진단 (Log Investigation)
              </strong>
              <p className="text-gray-300 leading-relaxed pl-1 font-sans">
                {currentCase.investigation}
              </p>
            </div>

            <div>
              <strong className="text-emerald-400 uppercase font-sans tracking-wider text-[11px] block mb-1">
                [03] 아키텍처 개선 및 해결식 (Logic Fix Code / Formula)
              </strong>
              <p className="text-gray-300 leading-relaxed pl-1 font-sans">
                {currentCase.solution}
              </p>
            </div>

            <div className="bg-indigo-950/20 border border-indigo-500/10 p-3 rounded-lg flex items-start gap-2 mt-4">
              <CheckCircle2 className="w-4.5 h-4.5 text-indigo-300 shrink-0 mt-0.5" />
              <div>
                <strong className="text-indigo-200 font-bold font-sans text-xs">엔지니어링 교훈 (Architectural Lesson):</strong>
                <p className="text-[11px] text-gray-400 mt-1 font-sans">
                  {currentCase.takeaway}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
