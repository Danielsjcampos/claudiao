'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Monitor, 
  MessageSquare, 
  Pause, 
  Play, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Activity,
  Users,
  TerminalSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';

type AgentState = 'idle' | 'working' | 'talking' | 'waiting' | 'error' | 'completed';

interface Position {
  x: number;
  y: number;
}

interface Agent {
  id: string;
  name: string;
  role: string;
  state: AgentState;
  position: Position;
  deskPosition: Position;
  targetPosition: Position | null;
  currentTask?: string;
}

interface ChatMessage {
  id: string;
  from: string;
  to: string;
  text: string;
  timestamp: Date;
}

const INITIAL_AGENTS: Agent[] = [
  {
    id: 'gm',
    name: 'Mestre (Você)',
    role: 'Grande Mestre',
    state: 'idle',
    position: { x: 50, y: 18 },
    deskPosition: { x: 50, y: 18 },
    targetPosition: null,
  },
  {
    id: 'claw',
    name: 'CLAWDIÃO',
    role: 'Orquestrador',
    state: 'working',
    position: { x: 50, y: 35 },
    deskPosition: { x: 50, y: 35 },
    targetPosition: null,
    currentTask: 'Supervisionando bots',
  },
  {
    id: 'bot1',
    name: 'Bot Coder',
    role: 'Desenvolvedor',
    state: 'idle',
    position: { x: 15, y: 56 },
    deskPosition: { x: 15, y: 56 },
    targetPosition: null,
  },
  {
    id: 'bot2',
    name: 'Bot QA',
    role: 'Testador',
    state: 'working',
    position: { x: 80, y: 54 },
    deskPosition: { x: 80, y: 54 },
    targetPosition: null,
    currentTask: 'Validando testes de UI',
  },
  {
    id: 'bot3',
    name: 'Bot Design',
    role: 'UX/UI',
    state: 'error',
    position: { x: 34, y: 88 },
    deskPosition: { x: 34, y: 88 },
    targetPosition: null,
    currentTask: 'Exportando assets',
  },
  {
    id: 'bot4',
    name: 'Bot DB',
    role: 'Dados',
    state: 'waiting',
    position: { x: 67, y: 88 },
    deskPosition: { x: 67, y: 88 },
    targetPosition: null,
  }
];

