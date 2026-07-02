import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ImageIcon, Code, Terminal, CheckCircle2, 
  AlertCircle, Github, ArrowDown, Play, Download, Laptop, Layers
} from 'lucide-react';

interface TimelineScreenshot {
  url: string;
  title: string;
  caption: string;
}

interface ProjectData {
  id: string;
  number: string;
  title: string;
  description: string;
  period: string;
  teamSize: string;
  role: string;
  language: string;
  platform: string;
  techStack: string[];
  heroImage: string;
  videoUrl: string;
  videoAspect: string; // 'portrait' or 'landscape'
  githubUrl: string;
  downloadUrl?: string;
  timelineScreenshots: TimelineScreenshot[];
  features: string[];
  challenges: {
    title: string;
    description: string;
  }[];
}

export default function FeaturedProjects() {
  const [activeVideos, setActiveVideos] = useState<Record<string, boolean>>({
    'chess-card': false,
    'rainbow-holdem': false,
    'omok-battle': false
  });

  const projects: ProjectData[] = [
    {
      id: 'chess-card',
      number: '01',
      title: '체스 카드',
      description: '체스와 카드 배틀을 결합한 전략 게임',
      period: '2025.04 ~ 2025.06',
      teamSize: '1명',
      role: '기획, 개발, UI 설계, 테스트',
      language: 'Python',
      platform: 'Desktop',
      techStack: ['Python', 'Pygame'],
      heroImage: 'https://raw.githubusercontent.com/mirim1306/ChessCard-Image/4fc534383d0798b66ba1568b9da89d0838318253/ChessCard_Main.png',
      videoUrl: 'https://www.youtube.com/embed/eAJxudHXPZs',
      videoAspect: 'portrait',
      githubUrl: 'https://github.com/mirim1306/ChessCard',
      downloadUrl: 'https://github.com/mirim1306/ChessCard/releases/download/v1.0.0/chesscardgame_installer.exe',
      timelineScreenshots: [
        {
          url: 'https://raw.githubusercontent.com/mirim1306/ChessCard-Image/4fc534383d0798b66ba1568b9da89d0838318253/ChessCard_Main.png',
          title: '01 / 메인 화면 덱 부팅 제어',
          caption: '스타트업 타이틀 로드: 시스템 상태 기법의 보드 좌표 벡터 행렬 정보를 할당하고, 카드 데이터 덱 구조 배열 및 더미 메모리를 초기 선언합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/ChessCard-Image/4fc534383d0798b66ba1568b9da89d0838318253/ChessCard_Chess.png',
          title: '02 / 체스판 좌표계 감지',
          caption: '체스판 내부의 실시간 유효 셀 범위 검증: 나이트 점프, 룩 라인 검열 등 이동 제약을 사전에 가중치 계산으로 계산하고 충돌 필터를 실행합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/ChessCard-Image/4fc534383d0798b66ba1568b9da89d0838318253/ChessCard_Card.png',
          title: '03 / 카드 전투 듀얼 상태',
          caption: '활성 대결 씬: 보드에서의 전투 발발 시 카드 매니저가 기물 고유 버프 및 데미지 공식, 턴 인덱스 동기화 계산 처리를 차례로 이행합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/ChessCard-Image/4fc534383d0798b66ba1568b9da89d0838318253/ChessCard_Win.png',
          title: '04 / 전투 승리 및 정합성 인계',
          caption: '트랜잭션 세션 백엔드 기록 처리: 배틀 완승 시 피해량 및 생명력 잔여 오프셋을 오염 없이 체스판 데이터 객체로 정합 전달하고 배틀 캐시를 릴리즈합니다.'
        }
      ],
      features: [
        '체스 기물 이동 규칙 구현',
        '기물 포획 판정 구현',
        '체스 → 카드 배틀 전환 시스템 구현',
        '턴 기반 카드 전투 구현',
        '기물별 특수 카드 구현',
        '카드 전투 결과를 체스판에 반영하는 로직 구현',
        'AI 상대 플레이 구현'
      ],
      challenges: [
        {
          title: '체스와 카드 게임이라는 두 가지 게임 상태를 동시에 관리',
          description: '체스 보드 좌표 관리 상태와 카드 전투 모드가 분할 실행 주기에 따라 유기적으로 제어하도록 신뢰성 있는 유한 상태 구조(FSM) 아키텍처를 도입하여 상태 충돌을 전적으로 방지했습니다.'
        },
        {
          title: '기물별 서로 다른 특수 능력 구현',
          description: '체스 기물마다 부여되는 고유 다형성 상속 바인딩 패턴을 수립하여 복잡한 다단계 조건 확인 분기 없이 특수 연산을 직관적이고 규칙적으로 관리하도록 통제화했습니다.'
        },
        {
          title: '카드 배틀 결과와 체스판 상태 동기화',
          description: '전투 중 입은 피해치와 소멸 플래그를 정합 스냅샷 메모리(State Snapshot Cache)에 완벽 회수하여, 실시간으로 보드 위 실제 기물 객체 정보와 상태 동기화를 완성했습니다.'
        }
      ]
    },
    {
      id: 'rainbow-holdem',
      number: '02',
      title: '레인보우 홀덤',
      description: '대탈출의 레인보우 홀덤을 기반으로 개발한 카드 전략 게임',
      period: '2025.08 ~ 2025.11',
      teamSize: '1명',
      role: '기획, 개발, UI 설계, 테스트',
      language: 'Java',
      platform: 'Desktop',
      techStack: ['Java', 'Swing'],
      heroImage: 'https://raw.githubusercontent.com/mirim1306/RainbowHoldem-Image/82deedb4f6ef54e5dfac5d9b482a31facbfb70fc/RainbowHoldem_Main.png',
      videoUrl: 'https://www.youtube.com/embed/qYanDgKyvT0',
      videoAspect: 'landscape',
      githubUrl: 'https://github.com/mirim1306/RainbowHoldem',
      downloadUrl: 'https://github.com/mirim1306/RainbowHoldem/releases/download/v1.0.0/rainbow_holdem_installer.exe',
      timelineScreenshots: [
        {
          url: 'https://raw.githubusercontent.com/mirim1306/RainbowHoldem-Image/82deedb4f6ef54e5dfac5d9b482a31facbfb70fc/RainbowHoldem_Main.png',
          title: '01 / 메인 로비 시스템 콘솔',
          caption: '네트워크 호스트 설정 선언: TCP 포트 연결 채널 및 플레이어 핸들러의 소켓 수신 대기 상태를 검토 및 대기합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/RainbowHoldem-Image/82deedb4f6ef54e5dfac5d9b482a31facbfb70fc/RainbowHoldem_Home.png',
          title: '02 / 접속자 매칭 대기 세션',
          caption: '비동기 연결 수신 모뎀: 독립 유저 가입 시 생성된 가상 소켓 핸들러를 순서대로 병렬 통신 포트 스레드 큐로 관리 배정합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/RainbowHoldem-Image/82deedb4f6ef54e5dfac5d9b482a31facbfb70fc/RainbowHoldem_Battle.png',
          title: '03 / 게임 진행 및 칩 베팅 레이아웃',
          caption: '공유 액티브 상태 제어: 커뮤니티 카드가 순서대로 노출되고 사용자의 동시 다발 베팅 처리를 소켓 패킷으로 중단 없이 일관되게 전송합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/RainbowHoldem-Image/82deedb4f6ef54e5dfac5d9b482a31facbfb70fc/RainbowHoldem_Win.png',
          title: '04 / 대조 공개 및 승패 조합 판독',
          caption: '핵심 족보 인스펙션 구동: 소유 기물과 오픈 카드의 숫자 및 7색 무지개 배열 정립 규칙 일치율을 비트 매칭 기법 등으로 판명 산출합니다.'
        }
      ],
      features: [
        '카드 덱 관리 시스템 구현',
        '공유 카드 및 개인 카드 시스템 구현',
        '턴 진행 시스템 구현',
        '베팅 시스템 구현',
        '레인보우 조건 판정 구현',
        '승패 계산 로직 구현',
        'AI 플레이어 구현'
      ],
      challenges: [
        {
          title: '커스텀 카드 규칙 구현',
          description: '7색 컬러 색상 및 숫자 배율을 동시 비교하는 복합 컬러 족보 규칙을 연산하기 위해, 단일 경로 검증용 비트 마스킹 배열 수식을 적용하여 판정 성능을 대폭 개선시켰습니다.'
        },
        {
          title: '게임 상태 관리',
          description: '베팅 지연, 중도 퇴장 등의 다각적 인터럽트 상태에서 실시간 비즈니스 로직과 소켓 스레드 턴 교착을 격리하기 위해 중앙 동기화 매니저 구조를 구축했습니다.'
        },
        {
          title: '승패 계산 로직 설계',
          description: '두 명 이상 우승자 생성에 대비해 사이드 팟 및 칩 분할 백분율 지분을 동적으로 배분 처리하는 정밀 계산기 객체를 탑재하여 배당 오버플로우 결함을 완전 정복했습니다.'
        }
      ]
    },
    {
      id: 'omok-battle',
      number: '03',
      title: '오목까기',
      description: '오목과 알까기를 결합한 웹 게임',
      period: '2026.04.15 ~ 2026.05.12',
      teamSize: '1명',
      role: '기획, 개발, UI 설계, 테스트',
      language: 'JavaScript',
      platform: 'Web',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      heroImage: 'https://raw.githubusercontent.com/mirim1306/Omokkkagi-Image/376535758cad7eba454b7fea9afc3a47d3506c60/OmokBattle_Main.png',
      videoUrl: 'https://www.youtube.com/embed/zr3pc9pZ5QA',
      videoAspect: 'landscape',
      githubUrl: 'https://github.com/mirim1306/Omokkkagi',
      timelineScreenshots: [
        {
          url: 'https://raw.githubusercontent.com/mirim1306/Omokkkagi-Image/376535758cad7eba454b7fea9afc3a47d3506c60/OmokBattle_Main.png',
          title: '01 / 메인 캔버스 렌더러 설정',
          caption: '2D 리프레시 엔진 설정: 게임 루프 틱 비율, 마찰 감쇠 지수 설정 등 완전 탄성 충격 제동 연산 인자를 제어 초기화합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/Omokkkagi-Image/376535758cad7eba454b7fea9afc3a47d3506c60/OmokBattle_Omok.png',
          title: '02 / 바둑판 영역 마우스 스냅 스캔',
          caption: '오목 그리드 자성 교정: 마우스 마이크로 커서와의 픽셀 여백 거리를 실시간으로 탐색하여 근접 격자점에 밀착 안착시킵니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/Omokkkagi-Image/376535758cad7eba454b7fea9afc3a47d3506c60/OmokBattle_Algaki.png',
          title: '03 / 알까기 완전 탄성 충돌 난투',
          caption: '2차원 충격 전파 공식 수식 적용: 커서 드래그 장력 벡터를 바탕으로 가속 비행을 개시하고 바운스 충돌 각도 마찰 저항을 초당 60회 갱신합니다.'
        },
        {
          url: 'https://raw.githubusercontent.com/mirim1306/Omokkkagi-Image/376535758cad7eba454b7fea9afc3a47d3506c60/OmokBattle_Win.png',
          title: '04 / 5목 수직 대조 판별 완료',
          caption: '바둑알 배치 좌표 수식 제어: 흑백 기물의 착수 인덱스로부터 가로세로 대각선 4축 평행 탐색 노드가 연속 5목 성립을 감지하면 판독 연산을 완성합니다.'
        }
      ],
      features: [
        '오목 승리 판정 구현',
        '휴리스틱 기반 AI 구현',
        '오목 단계 → 알까기 단계 전환 구현',
        '충돌 처리 구현',
        '게임 상태 관리 구현',
        '턴 관리 구현'
      ],
      challenges: [
        {
          title: '오목과 알까기 규칙 통합',
          description: '선 형태로 구성되는 오목 그리드 정체 정보와 운동 마찰을 받는 2D 자유체 물리 좌표 간의 이격을 방지하고자 그리드 경계 스냅 복원 동화 수식을 직접 연구하여 완성 처리했습니다.'
        },
        {
          title: 'AI 의사결정 구현',
          description: '무한 루프성 전체 정밀 탐색을 최적화하기 위해 바둑알이 실제 안착된 좌표 주변 2칸 범위로 탐색 노드를 격리하는 가지치기법(Pruning) 기법을 반영하여 AI 연산 반응 속도를 1ms 언더로 대폭 가속했습니다.'
        },
        {
          title: '게임 단계 전환 처리',
          description: '착수 상태에 따른 오목 5목 완결 판독 감지 즉시 렌더링 프레임 틱 제어를 자연스럽게 비동기 회수하고, 탄성 타격 물리 모듈 단계로 수명 주기를 제어했습니다.'
        }
      ]
    }
  ];

  return (
    <section id="labs-hub" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-12 space-y-24">
      
      {/* SECTION HEADER */}
      <div className="border-b border-indigo-500/10 pb-8 text-center md:text-left font-sans">
        <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">02 / CORE PROJECTS</span>
        <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white uppercase mt-1">
          주요 프로젝트
        </h2>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-indigo-500 mt-3 rounded-full mx-auto md:mx-0" />
        <p className="text-gray-400 text-sm mt-3 max-w-2xl leading-relaxed">
          백엔드 게임 설계 구조, 실시간 프론트엔드 레이아웃 캡처, 실제 동작 화면 흐름 및 기술적 도전 극복 과정을 투명하게 정리한 포괄적 개발 상세 기록입니다.
        </p>
      </div>

      {/* TECHNICAL FOCUS SECTION: "SUMMARY SUMMARY" */}
      <div className="bg-slate-900/40 border border-indigo-500/15 p-6 md:p-8 rounded-2xl relative overflow-hidden space-y-6 font-sans">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Terminal className="w-24 h-24 text-indigo-400" />
        </div>
        
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <h3 className="font-sans font-black text-white text-md uppercase tracking-wide">
            시스템 구현 핵심 요약
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          {/* Chess Card */}
          <div className="bg-slate-950 p-5 rounded-xl border border-indigo-500/10 space-y-3.5">
            <div className="flex items-center gap-2 border-b border-indigo-500/10 pb-2">
              <span className="font-mono text-[10px] bg-blue-500/10 text-blue-300 font-bold px-1.5 py-0.5 rounded">01</span>
              <h4 className="font-sans font-extrabold text-xs text-indigo-200 uppercase tracking-wider">체스 카드 배틀</h4>
            </div>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">✓</span>
                <span>체스 기물 이동 규칙 및 경로 검증 구현</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">✓</span>
                <span>체스-카드 배틀 상태 전환 시스템 구현</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">✓</span>
                <span>기물별 고유 기술 및 효과 기능 구현</span>
              </li>
            </ul>
          </div>

          {/* Rainbow Holdem */}
          <div className="bg-slate-950 p-5 rounded-xl border border-indigo-500/10 space-y-3.5">
            <div className="flex items-center gap-2 border-b border-indigo-500/10 pb-2">
              <span className="font-mono text-[10px] bg-indigo-500/10 text-indigo-300 font-bold px-1.5 py-0.5 rounded">02</span>
              <h4 className="font-sans font-extrabold text-xs text-indigo-200 uppercase tracking-wider">레인보우 홀덤</h4>
            </div>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 font-bold">✓</span>
                <span>스레드 세이프 소켓 턴 매니저 구현</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 font-bold">✓</span>
                <span>다채로운 멀티 컬러 족보 판정 규칙 구현</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 font-bold">✓</span>
                <span>쇼다운 최종 우승 조합 계산 최적화</span>
              </li>
            </ul>
          </div>

          {/* Omok Battle */}
          <div className="bg-slate-950 p-5 rounded-xl border border-indigo-500/10 space-y-3.5">
            <div className="flex items-center gap-2 border-b border-indigo-500/10 pb-2">
              <span className="font-mono text-[10px] bg-purple-500/10 text-purple-300 font-bold px-1.5 py-0.5 rounded">03</span>
              <h4 className="font-sans font-extrabold text-xs text-indigo-200 uppercase tracking-wider">오목까기 배틀</h4>
            </div>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">✓</span>
                <span>오목 격자 감지 및 5목 완성 판정 구현</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">✓</span>
                <span>인접 탐색 영역 기반 미니맥스 알고리즘</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 font-bold">✓</span>
                <span>실제 물리 법칙 기반 구체 탄성이동 구현</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* CORE SEQUENTIAL PROJECTS LOOP */}
      <div className="space-y-28 font-sans">
        {projects.map((project) => {
          const isVideoOpen = activeVideos[project.id] ?? false;

          return (
            <div 
              key={project.id} 
              id={`project-${project.id}`} 
              className="bg-slate-950 rounded-2xl border border-indigo-500/10 p-6 md:p-8 space-y-10 scroll-mt-20 relative font-sans"
            >
              <div className="absolute top-4 right-4 font-mono text-[10px] text-indigo-500 font-bold">
                CORE SYSTEM PROJECT {project.number}
              </div>

              {/* REQUIREMENT 1: HERO SCREENSHOT (LARGE SIZE) */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-indigo-400" />
                  <span className="font-sans text-[11px] text-indigo-300 font-black uppercase tracking-wider">
                    시스템 실행 연산 실화면
                  </span>
                </div>
                <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-indigo-500/20 relative group bg-indigo-950/20 shadow-lg shadow-indigo-950/40">
                  <img
                    src={project.heroImage}
                    alt={`${project.title} Lead Capture`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-indigo-500/20 px-3 py-1.5 rounded font-sans text-[10px] text-gray-300 flex items-center gap-1.5">
                    <Laptop className="w-3.5 h-3.5 text-indigo-400" />
                    <span>시스템 식별 환경 실제 구동 스크린샷</span>
                  </div>
                </div>
              </div>

              {/* REQUIREMENT 2: PROJECT SUMMARY & EXPLICIT RECRUITER STATS KEY-VALUES */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 border-t border-indigo-500/10 font-sans">
                <div className="md:col-span-8 space-y-3">
                  <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">Project Summary</span>
                  <h3 className="text-xl md:text-2xl font-sans font-black tracking-tight text-white uppercase">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>
                
                {/* Visual recruiter metrics box */}
                <div className="md:col-span-4 bg-slate-900/50 p-5 rounded-xl border border-indigo-500/10 space-y-3 text-xs font-sans">
                  <div>
                    <span className="text-[11px] text-indigo-400 font-sans font-bold uppercase tracking-wider block mb-0.5">개발 기간 (Development Period):</span>
                    <span className="text-white font-medium">{project.period}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-indigo-400 font-sans font-bold uppercase tracking-wider block mb-0.5">개발 인원 (Team Size):</span>
                    <span className="text-white font-medium">{project.teamSize}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-indigo-400 font-sans font-bold uppercase tracking-wider block mb-0.5">담당 역할 (Role):</span>
                    <span className="text-white font-medium">{project.role}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-indigo-400 font-sans font-bold uppercase tracking-wider block mb-0.5">사용 언어 (Language):</span>
                    <span className="text-white font-mono font-medium">{project.language}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-indigo-400 font-sans font-bold uppercase tracking-wider block mb-0.5">플랫폼 (Platform):</span>
                    <span className="text-white font-medium">{project.platform}</span>
                  </div>
                </div>
              </div>

              {/* REQUIREMENT 3: ACTION BUTTONS LAYOUT */}
              <div className="flex flex-wrap gap-3 items-center pt-2 font-mono">
                {/* GAMEPLAY VIDEO BUTTON */}
                <button
                  onClick={() => setActiveVideos(prev => ({ ...prev, [project.id]: !isVideoOpen }))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-indigo-500/20 text-xs font-mono font-bold uppercase rounded-lg transition-all cursor-pointer shadow hover:-translate-y-0.5"
                >
                  <Play className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Gameplay Video</span>
                </button>

                {/* GITHUB REPO BUTTON */}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-gray-300 border border-indigo-500/10 text-xs font-mono font-bold uppercase rounded-lg transition-all shadow hover:-translate-y-0.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                {/* UNIQUE ACCENTS ACCORDING TO PROJECT ACTION PLANS */}
                {project.id === 'omok-battle' ? (
                  <a
                    href="https://mirim1306.github.io/omokkkagi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold uppercase rounded-lg transition-all shadow-indigo-600/10 shadow hover:-translate-y-0.5"
                  >
                    <Code className="w-3.5 h-3.5" />
                    <span>Play Demo</span>
                  </a>
                ) : (
                  project.downloadUrl && (
                    <a
                      href={project.downloadUrl}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold uppercase rounded-lg transition-all shadow-indigo-600/10 shadow hover:-translate-y-0.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Build</span>
                    </a>
                  )
                )}
              </div>

              {/* CONDITIONAL VIDEO PLAYER INLINE PANEL */}
              <AnimatePresence>
                {isVideoOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-slate-950 p-4 rounded-xl border border-indigo-500/15 max-w-2xl mx-auto space-y-2">
                      {project.videoAspect === 'portrait' ? (
                        <div className="max-w-[280px] mx-auto aspect-[9/16] rounded-lg overflow-hidden border border-indigo-500/20 bg-slate-900 shadow-inner">
                          <iframe
                            src={project.videoUrl}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title={`${project.title} Recorded Gameplay`}
                          />
                        </div>
                      ) : (
                        <div className="w-full aspect-[16/9] rounded-lg overflow-hidden border border-indigo-500/20 bg-slate-900 shadow-inner">
                          <iframe
                            src={project.videoUrl}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title={`${project.title} Recorded Gameplay`}
                          />
                        </div>
                      )}
                      <p className="text-center text-[10px] font-mono text-gray-500 pt-1 leading-relaxed uppercase">
                        Recorded Session Client-Side Intercept. Real Actions Streamed.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* REQUIREMENT 4: SCREENSHOT TIMELINE LAYOUT (LARGE CONSTRAINTS) */}
              <div className="space-y-6 pt-2 font-sans">
                <div className="flex items-center gap-2 pb-1 border-b border-indigo-500/10 font-sans">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <h4 className="font-sans text-xs uppercase tracking-wider text-indigo-200 font-extrabold font-sans">
                    개발 화면 흐름 (Screenshot Timeline)
                  </h4>
                </div>

                <div className="flex flex-col items-center space-y-12 relative font-sans">
                  {/* Decorative timeline connecting center trace line */}
                  <div className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-indigo-500/5 via-indigo-500/20 to-indigo-500/5 pointer-events-none" />

                  {project.timelineScreenshots.map((shot, sIdx) => (
                    <div 
                      key={sIdx} 
                      className="w-full space-y-4 relative z-10 bg-slate-950/80 p-4 border border-indigo-500/10 rounded-xl font-sans"
                    >
                      {/* Section Title Header Block */}
                      <div className="flex items-center justify-between border-b border-indigo-500/5 pb-2">
                        <span className="font-sans text-xs font-black text-indigo-300">
                          {shot.title}
                        </span>
                        <span className="text-[10px] bg-indigo-500/10 px-2 py-0.5 rounded font-mono text-gray-500">
                          LOG_STATE_INDEX_0{sIdx + 1}
                        </span>
                      </div>

                      {/* Explicit Large size Image Frame */}
                      <div className="w-full aspect-[16/10] bg-slate-900 border border-indigo-500/15 rounded-lg overflow-hidden relative shadow-inner">
                        <img 
                          src={shot.url} 
                          alt={shot.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      {/* Captions Frame below */}
                      <p className="text-xs text-gray-300 leading-relaxed font-sans bg-slate-900/50 p-3 rounded border border-indigo-500/5">
                        <span className="font-sans text-[10px] uppercase font-bold text-indigo-400 block mb-0.5">
                          라이브러리 및 세션 상태 분석 설명:
                        </span>
                        {shot.caption}
                      </p>

                      {/* Arrow connecting indicator except for final screen */}
                      {sIdx < project.timelineScreenshots.length - 1 && (
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center font-sans">
                          <div className="w-6 h-6 rounded-full bg-slate-950 border border-indigo-500/25 flex items-center justify-center text-indigo-400 shadow-md">
                            <ArrowDown className="w-3.5 h-3.5 animate-pulse" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* NEW REQUIREMENT: "WHAT I IMPLEMENTED" SECTION — DIRECTLY BELOW SCREENSHOTS GALLERY */}
              <div className="space-y-4 pt-4 border-t border-indigo-500/10 font-sans">
                <div className="flex items-center gap-2 pb-1 border-b border-indigo-500/10">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <h4 className="font-sans text-xs uppercase tracking-wider text-emerald-300 font-extrabold">
                    직접 구현한 기능 (What I Implemented)
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 font-sans">
                  {project.features.map((featureText, fIdx) => (
                    <div key={fIdx} className="bg-slate-900/30 p-3.5 rounded-xl border border-indigo-500/5 flex items-start gap-3 hover:border-indigo-500/15 transition-colors">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-black">✓</span>
                      </div>
                      <span className="text-xs leading-relaxed text-gray-200">
                        {featureText}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TECHNICAL CHALLENGES SECTION */}
              <div className="space-y-4 pt-2 font-sans">
                <div className="flex items-center gap-2 pb-1 border-b border-indigo-500/10">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  <h4 className="font-sans text-xs uppercase tracking-wider text-amber-300 font-extrabold font-sans">
                    기술적 도전 (Technical Challenges)
                  </h4>
                </div>

                <div className="space-y-4 font-sans">
                  {project.challenges.map((challenge, cIdx) => (
                    <div 
                      key={cIdx} 
                      className="bg-slate-950 border border-indigo-500/10 p-5 rounded-xl space-y-2 relative overflow-hidden"
                    >
                      <div className="font-sans text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">
                        문제 해결 분석 케이스 0{cIdx + 1}
                      </div>
                      <h5 className="font-sans font-bold text-sm text-white">
                        {challenge.title}
                      </h5>
                      <p className="text-xs text-gray-400 leading-relaxed pl-3 border-l-2 border-indigo-500/30">
                        {challenge.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
