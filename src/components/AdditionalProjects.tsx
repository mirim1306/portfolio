import { motion } from 'motion/react';
import { Layers, Users, User, Gamepad2, Code } from 'lucide-react';

interface ProjectItem {
  name: string;
  description: string;
  techStack: string[];
  type: 'Team Project' | 'Personal Project';
}

export default function AdditionalProjects() {
  const projects: ProjectItem[] = [
    {
      name: 'Artifact',
      description: '개발자와 디자이너가 자신의 작품을 전시하고 공유하는 포트폴리오 플랫폼입니다.',
      techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
      type: 'Team Project'
    },
    {
      name: 'Match Mood',
      description: '감정을 기반으로 비슷한 취미와 관심사를 가진 사람을 연결하는 웹 서비스입니다.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
      type: 'Team Project'
    },
    {
      name: '호냥이 대전쟁',
      description: '웹 브라우저에서 가볍게 즐길 수 있는 재미있고 타격감 있는 2D 라인 디펜스 게임입니다.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      type: 'Personal Project'
    },
    {
      name: '토깽이 디펜스',
      description: 'Python 환경에서 Pygame 라이브러리를 활용해 구현한 2D 타워 디펜스 게임입니다.',
      techStack: ['Python', 'PyCharm'],
      type: 'Personal Project'
    },
    {
      name: '슈퍼 알까기',
      description: '정교한 물리 연산과 충돌 반사 공식을 바탕으로 제작한 브라우저 구동 2D 전략 알까기 게임입니다.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      type: 'Personal Project'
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
                <p className="text-xs text-gray-400 leading-relaxed font-sans mb-5">
                  {proj.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="flex items-center gap-1 mb-2">
                  <Code className="w-3 h-3 text-indigo-400" />
                  <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-widest">Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {proj.techStack.map((tech, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2 py-0.5 bg-slate-900 border border-indigo-500/5 rounded text-[9px] font-mono font-semibold text-slate-300 group-hover:border-indigo-500/15 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
