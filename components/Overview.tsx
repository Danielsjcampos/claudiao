'use client';

import React from 'react';
import { 
  Users, 
  Target, 
  Coins, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreHorizontal
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { AGENTS, MISSIONS, TOKEN_USAGE_HISTORY } from '@/lib/mock-data';

const KpiCard = ({ title, value, icon: Icon, trend, trendValue, color }: any) => (
  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-xl bg-${color}-500/10 text-${color}-500`}>
        <Icon size={20} />
      </div>
      <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
        <MoreHorizontal size={18} />
      </button>
    </div>
    <div>
      <p className="text-sm font-medium text-zinc-500">{title}</p>
      <div className="flex items-end gap-3 mt-1">
        <h3 className="text-2xl font-bold text-zinc-100">{value}</h3>
        {trend && (
          <div className={`flex items-center gap-0.5 text-xs font-medium pb-1 ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {trendValue}
          </div>
        )}
      </div>
    </div>
  </div>
);

export default function Overview() {
  const activeAgents = AGENTS.filter(a => a.status === 'active' || a.status === 'running').length;
  const runningMissions = MISSIONS.filter(m => m.status === 'running').length;
  const totalTokens = AGENTS.reduce((acc, curr) => acc + curr.tokens, 0);

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Visão Geral do Sistema</h2>
          <p className="text-zinc-500 mt-1">Monitoramento em tempo real de todos os agentes OpenCloud.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-400">
            Última atualização: <span className="text-zinc-200">Agora</span>
          </div>
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 text-sm font-bold rounded-lg transition-colors">
            Atualizar Dados
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Agentes Ativos" 
          value={`${activeAgents}/${AGENTS.length}`} 
          icon={Users} 
          trend="up" 
          trendValue="12%" 
          color="emerald" 
        />
        <KpiCard 
          title="Missões em Curso" 
          value={runningMissions} 
          icon={Target} 
          trend="up" 
          trendValue="5%" 
          color="blue" 
        />
        <KpiCard 
          title="Consumo de Tokens" 
          value={`${(totalTokens / 1000000).toFixed(1)}M`} 
          icon={Coins} 
          trend="down" 
          trendValue="2.4%" 
          color="violet" 
        />
        <KpiCard 
          title="Taxa de Erro" 
          value="0.8%" 
          icon={AlertCircle} 
          trend="down" 
          trendValue="0.1%" 
          color="rose" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Token Usage Chart */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-zinc-100">Fluxo de Tokens (24h)</h4>
            <select className="bg-zinc-800 border-none text-xs text-zinc-300 rounded-lg px-2 py-1 outline-none">
              <option>Últimas 24 horas</option>
              <option>Últimos 7 dias</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TOKEN_USAGE_HISTORY}>
                <defs>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="tokens" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorTokens)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Agent Status List */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <h4 className="text-lg font-bold text-zinc-100 mb-6">Status dos Agentes</h4>
          <div className="space-y-5">
            {AGENTS.map((agent) => (
              <div key={agent.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center border border-zinc-700">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent.color }}></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{agent.name}</p>
                    <p className="text-xs text-zinc-500">{agent.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    agent.status === 'active' || agent.status === 'running' 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : agent.status === 'error' 
                      ? 'bg-rose-500/10 text-rose-500' 
                      : 'bg-zinc-800 text-zinc-500'
                  }`}>
                    {agent.status}
                  </span>
                  <p className="text-[10px] text-zinc-500 mt-1">{agent.cpu}% CPU</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2.5 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 text-sm font-medium rounded-xl transition-all">
            Ver Todos os Agentes
          </button>
        </div>
      </div>
    </div>
  );
}
