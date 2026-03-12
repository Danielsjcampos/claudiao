'use client';

import React from 'react';
import { 
  Coins, 
  TrendingUp, 
  AlertCircle, 
  BarChart3,
  Zap,
  ArrowUpRight,
  Shield
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { AGENTS, TOKEN_USAGE_HISTORY } from '@/lib/mock-data';

export default function TokenHub() {
  const totalTokens = AGENTS.reduce((acc, curr) => acc + curr.tokens, 0);
  const maxTokens = 5000000; // 5M limit
  const percentage = (totalTokens / maxTokens) * 100;

  const agentTokenData = AGENTS.map(agent => ({
    name: agent.name,
    tokens: agent.tokens,
    color: agent.color
  })).sort((a, b) => b.tokens - a.tokens);

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Token Hub</h2>
          <p className="text-zinc-500 mt-1">Controle de consumo, quotas e limites de inteligência.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors">
            Exportar Relatório
          </button>
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 text-sm font-bold rounded-lg transition-colors">
            Aumentar Quota
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Quota Card */}
        <div className="lg:col-span-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <Shield size={20} />
              </div>
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase">Plano Enterprise</span>
            </div>
            <h3 className="text-sm font-medium text-zinc-500">Quota Mensal Utilizada</h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-4xl font-bold text-zinc-100">{percentage.toFixed(1)}%</span>
              <span className="text-sm text-zinc-500">de 5.0M tokens</span>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="h-3 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Consumido: <span className="text-zinc-300">{(totalTokens / 1000000).toFixed(2)}M</span></span>
              <span className="text-zinc-500">Restante: <span className="text-zinc-300">{((maxTokens - totalTokens) / 1000000).toFixed(2)}M</span></span>
            </div>
          </div>

          <div className="mt-8 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
            <div className="flex items-start gap-3">
              <Zap size={16} className="text-emerald-500 mt-0.5" />
              <p className="text-xs text-zinc-400 leading-relaxed">
                Seu consumo está dentro do esperado. O reset automático ocorrerá em <span className="text-emerald-500 font-bold">12 dias</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Usage by Agent Chart */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-zinc-100">Consumo por Agente</h4>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                <TrendingUp size={14} className="text-emerald-500" />
                <span>+12% vs ontem</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentTokenData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  width={120}
                />
                <Tooltip 
                  cursor={{ fill: '#27272a' }}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                />
                <Bar dataKey="tokens" radius={[0, 4, 4, 0]} barSize={20}>
                  {agentTokenData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Alerts & Optimization */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500">
              <AlertCircle size={18} />
            </div>
            <h4 className="text-sm font-bold text-zinc-100">Alertas de Consumo</h4>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                <span className="text-xs text-zinc-300">Agent_001 excedeu quota diária</span>
              </div>
              <button className="text-[10px] text-emerald-500 font-bold uppercase hover:underline">Resolver</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-xs text-zinc-300">Projeção mensal: 92% da quota</span>
              </div>
              <button className="text-[10px] text-emerald-500 font-bold uppercase hover:underline">Ver Detalhes</button>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
              <BarChart3 size={18} />
            </div>
            <h4 className="text-sm font-bold text-zinc-100">Otimização de Custos</h4>
          </div>
          <div className="space-y-4">
            <p className="text-xs text-zinc-500 leading-relaxed">
              Sugerimos migrar o <span className="text-zinc-300 font-medium">Agent_002</span> para o modelo <span className="text-emerald-500 font-medium">GPT-4o-mini</span> para tarefas de sumarização, economizando aprox. <span className="text-emerald-500 font-bold">400k tokens/mês</span>.
            </p>
            <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-bold rounded-lg transition-colors">
              Aplicar Otimização Automática
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
