'use client';

import React from 'react';
import { 
  Cpu, 
  Settings, 
  Play, 
  Square, 
  RefreshCw, 
  Plus,
  Search,
  Sliders,
  MessageSquare,
  Zap,
  Brain
} from 'lucide-react';
import { AGENTS } from '@/lib/mock-data';

export default function Agents() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Gerenciamento de Agentes</h2>
          <p className="text-zinc-500 mt-1">Personalização de prompts, modelos e estratégias de reasoning.</p>
        </div>
        <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
          <Plus size={16} /> Novo Agente
        </button>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
          <input 
            type="text" 
            placeholder="Buscar agentes por nome ou role..." 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-400 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
        </div>
        <div className="flex items-center gap-3 ml-4">
          <button className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors">
            <Sliders size={18} />
          </button>
          <div className="h-6 w-[1px] bg-zinc-800"></div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">Ordenar por:</span>
            <select className="bg-transparent border-none text-xs text-zinc-300 font-medium outline-none cursor-pointer">
              <option>Status</option>
              <option>Nome</option>
              <option>Uso de CPU</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AGENTS.map((agent) => (
          <div key={agent.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all group">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center relative">
                    <Cpu size={24} className="text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-zinc-900" style={{ backgroundColor: agent.color }}></div>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-zinc-100">{agent.name}</h4>
                    <p className="text-xs text-zinc-500">{agent.role}</p>
                  </div>
                </div>
                <button className="p-2 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors">
                  <Settings size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-xl p-3">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Modelo</p>
                  <p className="text-xs font-medium text-zinc-300">GPT-4o</p>
                </div>
                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-xl p-3">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Reasoning</p>
                  <p className="text-xs font-medium text-zinc-300">Chain-of-Thought</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500 flex items-center gap-1.5"><Zap size={12} /> Performance</span>
                  <span className="text-zinc-300 font-mono">{agent.cpu}% CPU</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full" 
                    style={{ width: `${agent.cpu}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-zinc-950/50 border-t border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {agent.status === 'running' || agent.status === 'active' ? (
                  <button className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors" title="Parar Agente">
                    <Square size={16} fill="currentColor" />
                  </button>
                ) : (
                  <button className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-colors" title="Iniciar Agente">
                    <Play size={16} fill="currentColor" />
                  </button>
                )}
                <button className="p-2 text-zinc-500 hover:bg-zinc-800 rounded-lg transition-colors" title="Reiniciar">
                  <RefreshCw size={16} />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors" title="Configurar Prompt">
                  <MessageSquare size={16} />
                </button>
                <button className="p-2 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors" title="Ver Memória">
                  <Brain size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
