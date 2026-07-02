import { Terminal, Layout, Database, BookOpen, Target, Gamepad2 } from 'lucide-react';

export default function Skills() {
  const primaryCategories = [
    {
      title: 'Programming',
      skills: [
        { name: 'Python', level: 90, desc: '체스 카드 프로젝트 등에 메인으로 활용. 시스템 전체 상태 관리 흐름 통제, Pygame 모듈 기반 2D 그래픽 렌더링 구현 및 최적화.' },
        { name: 'Java', level: 85, desc: '객체지향 설계 이론 입각, 레인보우 홀덤 개발 등 다중 멀티스레드 동시성 흐름 제어 및 Socket 분기 매핑.' },
        { name: 'JavaScript', level: 80, desc: '오목까기 등 웹 기반 물리 충돌 처리 및 HTML5 Canvas 네이티브 브라우저 그래픽 시뮬레이션 알고리즘 구현.' }
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML', level: 85, desc: '정적 마크업 웹 표준 설계 및 시맨틱 태그를 활용한 UI 구조 설계.' },
        { name: 'CSS', level: 85, desc: '반응형 미디어 쿼리 레이아웃 및 Tailwind CSS 활용 모던 퍼포먼스 그래픽 어우러짐 및 정렬 스타일 스타일링.' }
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'MySQL', level: 80, desc: 'RDBMS 스키마 설계 및 테이블 정규화, 신속한 JOIN 연산 및 관계 매핑.' }
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'VS Code / PyCharm', level: 85, desc: '주력 에디터 및 IDE를 활용한 멀티 플랫폼 소프트웨어 코딩 환경 설정 및 디버깅 제어.' },
        { name: 'IntelliJ / Eclipse', level: 85, desc: 'Java 애플리케이션 및 Swing GUI 개발을 위한 빌드 도구 체인 및 통합 환경 운용.' },
        { name: 'Git / GitHub', level: 80, desc: '버전 관리 및 코드 형상 관리를 통한 프로젝트 관리 및 협업 워크플로우 구성.' }
      ]
    }
  ];

  const learningSkills = [
    { name: 'React', level: 75, desc: '컴포넌트 단위 선언적 뷰 개발, 가상 DOM 효율성 및 Hook을 이용한 상태 제어 및 웹 프론트엔드 연동.' },
    { name: 'Spring Framework', level: 70, desc: '의존성 주입(DI) 제어 흐름 활용, 프레임워크 환경의 견고한 비즈니스 엔티티 트랜잭션 및 REST API 통신 학습.' },
    { name: 'Oracle', level: 75, desc: '대용량 관계형 데이터베이스 및 PL/SQL 연산 분기, 트랜잭션 매커니즘 학습.' },
    { name: 'Linux', level: 70, desc: '기본 Bash 터미널 커맨드 제어, 파일 접근 권한 및 백그라운드 프로세스 데몬 운영 수집.' },
    { name: 'C', level: 75, desc: '기초 자료구조 및 포인터 메모리 직접 간섭의 아키텍처 학습, 절차지향 코드 분석 능력 배양.' }
  ];

  return (
    <section id="skills" className="py-20 px-4 max-w-5xl mx-auto scroll-mt-12 font-sans">
      
      {/* Header */}
      <div className="mb-12 border-b border-indigo-500/10 pb-6 font-sans">
        <div>
          <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">04 / CORE ARSENAL</span>
          <h2 className="text-3xl font-sans font-black tracking-tight text-white uppercase mt-1">
            기술 스택
          </h2>
          <div className="h-1 w-12 bg-indigo-500 mt-2 rounded" />
          <p className="text-gray-400 text-xs mt-2.5 font-sans">
            안정적인 시스템 설계와 문제를 해결하기 위해 익히고 확장하고 있는 기술 스택입니다.
          </p>
        </div>
      </div>

      {/* Main / Primary Skills */}
      <div className="mb-16 font-sans">
        <div className="flex items-center gap-2 mb-6 border-b border-indigo-500/10 pb-2">
          <Target className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-bold text-white font-sans">주력 기술</h3>
        </div>

        <div className="space-y-10">
          {primaryCategories.map((category, catIdx) => (
            <div key={catIdx} className="space-y-4">
              <h4 className="text-sm font-semibold tracking-wider text-indigo-300 font-mono uppercase bg-indigo-500/5 px-3 py-1 rounded inline-block">
                // {category.title}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {category.skills.map((skill, idx) => (
                  <div 
                    key={idx}
                    className="bg-slate-950/60 p-5 rounded-2xl border border-indigo-500/10 shadow hover:border-indigo-400/20 hover:scale-[1.01] hover:shadow-indigo-500/5 transition-all"
                  >
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-bold text-white tracking-tight text-sm sm:text-base font-sans">{skill.name}</span>
                      <span className="font-sans text-xs text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded-md font-bold">
                        숙련도 {skill.level}%
                      </span>
                    </div>

                    {/* Styled indicator meter */}
                    <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden mb-3 border border-indigo-950/40">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    {/* Description note */}
                    <p className="text-xs text-gray-400 leading-relaxed pl-1 font-sans">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Skills */}
      <div className="mb-12 font-sans">
        <div className="flex items-center gap-2 mb-6 border-b border-indigo-500/10 pb-2">
          <BookOpen className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-bold text-white font-sans">학습 중 기술</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {learningSkills.map((skill, idx) => (
            <div 
              key={idx}
              className="bg-slate-950/60 p-5 rounded-2xl border border-indigo-500/10 shadow hover:border-indigo-400/20 hover:scale-[1.01] hover:shadow-indigo-500/5 transition-all"
            >
              <div className="flex justify-between items-center mb-2.5">
                <span className="font-bold text-white tracking-tight text-sm sm:text-base font-sans">{skill.name}</span>
                <span className="font-sans text-xs text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-md font-bold">
                  학습 {skill.level}%
                </span>
              </div>

              {/* Styled indicator meter */}
              <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden mb-3 border border-indigo-950/40">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-500"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Description note */}
              <p className="text-xs text-gray-400 leading-relaxed pl-1 font-sans">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Summary statement banners */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5 border border-indigo-500/20 rounded-2xl text-center flex items-center justify-center">
          <p className="text-gray-200 text-xs sm:text-sm md:text-base font-medium leading-relaxed font-sans">
            현재 <span className="text-blue-400 font-bold">React</span>와 <span className="text-indigo-400 font-bold">Spring Framework</span>를 학습하며<br /> 웹 서비스 개발 역량을 확장하고 있습니다.
          </p>
        </div>
        <div className="p-6 bg-gradient-to-r from-purple-500/5 via-indigo-500/5 to-blue-500/5 border border-indigo-500/20 rounded-2xl text-center flex items-center justify-center">
          <p className="text-gray-200 text-xs sm:text-sm md:text-base font-medium leading-relaxed font-sans">
            현재 <span className="text-purple-400 font-bold">Oracle</span> DB와 <span className="text-indigo-400 font-bold">Linux</span> 환경을 학습하며<br /> 백엔드 및 서버 환경에 대한 이해를 넓히고 있습니다.
          </p>
        </div>
      </div>

    </section>
  );
}
