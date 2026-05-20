"use client";

import React from 'react';
import { motion } from 'framer-motion';

// --- Reusable UI Components ---

const WindowBar = ({ title }: { title: string }) => (
  <div className="flex items-center justify-between border-b border-green-500/50 bg-green-950/30 px-3 py-1.5">
    <span className="text-xs font-bold tracking-wider text-green-400">{title}</span>
    <div className="flex gap-2 text-green-500 text-xs">
      <span className="cursor-pointer hover:text-white">_</span>
      <span className="cursor-pointer hover:text-white">□</span>
      <span className="cursor-pointer hover:text-red-500">x</span>
    </div>
  </div>
);

const BentoTile = ({ 
  title, 
  children, 
  className = "", 
  delay = 0 
}: { 
  title: string; 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={`flex flex-col overflow-hidden rounded-lg border border-green-500/40 bg-black/80 shadow-[0_0_15px_rgba(34,197,94,0.15)] backdrop-blur-sm ${className}`}
  >
    <WindowBar title={title} />
    <div className="flex-1 p-4 sm:p-6 overflow-hidden relative">
      {children}
    </div>
  </motion.div>
);

// --- SVG Pipeline Component ---

const AnimatedPipeline = () => {
  return (
    <div className="w-full h-full min-h-[200px] flex items-center justify-center relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      <svg className="w-full h-full max-h-[300px]" viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid meet">
        <defs>
          {/* Glow filter for nodes */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* The Main Pipeline Path */}
        <motion.path
          id="main-pipeline"
          d="M 100 100 L 300 100 C 350 100, 350 50, 400 50 L 600 50 C 650 50, 650 150, 700 150 L 900 150"
          stroke="rgba(34, 197, 94, 0.4)"
          strokeWidth="2"
          strokeDasharray="6 6"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Data Packets (Continuous Flow) */}
        {[0, 1.5, 3].map((delay, i) => (
          <circle key={i} r="4" fill="#22c55e" filter="url(#glow)">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              begin={`${delay}s`}
            >
              <mpath href="#main-pipeline" />
            </animateMotion>
          </circle>
        ))}

        {/* Pipeline Nodes */}
        <g filter="url(#glow)">
          {/* BUILD Node */}
          <rect x="70" y="80" width="60" height="40" rx="4" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
          <text x="100" y="104" fill="#4ade80" fontSize="12" fontFamily="monospace" textAnchor="middle" fontWeight="bold">BUILD</text>

          {/* TEST Node */}
          <rect x="370" y="30" width="60" height="40" rx="4" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
          <text x="400" y="54" fill="#4ade80" fontSize="12" fontFamily="monospace" textAnchor="middle" fontWeight="bold">TEST</text>
          <text x="400" y="20" fill="#22c55e" fontSize="10" fontFamily="monospace" textAnchor="middle">Jenkins</text>

          {/* DEPLOY Node */}
          <rect x="670" y="130" width="60" height="40" rx="4" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
          <text x="700" y="154" fill="#4ade80" fontSize="12" fontFamily="monospace" textAnchor="middle" fontWeight="bold">DEPLOY</text>
          <text x="700" y="185" fill="#22c55e" fontSize="10" fontFamily="monospace" textAnchor="middle">GCP/AWS</text>
        </g>

        {/* AURA Monitoring Lines (Pulsing) */}
        <motion.path
          d="M 400 50 L 400 0 M 700 130 L 700 80"
          stroke="rgba(234, 179, 8, 0.6)" // Yellowish for AI
          strokeWidth="1.5"
          strokeDasharray="4 4"
          fill="none"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      
      <div className="absolute top-2 left-2 text-xs text-green-600/50">
        [SYS] CI/CD Graph Loaded. Data stream active.
      </div>
    </div>
  );
};


// --- Main Page Layout ---

