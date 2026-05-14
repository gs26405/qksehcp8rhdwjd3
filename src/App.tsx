import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Cpu, 
  Zap, 
  Layers, 
  Search, 
  Box, 
  Lightbulb, 
  Wind,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface Process {
  id: number;
  name: string;
  desc: string;
  icon: React.ReactNode;
  visual: React.ReactNode;
}

const processes: Process[] = [
  { 
    id: 1, 
    name: "웨이퍼 제조", 
    desc: "실리콘 잉곳을 다이아몬드 톱으로 얇게 절단하여 반도체 회로의 바탕이 되는 웨이퍼를 만드는 과정입니다. 고순도의 다결정 실리콘을 녹여 만든 원통형 잉곳을 얇은 원판 모양으로 자르고 연마합니다.", 
    icon: <Cpu className="w-5 h-5" />,
    visual: (
      <div className="relative flex items-center justify-center w-full h-full">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="relative w-48 h-48 rounded-full border-4 border-slate-700/50 flex items-center justify-center"
        >
          <div className="w-40 h-40 rounded-full bg-blue-500/20 border-2 border-blue-400" />
          <motion.div 
            className="absolute top-0 bottom-0 left-1/2 w-1 bg-slate-500 -translate-x-1/2"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="absolute -right-4 bg-blue-500/10 p-3 rounded-xl border border-blue-500/20 backdrop-blur-sm"
        >
          <span className="text-xs font-bold text-blue-400">INGOT SLICING</span>
        </motion.div>
      </div>
    )
  },
  { 
    id: 2, 
    name: "산화 공정", 
    desc: "웨이퍼 표면에 산소를 반응시켜 절연막(SiO2)을 형성합니다. 회로 간 누설 전류를 막는 중요한 보호막 역할을 하며, 후속 공정에서 원치 않는 화학 반응을 차단합니다.", 
    icon: <Wind className="w-5 h-5" />,
    visual: (
      <div className="relative w-full h-full flex flex-col items-center justify-end pb-12">
        <div className="w-64 h-8 bg-slate-700 rounded-lg relative overflow-hidden">
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="absolute top-0 left-0 right-0 bg-blue-400/50"
          />
        </div>
        <AnimatePresence>
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
              className="absolute top-10 text-blue-300"
            >
              <div className="w-4 h-4 rounded-full bg-white/20 blur-sm" />
            </motion.div>
          ))}
        </AnimatePresence>
        <span className="mt-4 text-xs font-mono text-slate-500 uppercase tracking-widest">Oxidation Layer Growth</span>
      </div>
    )
  },
  { 
    id: 3, 
    name: "포토 공정", 
    desc: "감광액(PR)을 바른 뒤 빛(UV)을 쏘아 마스크의 정밀한 회로 패턴을 웨이퍼 위에 전사하는 단계입니다. 사진 인화 방식과 유사하여 현대 공정 중 가장 정밀함을 요합니다.", 
    icon: <Lightbulb className="w-5 h-5" />,
    visual: (
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="w-48 h-32 border-2 border-dashed border-purple-500/30 rounded-xl flex items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-32 h-20 bg-purple-500/20 rounded-lg border border-purple-400 flex items-center justify-center"
          >
            <div className="grid grid-cols-4 gap-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-4 h-4 bg-purple-400/40 rounded-sm" />
              ))}
            </div>
          </motion.div>
        </div>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute top-8 text-yellow-400"
        >
          <div className="w-1 h-32 bg-gradient-to-b from-yellow-400/80 to-transparent blur-[1px]" />
        </motion.div>
      </div>
    )
  },
  { 
    id: 4, 
    name: "식각 공정", 
    desc: "화학 용액이나 가스를 이용해 불필요한 영역을 깍아내어 원하는 회로 패턴을 남기는 공정입니다. 습식과 건식 식각이 있으며, 현재는 미세 공정에 유리한 건식 식각을 주로 사용합니다.", 
    icon: <Layers className="w-5 h-5" />,
    visual: (
      <div className="relative w-full h-full flex items-center justify-center p-10">
        <div className="w-full flex gap-2 items-end">
          {[40, 20, 60, 30, 50, 25].map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: h }}
              animate={{ height: [h, h-10, h] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
              className="flex-1 bg-slate-600 rounded-t-sm relative"
            >
              <motion.div 
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                className="absolute -top-4 left-0 right-0 h-4 bg-red-400/30 rounded-full blur-sm"
              />
            </motion.div>
          ))}
        </div>
        <div className="absolute top-1/4 left-1/4 right-1/4 text-center">
            <span className="text-[10px] font-mono text-slate-500">PLASMA ETCHING</span>
        </div>
      </div>
    )
  },
  { 
    id: 5, 
    name: "증착/이온주입", 
    desc: "박막을 쌓아 올리거나(증착), 불순물을 주입(이온주입)하여 반도체에 전기적 성질을 부여합니다. 아주 얇은 층을 균일하게 쌓는 증착 기술은 반도체의 성능을 결정짓는 핵심 요소입니다.", 
    icon: <Zap className="w-5 h-5" />,
    visual: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-64 h-32 bg-slate-800/50 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-end">
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "40%" }}
            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
            className="bg-emerald-500/30 border-t border-emerald-400"
          />
          <div className="absolute inset-x-0 top-0 h-full flex justify-around p-4">
            {[1, 2, 3, 4, 5].map(i => (
              <motion.div 
                key={i}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 150, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                className="w-1 h-4 bg-emerald-400 rounded-full"
              />
            ))}
          </div>
        </div>
      </div>
    )
  },
  { 
    id: 6, 
    name: "금속 배선", 
    desc: "회로 소자들을 금속(구리 등)으로 연결하여 전기 신호가 자유롭게 흐를 수 있도록 통로를 만듭니다. 반도체 칩 내부의 수많은 트랜지스터들을 하나의 회로로 연결해 동작하게 합니다.", 
    icon: <Search className="w-5 h-5" />,
    visual: (
      <div className="relative w-full h-full flex items-center justify-center">
        <svg viewBox="0 0 200 120" className="w-64">
           <motion.path
             d="M 20 20 H 180 M 60 20 V 100 M 140 20 V 100 M 60 60 H 140"
             fill="transparent"
             stroke="#fbbf24"
             strokeWidth="6"
             strokeLinecap="round"
             initial={{ pathLength: 0 }}
             animate={{ pathLength: 1 }}
             transition={{ duration: 2, repeat: Infinity }}
           />
           <motion.circle
             cx="60" cy="20" r="4" fill="#fff"
             animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
             transition={{ duration: 1, repeat: Infinity }}
           />
           <motion.circle
             cx="140" cy="100" r="4" fill="#fff"
             animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
             transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
           />
        </svg>
      </div>
    )
  },
  { 
    id: 7, 
    name: "EDS", 
    desc: "완성된 칩들의 전기적 동작 여부를 테스트하여, 양품(Good Die)과 불량품을 선별해내는 품질 보증 공정입니다. 프로브 스테이션을 이용해 칩에 미세한 바늘을 대어 전기적 신호를 주고받습니다.", 
    icon: <CheckCircle2 className="w-5 h-5" />,
    visual: (
      <div className="relative w-full h-full flex items-center justify-center gap-4">
        <motion.div 
          animate={{ opacity: [1, 0.5, 1], backgroundColor: ['rgba(34, 197, 94, 0.2)', 'rgba(34, 197, 94, 0.4)'] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-20 h-20 border-2 border-green-500 rounded-xl flex items-center justify-center font-bold text-green-400"
        >
          PASS
        </motion.div>
        <motion.div 
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-20 h-20 border-2 border-red-500 rounded-xl flex items-center justify-center font-bold text-red-500"
        >
          FAIL
        </motion.div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute w-40 h-40 border border-slate-700 rounded-full border-dashed"
        />
      </div>
    )
  },
  { 
    id: 8, 
    name: "패키징", 
    desc: "칩을 보호 케이스에 담아 외부와 연결하고, 제품으로 탑재할 수 있도록 최종 조립하는 과정입니다. 외부 충격과 습기로부터 보호하며 모바일, PC 등 실제 기기에 장착될 수 있게 만듭니다.", 
    icon: <Box className="w-5 h-5" />,
    visual: (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-48 h-48 bg-slate-800 rounded-2xl border-4 border-slate-700 flex items-center justify-center relative shadow-2xl"
        >
          <div className="w-32 h-32 bg-slate-900 rounded-lg border border-white/10 flex items-center justify-center">
            <Cpu className="w-16 h-16 text-blue-400 opacity-50" />
          </div>
          {[0, 90, 180, 270].map(deg => (
            <div 
              key={deg}
              style={{ transform: `rotate(${deg}deg)` }}
              className="absolute inset-0 flex flex-col items-center justify-between py-2"
            >
              <div className="flex gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-2 h-4 bg-slate-600 rounded-full" />
                ))}
              </div>
              <div className="flex gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-2 h-4 bg-slate-600 rounded-full" />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    )
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState(1);
  const activeProcess = processes.find(p => p.id === activeTab) || processes[0];

  return (
    <div className="min-h-screen bg-[#050505] p-6 lg:p-12">
      <header className="max-w-6xl mx-auto mb-10">
        <div className="flex items-center gap-4 mb-2">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center"
          >
            <Cpu className="text-white w-6 h-6" />
          </motion.div>
          <h1 className="text-3xl font-bold text-white tracking-tight">반도체 8공정 가이드</h1>
        </div>
        <p className="text-slate-400">모바일에서 학습하기 쉽도록 설계된 PWA 기반 가이드입니다.</p>
      </header>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr,2fr] gap-8">
        {/* Navigation */}
        <aside className="space-y-4">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
            {processes.map((process) => (
              <button
                id={`nav-${process.id}`}
                key={process.id}
                onClick={() => setActiveTab(process.id)}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 min-w-max text-left border ${
                  activeTab === process.id
                    ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-900/20"
                    : "bg-slate-900/50 text-slate-400 border-white/5 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                <div className={`p-2 rounded-lg ${activeTab === process.id ? "bg-white/20" : "bg-slate-800"}`}>
                  {process.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs opacity-50 font-bold uppercase tracking-widest">{`Step 0${process.id}`}</span>
                  <span className="font-bold">{process.name}</span>
                </div>
                {activeTab === process.id && (
                  <motion.div layoutId="arrow" className="ml-auto hidden lg:block">
                    <ChevronRight className="w-5 h-5" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Content Area */}
        <main className="glass p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid lg:grid-cols-2 gap-12 items-center flex-grow"
            >
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold text-blue-400 tracking-tighter uppercase">Detailed Process Overview</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                  {activeProcess.name}
                </h2>
                <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
                  {activeProcess.desc}
                </p>
                <div className="flex gap-4 pt-4">
                  <button className="px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-blue-100 transition-colors flex items-center gap-2">
                    더 알아보기 <HelpCircle w={18} />
                  </button>
                </div>
              </div>

              <div className="h-[400px] w-full bg-black/40 rounded-[2rem] border border-white/5 relative overflow-hidden backdrop-blur-2xl">
                {activeProcess.visual}
                {/* Background Decor */}
                <div className="absolute top-0 right-0 p-6 opacity-10">
                   <AlertCircle className="w-32 h-32 text-white" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <footer className="mt-12 flex justify-between items-center text-xs font-mono text-slate-500 border-t border-white/5 pt-8">
            <div className="flex gap-4">
              <span>PR-8-CORE-STDF</span>
              <span>VER 4.1.0</span>
            </div>
            <div className="flex gap-2 items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span>SYSTEM READY</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

function HelpCircle({ w = 24 }) {
  return (
    <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>
    </svg>
  );
}
