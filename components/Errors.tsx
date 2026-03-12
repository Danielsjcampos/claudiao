'use client';

import React from 'react';
import { 
  AlertTriangle, 
  Terminal, 
  RefreshCcw, 
  Trash2, 
  Search,
  Bug,
  History,
  ChevronRight
} from 'lucide-react';
import { ERROR_LOGS, AGENTS } from '@/lib/mock-data';
import { format } from 'date-fns';

export default function Errors() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Error Explorer & Debug</h2>
          <p className="text-zinc-500 mt-1">Diagnóstico centralizado de falhas, timeouts e exceções.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors">
            <History size={20} />
          </button>
          <button className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
            <Trash2 size={16} /> Limpar Logs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Error Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h4 className="text-sm font-bold text-zinc-100 mb-6 flex items-center gap-2">
              <Bug size={16} className="text-rose-500" /> Heatmap de Erros
            </h4>
            <div className="space-y-4">
              {AGENTS.map(agent => {
                const errorCount = ERROR_LOGS.filter(e => e.agent === agent.id).length;
                return (
                  <div key={agent.id} className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">{agent.name}</span>
                      <span className={errorCount > 0 ? 'text-rose-500 font-bold' : 'text-zinc-600'}>{errorCount} erros</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${errorCount > 0 ? 'bg-rose-500' : 'bg-zinc-700'}`} 
                        style={{ width: `${(errorCount / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h4 className="text-sm font-bold text-zinc-100 mb-4 flex items-center gap-2">
              <RefreshCcw size={16} className="text-blue-500" /> Auto-Recovery
            </h4>
            <p className="text-xs text-zinc-500 leading-relaxed mb-4">
              O sistema tentou recuperar automaticamente 3 falhas de conexão nos últimos 60 minutos.
            </p>
            <div className="flex items-center justify-between p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl">
              <span className="text-[10px] text-blue-400 font-bold uppercase">Taxa de Sucesso</span>
              <span className="text-sm font-bold text-blue-500">100%</span>
            </div>
          </div>
        </div>

        {/* Error Logs Table */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col">
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500">
                <Terminal size={18} />
              </div>
              <h4 className="text-sm font-bold text-zinc-100">Console de Exceções</h4>
            </div>
            <div className="relative w-48">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
              <input 
                type="text" 
                placeholder="Filtrar erros..." 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-400 focus:outline-none focus:border-rose-500/50 transition-colors"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[500px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-950/50">
                  <th className="px-6 py-3 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Agente</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Tipo</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Mensagem</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Time</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {ERROR_LOGS.map((error) => {
                  const agent = AGENTS.find(a => a.id === error.agent);
                  return (
                    <tr key={error.id} className="hover:bg-rose-500/[0.02] transition-colors group">
                      <td className="px-6 py-4">
                        <AlertTriangle size={14} className="text-rose-500" />
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-medium text-zinc-300">{agent?.name}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] px-1.5 py-0.5 bg-rose-500/10 text-rose-500 rounded font-bold uppercase">{error.type}</span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs text-zinc-400 truncate max-w-[200px]">{error.message}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] text-zinc-600 font-mono">{format(new Date(error.timestamp), 'HH:mm:ss')}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 text-zinc-600 hover:text-zinc-300 transition-colors">
                          <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-zinc-800 bg-zinc-950/50 flex items-center justify-between">
            <p className="text-[10px] text-zinc-500">Mostrando 2 de 2 eventos críticos</p>
            <button className="text-[10px] text-emerald-500 font-bold uppercase hover:underline">Ver Histórico Completo</button>
          </div>
        </div>
      </div>
    </div>
  );
}