export default function TerminalPortfolio() {
  return (
    <main className="min-h-screen bg-black text-green-500 font-mono selection:bg-green-500 selection:text-black relative">
      {/* Subtle CRT Scanline Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20" />

      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6 pt-12 pb-24">
        
        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6 auto-rows-min">
          
          {/* 1. HERO / ABOUT TILE */}
          <BentoTile title="zaire@desktop:~whoami" className="md:col-span-4 lg:col-span-4 row-span-2" delay={0.1}>
            <div className="space-y-4">
              <div className="animate-pulse w-max">
                <span className="text-green-500 font-bold">zaire@ubuntu:~$</span> ./init_profile.sh
              </div>
              <div className="border-l-2 border-green-500 pl-4 py-2 bg-green-950/20">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold tracking-widest mb-2">ZAIRE JOSHUA T. VILLA</h1>
                <p className="text-green-400 uppercase tracking-wider text-sm sm:text-base font-semibold">
                  Software Engineer & DevOps Intern
                </p>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-2xl text-sm sm:text-base">
                [ SYS_MSG ]: 4th-year IT student focused on architecting scalable infrastructure and integrating intelligent agents. Aiming for high-impact DevOps and AI Engineering roles. Bridging the gap between code and deployment.
              </p>
            </div>
          </BentoTile>

          {/* 2. SKILLS TILE */}
          <BentoTile title="root@sys:~skills" className="md:col-span-4 lg:col-span-2 row-span-2" delay={0.2}>
            <div className="space-y-2">
              <span className="text-green-500 font-bold">zaire@ubuntu:~$</span> ls -l /bin/stack
              <div className="mt-4 grid grid-cols-2 gap-y-3 text-sm text-gray-300">
                <div className="flex items-center gap-2"><span className="text-green-500">▶</span> Python</div>
                <div className="flex items-center gap-2"><span className="text-green-500">▶</span> Docker</div>
                <div className="flex items-center gap-2"><span className="text-green-500">▶</span> GCP</div>
                <div className="flex items-center gap-2"><span className="text-green-500">▶</span> AWS</div>
                <div className="flex items-center gap-2"><span className="text-green-500">▶</span> Jenkins</div>
                <div className="flex items-center gap-2"><span className="text-green-500">▶</span> Linux</div>
              </div>
            </div>
          </BentoTile>

          {/* 3. THE PIPELINE TILE (Full Width) */}
          <BentoTile title="sys@monitor:~ci-cd-pipeline" className="md:col-span-4 lg:col-span-6 h-[300px]" delay={0.3}>
            <AnimatedPipeline />
          </BentoTile>

          {/* 4. AURA AI TILE */}
          <BentoTile title="ai@globe:~aura_agent" className="md:col-span-2 lg:col-span-3 row-span-2" delay={0.4}>
            <div className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15]"
                  />
                  <h2 className="text-yellow-400 font-bold text-lg">AURA.exe [ACTIVE]</h2>
                </div>
                <div className="space-y-2 text-sm text-gray-300">
                  <p><span className="text-white">Title:</span> Automated Universal Resolution Agent</p>
                  <p><span className="text-white">Engine:</span> Gemini 2.5 Flash</p>
                  <p><span className="text-white">Award:</span> Co-Winner, Globe Service Ops AI Hackathon</p>
                  <p className="mt-4 border-l-2 border-yellow-500/50 pl-3 italic text-gray-400">
                    "Intelligent agent actively monitoring system logs, resolving service disruptions, and suggesting automated workflows."
                  </p>
                </div>
              </div>
              <div className="mt-6 text-xs text-yellow-600/60">
                [ 10332 automated resolutions logged to date ]
              </div>
            </div>
          </BentoTile>

          {/* 5. DEPLOYMENT & SUPERVISION TILE */}
          <BentoTile title="admin@terminal:~supervision" className="md:col-span-2 lg:col-span-3 row-span-2" delay={0.5}>
            <div className="space-y-3 text-sm">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="text-yellow-400"
              >
                AURA &gt; Traffic spike detected. Suggested GCP Scale-out to 4 nodes. Approve? (Y/n)
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5 }}
                className="text-white font-bold"
              >
                zaire@desktop &gt; Y
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 2.0 }}
                className="text-blue-400"
              >
                [ AUTH ] Approved by Supervisor: Zaire Villa.
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 2.5 }}
                className="text-gray-400"
              >
                Executing deployment scripts...
                <br />
                Scaling container replicas...
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 3.5 }}
                className="text-green-400 font-bold"
              >
                [ OK ] GCP Scale-out successful. System stable.
              </motion.div>
              
              {/* Blinking Cursor */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 4 }}
                className="flex items-center gap-2 pt-2"
              >
                <span className="text-green-500 font-bold">zaire@desktop:~$</span>
                <span className="w-2 h-4 bg-green-500 animate-pulse" />
              </motion.div>
            </div>
          </BentoTile>

        </div>
      </div>
    </main>
  );
}