'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Zap, 
  Plus, 
  Search,
  Settings2,
  ToggleLeft,
  ToggleRight,
  MoreVertical,
  Code2
} from 'lucide-react';

const POLICY_RULES = [
  { id: 'r_1', name: 'Token Overflow Protection', description: 'Abortar missão se o consumo exceder 1M tokens em 1h.', type: 'Event Driven', status: 'active' },
  { id: 'r_2', name: 'Auto-Routing: Data Ingestion', description: 'Se arquivo > 50MB, rotear para Agente de Alta Performance.', type: 'IF/ELSE', status: 'active' },
  { id: 'r_3', name: 'Security: PII Scrubbing', description: 'Remover dados sensíveis antes de enviar para modelos externos.', type: 'Fuzzy', status: 'active' },
  { id: 'r_4', name: 'Retry Policy: API Timeout', description: 'Tentar reconexão 3 vezes com backoff exponencial.', type: 'Event Driven', status: 'inactive' },
];

export default function Rules() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Políticas e Regras</h2>
          <p className="text-zinc-500 mt-1">Definição de roteamento, segurança e comportamento automático.</p>
        </div>
        <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
          <Plus size={16} /> Nova Regra
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h4 className="text-sm font-bold text-zinc-100 mb-6 flex items-center gap-2">
              <Settings2 size={16} className="text-zinc-500" /> Categorias
            </h4>
            <div className="space-y-1">
              {['Segurança', 'Roteamento', 'Performance', 'Custos', 'Logs'].map(cat => (
                <button key={cat} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-zinc-800 transition-colors group">
                  <span className="text-sm text-zinc-400 group-hover:text-zinc-100 transition-colors">{cat}</span>
                  <span className="text-[10px] text-zinc-600">2</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <Code2 size={18} />
              </div>
              <h4 className="text-sm font-bold text-emerald-500">Regras via UI</h4>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Crie fluxos complexos sem escrever uma linha de código usando nosso motor de regras visual.
            </p>
            <button className="w-full mt-6 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold rounded-lg transition-colors">
              Abrir Editor Visual
            </button>
          </div>
        </div>

        {/* Rules Explorer */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
              <input 
                type="text" 
                placeholder="Buscar regras..." 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-400 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 ml-4">
              <button className="px-3 py-1.5 bg-zinc-800 text-zinc-300 text-xs font-medium rounded-lg hover:bg-zinc-700 transition-colors">
                Ativas
              </button>
              <button className="px-3 py-1.5 text-zinc-500 text-xs font-medium rounded-lg hover:bg-zinc-800 transition-colors">
                Inativas
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {POLICY_RULES.map((rule) => (
              <div key={rule.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all group">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${rule.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-800 text-zinc-500'}`}>
                      {rule.name.includes('Security') ? <Lock size={20} /> : rule.name.includes('Token') ? <Zap size={20} /> : <ShieldCheck size={20} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h4 className="text-base font-bold text-zinc-100">{rule.name}</h4>
                        <span className="text-[10px] px-1.5 py-0.5 bg-zinc-800 text-zinc-500 rounded font-bold uppercase tracking-wider">{rule.type}</span>
                      </div>
                      <p className="text-sm text-zinc-500 mt-1 max-w-xl">{rule.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-zinc-500 hover:text-zinc-100 transition-colors">
                      {rule.status === 'active' ? <ToggleRight size={24} className="text-emerald-500" /> : <ToggleLeft size={24} />}
                    </button>
                    <button className="p-2 text-zinc-600 hover:text-zinc-300 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
                      Criado em 10/03/2026
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Executado 1.2k vezes
                    </div>
                  </div>
                  <button className="text-xs text-emerald-500 font-bold hover:underline">Editar Lógica</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
