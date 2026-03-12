'use client';

import React from 'react';
import { 
  Database, 
  HardDrive, 
  Brain, 
  History, 
  Plus,
  Search,
  Download,
  Trash2,
  FileJson,
  Clock
} from 'lucide-react';
import { AGENTS } from '@/lib/mock-data';

export default function Memory() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Memórias e Contextos</h2>
          <p className="text-zinc-500 mt-1">Repositório central de estados, snapshots e aprendizado incremental.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors flex items-center gap-2">
            <Download size={16} /> Backup Global
          </button>
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
            <Plus size={16} /> Novo Snapshot
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Storage Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                <HardDrive size={20} />
              </div>
              <h4 className="text-sm font-bold text-zinc-100">Uso de Storage</h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold text-zinc-100">1.2 GB</span>
                <span className="text-xs text-zinc-500 mb-1">de 10 GB</span>
              </div>
              <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[12%] bg-blue-500 rounded-full"></div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-bold">Snapshots</p>
                  <p className="text-sm font-medium text-zinc-300">124</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase font-bold">Contextos</p>
                  <p className="text-sm font-medium text-zinc-300">42</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h4 className="text-sm font-bold text-zinc-100 mb-6 flex items-center gap-2">
              <Brain size={16} className="text-emerald-500" /> Memória de Agentes
            </h4>
            <div className="space-y-4">
              {AGENTS.map(agent => (
                <div key={agent.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: agent.color }}></div>
                    <span className="text-xs text-zinc-400">{agent.name}</span>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-mono">12.4 KB</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Memory Explorer */}
        <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col">
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <History size={18} />
              </div>
              <h4 className="text-sm font-bold text-zinc-100">Explorador de Snapshots</h4>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
              <input 
                type="text" 
                placeholder="Buscar memórias..." 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-xs text-zinc-400 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[500px]">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 hover:border-emerald-500/30 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-zinc-900 text-zinc-400 group-hover:text-emerald-500 transition-colors">
                      <FileJson size={18} />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-zinc-200">State_Snapshot_{2024 + i}</h5>
                      <p className="text-[10px] text-zinc-500 flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> 12/03/2026 14:30:00
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 text-zinc-600 hover:text-zinc-300 transition-colors">
                      <Download size={14} />
                    </button>
                    <button className="p-1.5 text-zinc-600 hover:text-rose-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] px-1.5 py-0.5 bg-zinc-900 text-zinc-500 rounded border border-zinc-800">JSON</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-zinc-900 text-zinc-500 rounded border border-zinc-800">4.2 KB</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 rounded font-bold">STABLE</span>
                </div>
                <p className="text-[10px] text-zinc-600 line-clamp-2 italic">
                  &quot;Snapshot do estado global após a conclusão da missão m_102. Contém pesos de decisão e histórico de contexto.&quot;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
