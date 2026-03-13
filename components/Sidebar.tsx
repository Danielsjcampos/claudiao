'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  Network, 
  Target, 
  FileText, 
  Coins, 
  AlertTriangle, 
  Database, 
  ShieldCheck,
  Cpu,
  Gamepad2,
  FolderGit2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard },
  { id: 'network', label: 'Mapa de Fluxo', icon: Network },
  { id: 'missions', label: 'Missões', icon: Target },
  { id: 'logs', label: 'Logs de Chat', icon: FileText },
  { id: 'tokens', label: 'Token Hub', icon: Coins },
  { id: 'errors', label: 'Debug & Erros', icon: AlertTriangle },
  { id: 'memory', label: 'Memórias', icon: Database },
  { id: 'rules', label: 'Políticas', icon: ShieldCheck },
  { id: 'agents', label: 'Agentes', icon: Cpu },
  { id: 'openclaw', label: 'Simulação 2D', icon: Gamepad2 },
  { id: 'projetos', label: 'Projetos', icon: FolderGit2 },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950 h-[calc(100vh-64px)] flex flex-col sticky top-16">
      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              activeTab === item.id 
                ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" 
                : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-zinc-800">
        <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800/50">
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-2">Status do Sistema</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs text-zinc-300 font-medium">Orquestrador Online</span>
          </div>
          <div className="mt-3 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full w-[85%] bg-emerald-500 rounded-full"></div>
          </div>
          <p className="text-[10px] text-zinc-500 mt-2">Uso de Tokens: 85% do limite</p>
        </div>
      </div>
    </aside>
  );
}