export default function OpenClaw2D() {
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    { id: '1', from: 'CLAWDIÃO', to: 'Bot Coder', text: 'Priorize a criação da tela de Projetos.', timestamp: new Date(Date.now() - 60000) },
    { id: '2', from: 'Bot Coder', to: 'CLAWDIÃO', text: 'Entendido. Começando agora.', timestamp: new Date(Date.now() - 30000) },
  ]);
  const [activeChat, setActiveChat] = useState<{bot1: string, bot2: string} | null>(null);

  // Simulation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prev => prev.map(agent => {
        if (agent.id === 'gm') return agent; // GM is static
        
        let newPos = { ...agent.position };
        let newState = agent.state;
        let newTarget = agent.targetPosition;

        // Randomly wander if idle
        if (agent.state === 'idle' && Math.random() > 0.8) {
          if (!newTarget) {
             // Pick random spot near desk
             newTarget = {
               x: agent.deskPosition.x + (Math.random() * 20 - 10),
               y: agent.deskPosition.y + (Math.random() * 20 - 10),
             };
          }
        }

        // Return to desk if working
        if (agent.state === 'working' && (agent.position.x !== agent.deskPosition.x || agent.position.y !== agent.deskPosition.y)) {
          newTarget = { ...agent.deskPosition };
        }

        // Move towards target
        if (newTarget) {
          const dx = newTarget.x - newPos.x;
          const dy = newTarget.y - newPos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 1) {
            newPos = { ...newTarget };
            newTarget = null;
          } else {
            newPos.x += dx * 0.1; // Speed
            newPos.y += dy * 0.1;
          }
        }

        return { ...agent, position: newPos, targetPosition: newTarget, state: newState };
      }));

      // Randomly trigger a conversation
      if (Math.random() > 0.95 && !activeChat) {
         const talkers = INITIAL_AGENTS.filter(a => a.id !== 'gm' && a.id !== 'claw');
         const a1 = talkers[Math.floor(Math.random() * talkers.length)];
         const a2 = talkers[Math.floor(Math.random() * talkers.length)];
         
         if (a1 && a2 && a1.id !== a2.id) {
           setActiveChat({ bot1: a1.name, bot2: a2.name });
           
           const newMsg: ChatMessage = {
             id: Math.random().toString(),
             from: a1.name,
             to: a2.name,
             text: `Oi ${a2.name}, preciso de ajuda com um bug.`,
             timestamp: new Date()
           };

           setChatLog(prev => [...prev, newMsg]);

           // End chat after 3s
           setTimeout(() => setActiveChat(null), 3000);
         }
      }

    }, 100);

    return () => clearInterval(interval);
  }, [activeChat]);

  const toggleAgentState = (agentId: string) => {
    setAgents(prev => prev.map(a => {
      if (a.id === agentId) {
        return {
          ...a,
          state: a.state === 'working' ? 'idle' : 'working',
          currentTask: a.state === 'working' ? undefined : 'Nova Tarefa Atribuída pelo Mestre'
        };
      }
      return a;
    }));
  };

  const getStatusColor = (state: AgentState) => {
    switch (state) {
      case 'working': return 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]';
      case 'idle': return 'bg-zinc-500';
      case 'talking': return 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]';
      case 'waiting': return 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]';
      case 'error': return 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)] animate-pulse';
      case 'completed': return 'bg-purple-500';
      default: return 'bg-zinc-500';
    }
  };

  const activeBotsCount = agents.filter(a => a.state === 'working').length;
  const errorBotsCount = agents.filter(a => a.state === 'error').length;

  return (
    <div className="flex h-[calc(100vh-64px)] gap-6 p-6 overflow-hidden">
      
      {/* LEFT: 2D Simulation Canvas */}
      <div className="flex-1 bg-zinc-900 rounded-2xl border border-zinc-800/80 overflow-hidden flex flex-col relative shadow-xl">
        {/* Header Office */}
        <div className="absolute top-0 left-0 w-full h-12 bg-zinc-950/50 backdrop-blur-md border-b border-zinc-800 flex items-center px-4 justify-between z-10">
          <div className="flex items-center gap-2 text-zinc-300 font-medium">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span>OpenClaw Office</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Working ({activeBotsCount})</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span> Errors ({errorBotsCount})</span>
          </div>
        </div>

        {/* 2D Environment Area */}
        <div 
          className="flex-1 relative bg-zinc-950 bg-[size:100%_100%] bg-no-repeat shadow-inner overflow-hidden"
          style={{ backgroundImage: "url('/classroom_bg.png')" }}
        >
          {/* Dark overlay to ensure bots stand out */}
          <div className="absolute inset-0 bg-zinc-950/60 mix-blend-multiply"></div>

          {/* Desks Elements removed because the background already has drawn desks */}

          {/* Special GM Throne indicator removed - background has the big desk */}

          {/* Characters / Bots */}
          <AnimatePresence>
            {agents.map(agent => {
              const isGM = agent.id === 'gm';
              const isClaw = agent.id === 'claw';

              return (
                <motion.div
                  key={agent.id}
                  className={cn(
                    "absolute flex flex-col items-center justify-center cursor-pointer transition-transform hover:scale-110 z-20",
                    isGM ? "w-14 h-14" : isClaw ? "w-12 h-12" : "w-10 h-10"
                  )}
                  style={{
                    left: `${agent.position.x}%`,
                    top: `${agent.position.y}%`,
                  }}
                  animate={{ left: `${agent.position.x}%`, top: `${agent.position.y}%` }}
                  transition={{ type: "tween", duration: 0.2 }}
                  onClick={() => setSelectedAgent(agent)}
                >
                  {/* Character Body (Minecraft Blocky Style) with Working Glow */}
                  <div className={cn(
                    "relative flex flex-col items-center justify-center -mt-2 transition-all duration-300",
                    agent.state === 'working' ? "drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]" : ""
                  )}>
                    {/* Head (Square) */}
                    <div className={cn(
                      "relative w-7 h-7 rounded-sm z-20 border-2 border-zinc-950 shadow-[0_2px_5px_rgba(0,0,0,0.5)]",
                      isGM ? "bg-[#ffcda2]" : isClaw ? "bg-[#ffb471]" : "bg-[#f1c27d]"
                    )}>
                       {/* Pixels de rosto estilo Minecraft */}
                       <div className="absolute top-[6px] left-[4px] w-[5px] h-[5px] bg-zinc-800/90 rounded-sm"></div>
                       <div className="absolute top-[6px] right-[4px] w-[5px] h-[5px] bg-zinc-800/90 rounded-sm"></div>
                       <div className="absolute bottom-[4px] left-[8px] right-[8px] h-[3px] bg-zinc-800/80 rounded-sm"></div>
                    </div>
                    {/* Torso/Shoulders (Square block) */}
                    <div className={cn(
                      "w-9 h-7 rounded-sm -mt-0.5 z-10 border-2 border-zinc-950 shadow-[0_4px_10px_rgba(0,0,0,0.6)]",
                      isGM ? "bg-emerald-600" : isClaw ? "bg-amber-500" : "bg-indigo-600"
                    )} />
                     
                    {/* Status Dot */}
                    {!isGM && (
                       <div className={cn(
                         "absolute -bottom-1 -right-2 w-3.5 h-3.5 rounded z-30 border-2 border-zinc-950",
                         getStatusColor(agent.state)
                       )}></div>
                    )}
                  </div>

                  {/* Name Tag */}
                  <div className={cn(
                    "absolute -bottom-6 whitespace-nowrap px-2 py-0.5 rounded text-[10px] font-bold shadow-lg text-center leading-tight z-30",
                    isGM ? "bg-emerald-500 text-emerald-950 border border-emerald-400" :
                    isClaw ? "bg-amber-500 text-amber-950" :
                    "bg-zinc-800 text-zinc-300 border border-zinc-700"
                  )}>
                    {agent.name}
                    {!isGM && agent.currentTask && (
                      <div className="text-[8px] font-normal opacity-80 max-w-[80px] truncate">{agent.currentTask}</div>
                    )}
                  </div>

                  {/* Talking Bubble Indicator */}
                  {(activeChat?.bot1 === agent.name || activeChat?.bot2 === agent.name) && (
                     <motion.div 
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -top-6 -right-4 bg-zinc-100 text-zinc-900 p-1 rounded-full shadow-lg"
                     >
                       <MessageSquare className="w-3 h-3" />
                     </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Active Chat popover */}
          <AnimatePresence>
            {activeChat && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-zinc-800/90 backdrop-blur-md border border-zinc-700 p-3 rounded-xl shadow-2xl flex items-center gap-3 w-80 z-30 pointer-events-none"
              >
                <MessageSquare className="w-5 h-5 text-blue-400" />
                <div className="flex-1">
                  <p className="text-xs font-bold text-zinc-200">{activeChat.bot1} & {activeChat.bot2}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Trocando mensagens no sistema...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* RIGHT: Panel / Controls / Log */}
      <div className="w-80 flex flex-col gap-4 h-full min-h-0">
        
        {/* Selected Bot Control Panel */}
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800/80 p-5 shadow-xl shrink-0">
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2 mb-4">
            <TerminalSquare className="w-4 h-4 text-emerald-500" />
            Painel de Controle
          </h3>

          {selectedAgent ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center border-2",
                  selectedAgent.id === 'gm' ? "border-emerald-500 bg-emerald-950 text-emerald-400" :
                  selectedAgent.id === 'claw' ? "border-amber-500 bg-amber-950 text-amber-400" :
                  "border-zinc-700 bg-zinc-800 text-zinc-300"
                )}>
                  {selectedAgent.id === 'gm' ? <Users size={24}/> : <Monitor size={24}/>}
                </div>
                <div>
                  <h4 className="font-bold text-zinc-100 text-lg leading-tight">{selectedAgent.name}</h4>
                  <p className="text-xs text-emerald-500 font-medium">{selectedAgent.role}</p>
                </div>
              </div>

              {!['gm'].includes(selectedAgent.id) && (
                <>
                  <div className="bg-zinc-950 rounded-lg p-3 border border-zinc-800">
                    <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Status Atual</p>
                    <div className="flex items-center gap-2">
                       <span className={cn("w-2 h-2 rounded-full", getStatusColor(selectedAgent.state))}></span>
                       <span className="text-sm text-zinc-200 capitalize font-medium">{selectedAgent.state}</span>
                    </div>
                    {selectedAgent.currentTask && (
                       <p className="text-xs text-zinc-400 mt-2 bg-zinc-900 border border-zinc-800 p-2 rounded">
                         <span className="font-bold text-zinc-500">Tarefa:</span> {selectedAgent.currentTask}
                       </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <button 
                      onClick={() => toggleAgentState(selectedAgent.id)}
                      className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 transition px-3 py-2 rounded-lg text-xs font-bold text-zinc-200"
                    >
                      {selectedAgent.state === 'working' ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400"/>}
                      {selectedAgent.state === 'working' ? 'Pausar' : 'Forçar'}
                    </button>
                    <button className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 transition px-3 py-2 rounded-lg text-xs font-bold text-zinc-200">
                      <AlertCircle className="w-3 h-3 text-rose-400" />
                      Intervir
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-12 h-12 bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="text-zinc-500 w-5 h-5" />
              </div>
              <p className="text-xs text-zinc-400">Clique em um agente no mapa para ver controles detalhados.</p>
            </div>
          )}
        </div>

        {/* Global Chat / Logs */}
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800/80 p-5 shadow-xl flex-1 flex flex-col min-h-0">
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2 mb-4">
            <MessageSquare className="w-4 h-4 text-emerald-500" />
            Hive Comms
          </h3>
          
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
            {chatLog.map(msg => (
              <div key={msg.id} className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-emerald-400">{msg.from} &rarr; {msg.to}</span>
                  <span className="text-[9px] text-zinc-500">{msg.timestamp.toLocaleTimeString()}</span>
                </div>
                <p className="text-xs text-zinc-300">{msg.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
