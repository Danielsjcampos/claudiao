'use client';

import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  PlayCircle, 
  XCircle, 
  Search,
  Filter,
  ArrowRight
} from 'lucide-react';
import { MISSIONS, AGENTS } from '@/lib/mock-data';
import { format } from 'date-fns';

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'done':
      return <span className="flex items-center gap-1.5 text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"><CheckCircle2 size={12} /> Concluída</span>;
    case 'running':
      return <span className="flex items-center gap-1.5 text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse"><PlayCircle size={12} /> Em Curso</span>;
    case 'pending':
      return <span className="flex items-center gap-1.5 text-zinc-500 bg-zinc-500/10 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"><Clock size={12} /> Pendente</span>;
    case 'failed':
      return <span className="flex items-center gap-1.5 text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"><XCircle size={12} /> Erro</span>;
    default:
      return null;
  }
};

export default function Missions() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Camada de Missões</h2>
          <p className="text-zinc-500 mt-1">Gerenciamento e rastreamento de tarefas distribuídas.</p>
        </div>
        <button className="px-4 py-2 bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
          Nova Missão <ArrowRight size={16} />
        </button>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input 
              type="text" 
              placeholder="Buscar missões..." 
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-950/50">
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">ID Missão</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Tipo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Agente Executor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Início</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Resultado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {MISSIONS.map((mission) => {
                const agent = AGENTS.find(a => a.id === mission.agent);
                return (
                  <tr key={mission.id} className="hover:bg-zinc-800/30 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="text-sm font-mono text-zinc-400 group-hover:text-emerald-500 transition-colors">{mission.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-zinc-100">{mission.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={mission.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent?.color }}></div>
                        <span className="text-sm text-zinc-300">{agent?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-zinc-500">
                        {mission.start ? format(new Date(mission.start), 'HH:mm:ss') : '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs ${mission.result === 'Success' ? 'text-emerald-500' : mission.result === 'Timeout' ? 'text-rose-500' : 'text-zinc-500'}`}>
                        {mission.result || '-'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
