'use client';

import React from 'react';
import { 
  MessageSquare, 
  Send, 
  CornerDownRight,
  Clock,
  Cpu,
  Database
} from 'lucide-react';
import { COMMUNICATIONS, AGENTS } from '@/lib/mock-data';
import { format } from 'date-fns';

export default function Logs() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Fluxos de Comunicação</h2>
          <p className="text-zinc-500 mt-1">Registros detalhados de mensagens e chamadas de API entre agentes.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {AGENTS.slice(0, 3).map(agent => (
              <div key={agent.id} className="w-8 h-8 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full" style={{ backgroundColor: agent.color + '40' }}></div>
              </div>
            ))}
          </div>
          <span className="text-xs text-zinc-500 ml-2">5 Agentes Monitorados</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Active Streams Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-2">Streams Ativos</h4>
          <div className="space-y-1">
            {AGENTS.map(agent => (
              <button key={agent.id} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-zinc-900 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent.color }}></div>
                  <span className="text-sm text-zinc-400 group-hover:text-zinc-100 transition-colors">{agent.name}</span>
                </div>
                <div className="w-5 h-5 rounded bg-zinc-800 flex items-center justify-center">
                  <span className="text-[10px] text-zinc-500">3</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Log View */}
        <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col h-[600px]">
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <MessageSquare size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-100">Global Communication Stream</h4>
                <p className="text-[10px] text-zinc-500">Monitorando todas as arestas do grafo</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {COMMUNICATIONS.map((comm) => {
              const origin = AGENTS.find(a => a.id === comm.origin);
              const dest = AGENTS.find(a => a.id === comm.dest);
              
              return (
                <div key={comm.id} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center border border-zinc-700">
                      <Cpu size={14} className="text-zinc-400" />
                    </div>
                    <div className="flex-1 w-[1px] bg-zinc-800 my-2"></div>
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-zinc-100">{origin?.name}</span>
                        <ArrowRight size={12} className="text-zinc-600" />
                        <span className="text-xs font-bold text-zinc-400">{dest?.name}</span>
                        <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter ${
                          comm.type === 'command' ? 'bg-blue-500/10 text-blue-500' : 
                          comm.type === 'alert' ? 'bg-rose-500/10 text-rose-500' : 
                          'bg-emerald-500/10 text-emerald-500'
                        }`}>
                          {comm.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-zinc-600 flex items-center gap-1">
                          <Clock size={10} /> {format(new Date(comm.timestamp), 'HH:mm:ss')}
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 relative">
                      <p className="text-sm text-zinc-300 leading-relaxed">{comm.content}</p>
                      <div className="mt-3 pt-3 border-t border-zinc-800/50 flex items-center gap-4">
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                          <Coins size={10} /> {comm.tokens} tokens
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                          <Activity size={10} /> {comm.latency}ms latency
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 border-t border-zinc-800 bg-zinc-950/50">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Enviar comando manual para o Orquestrador..." 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-4 pr-12 py-3 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-500 text-zinc-950 rounded-lg hover:bg-emerald-600 transition-colors">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Activity, ArrowRight, Coins } from 'lucide-react';
