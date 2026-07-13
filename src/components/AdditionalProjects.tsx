import { motion } from 'motion/react';
import { Layers, Users, User, Gamepad2, Code, Calendar, Github } from 'lucide-react';

interface ProjectItem {
  name: string;
  description: string;
  period: string;
  techStack: string[];
  team: string;
  type: 'Team Project' | 'Personal Project';
  githubUrl: string;
}

export default function AdditionalProjects() {
  const projects: ProjectItem[] = [
    {
      name: '호냥이 대전쟁',
      description: '귀여운 호냥이 유닛을 소환하여 적의 침략을 막아내는 웹 기반 라인 디펜스 게임입니다.',
      period: '2025.08.15 ~ 2025.11.02',
      techStack: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      team: '개인 프로젝트',
      type: 'Personal Project',
      githubUrl: 'https://github.com/mirim1306/honyai_great_war'
    },
    {
      name: '토깽이 디펜스',
      description: '타워를 설치하여 적을 막는 2D 전략 타워 디펜스 게임입니다.',
      period: '2025.09.25 ~ 2025.11.02',
      techStack: ['Python'],
      team: '개인 프로젝트',
      type: 'Personal Project',
      githubUrl: 'https://github.com/mirim1306/Tokkaengi_Defense'
    },
    {
      name: '슈퍼 알까기',
      description: '각기 다른 능력을 가진 알을 이용하여 상대를 경기장 밖으로 밀어내는 전략 게임입니다.',
      period: '2026.04.15 ~ 2026.05.12',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      team: '개인 프로젝트',
      type: 'Personal Project',
      githubUrl: 'https://github.com/mirim1306/Algaki'
    },
    {
      name: 'Artifact',
      description: '개발자와 디자이너가 자신의 작품을 공유하고 관리할 수 있는 포트폴리오 플랫폼입니다.',
      period: '2026.04.14 ~ 2026.06.18',
      techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'styled-components', 'Vite'],
      team: '디자이너 1명 · 프론트엔드 1명 · 풀스택 1명',
      type: 'Team Project',
      githubUrl: 'https://github.com/mirim1306/Artifact'
    },
    {
      name: 'Match Mood',
      description: '감정을 분석하여 비슷한 취미와 관심사를 가진 사람을 연결하는 감정 기반 매칭 플랫폼입니다.',
      period: '2025.10.24 ~ 2025.10.25',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
      team: '디자이너 1명 · 백엔드 2명 · 프론트엔드 1명',
      type: 'Team Project',
      githubUrl: 'https://github.com/mirim1306/match-mood'
    }
  ];

  return (
    <section id="additional-projects" className="py-20 px-4 max-w-5xl mx-auto scroll-mt-12 font-sans">
      
      {/* Header */}
      <div className="mb-12 border-b border-indigo-500/10 pb-6 font-sans">
        <div>
          <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest block">03-1 / ARCHIVE</span>
          <h2 className="text-3xl font-sans font-black tracking-tight text-white uppercase mt-1">
            프로젝트
          </h2>
          <div className="h-1 w-12 bg-indigo-500 mt-2 rounded" />
          <p className="text-gray-400 text-xs mt-2.5 font-sans">
            그동안 진행했던 다양한 프로젝트입니다.
          </p>
        </div>
      </div>

      {/* Grid of Compact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 font-sans">
        {projects.map((proj, idx) => {
          const isTeam = proj.type === 'Team Project';
          const isGame = proj.name.includes('디펜스') || proj.name.includes('대전쟁') || proj.name.includes('알까기');

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-slate-950/60 p-5 rounded-2xl border border-indigo-500/10 shadow hover:border-indigo-400/20 hover:scale-[1.01] hover:shadow-indigo-500/5 flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Badge Type */}
                <div className="flex items-center justify-between mb-3.5">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase font-mono tracking-wider ${
                    isTeam 
                      ? 'bg-blue-500/15 border border-blue-500/25 text-blue-400' 
                      : 'bg-purple-500/15 border border-purple-500/25 text-purple-400'
                  }`}>
                    {isTeam ? <Users className="w-3 h-3" /> : <User className="w-3 h-3" />}
                    <span>{proj.type}</span>
                  </span>

                  <span className="text-slate-700 group-hover:text-indigo-400/50 transition-colors">
                    {isGame ? <Gamepad2 className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-base sm:text-lg font-bold text-white font-sans tracking-tight mb-2 group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                  {proj.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-400 leading-relaxed font-sans mb-3.5">
                  {proj.description}
                </p>

                {/* Period */}
                <div className="flex items-center gap-1.5 mb-1 text-[10px] font-mono text-gray-500">
                  <Calendar className="w-3 h-3 text-indigo-400/70" />
                  <span>{proj.period}</span>
                </div>

                {/* Team Composition */}
                <div className="flex items-center gap-1.5 mb-4 text-[10px] font-mono text-gray-500">
                  <Users className="w-3 h-3 text-indigo-400/70" />
                  <span>{proj.team}</span>
                </div>
              </div>

              {/* Tech Stack + GitHub */}
              <div>
                <div className="flex items-center gap-1 mb-2">
                  <Code className="w-3 h-3 text-indigo-400" />
                  <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-widest">Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.techStack.map((tech, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2 py-0.5 bg-slate-900 border border-indigo-500/5 rounded text-[9px] font-mono font-semibold text-slate-300 group-hover:border-indigo-500/15 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-lg bg-slate-900 border border-indigo-500/10 text-[10px] font-mono font-bold uppercase tracking-widest text-gray-300 hover:text-white hover:border-indigo-400/30 hover:bg-slate-900/80 transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
