'use client';

import React, { useState } from 'react';
import { 
  FolderGit2, 
  Code2, 
  Download, 
  Edit3, 
  Eye, 
  Search, 
  Terminal, 
  MoreVertical,
  Calendar,
  Layers
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectFile {
  id: string;
  name: string;
  type: string;
  size: string;
  content?: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'archived';
  date: string;
  files: ProjectFile[];
  agentsInvolved: string[];
}

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Sistema de Agendamento Medico',
    description: 'API e Frontend para clínica odontológica.',
    status: 'completed',
    date: '10 Fev 2026',
    agentsInvolved: ['Bot Coder', 'Bot QA', 'Bot Design'],
    files: [
      { id: 'f1', name: 'app.js', type: 'javascript', size: '12kb', content: '// Código Fonte' },
      { id: 'f2', name: 'style.css', type: 'css', size: '4kb', content: 'body { color: red; }' },
      { id: 'f3', name: 'index.html', type: 'html', size: '2kb', content: '<html><body>Olá</body></html>' },
    ]
  },
  {
    id: '2',
    name: 'Dashboard Financeiro',
    description: 'Dashboard para controle de gastos mensais.',
    status: 'active',
    date: '12 Mar 2026',
    agentsInvolved: ['Bot Coder', 'CLAWDIÃO'],
    files: [
      { id: 'f4', name: 'dashboard.tsx', type: 'typescript', size: '15kb', content: 'export default function Dashboard() {}' },
      { id: 'f5', name: 'api.ts', type: 'typescript', size: '8kb', content: 'export const getMoney = () => {}' },
    ]
  }
];

export default function Projetos() {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [viewingFile, setViewingFile] = useState<ProjectFile | null>(null);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-full p-6 gap-6 relative">
      
      {/* Left List: Projetos */}
      <div className={cn(
        "flex flex-col bg-zinc-900 rounded-2xl border border-zinc-800/80 shadow-xl overflow-hidden transition-all duration-300",
        selectedProject ? "w-1/3" : "w-full"
      )}>
        {/* Header */}
        <div className="p-5 border-b border-zinc-800/80">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2 text-zinc-100">
              <FolderGit2 className="text-emerald-500 w-6 h-6" />
              Projetos Gerados
            </h2>
            <div className="bg-emerald-950 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              {projects.length} Total
            </div>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Buscar projetos..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
            />
          </div>
        </div>

        {/* Project List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin scrollbar-thumb-zinc-700">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              onClick={() => {
                setSelectedProject(project);
                setViewingFile(null);
              }}
              className={cn(
                "group p-4 rounded-xl border transition-all cursor-pointer hover:shadow-lg",
                selectedProject?.id === project.id 
                  ? "bg-zinc-800 border-emerald-500/50 shadow-[0_4px_20px_rgba(16,185,129,0.1)]" 
                  : "bg-zinc-950 border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-900"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors truncate pr-4">{project.name}</h3>
                <span className={cn(
                  "text-[10px] uppercase font-bold px-2 py-0.5 rounded flex shrink-0 items-center justify-center",
                  project.status === 'active' ? "bg-amber-950 text-amber-500 border border-amber-500/20" :
                  project.status === 'completed' ? "bg-emerald-950 text-emerald-500 border border-emerald-500/20" :
                  "bg-zinc-800 text-zinc-400"
                )}>{project.status}</span>
              </div>
              <p className="text-xs text-zinc-400 line-clamp-2 mb-3 leading-relaxed">{project.description}</p>
              
              <div className="flex justify-between items-center text-[10px] text-zinc-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" />
                  {project.date}
                </div>
                <div className="flex items-center gap-1.5">
                  <Layers className="w-3 h-3" />
                  {project.files.length} Arquivos
                </div>
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
             <div className="text-center py-10 text-zinc-500 text-sm flex flex-col items-center">
               <FolderGit2 className="w-10 h-10 mb-3 opacity-20" />
               Nenhum projeto encontrado.
             </div>
          )}
        </div>
      </div>

      {/* Right Details Panel (Visible when selected) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 bg-zinc-900 rounded-2xl border border-zinc-800/80 shadow-xl overflow-hidden flex flex-col"
          >
            {/* Action Bar */}
            <div className="h-16 border-b border-zinc-800 bg-zinc-950/50 flex items-center justify-between px-6 shrink-0">
               <div>
                 <h2 className="text-lg font-bold text-zinc-100">{selectedProject.name}</h2>
                 <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider flex gap-2 mt-1">
                   {selectedProject.agentsInvolved.map((a, i) => (
                      <span key={i} className="bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-300">{a}</span>
                   ))}
                 </p>
               </div>
               <div className="flex items-center gap-3">
                 <button className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors flex items-center justify-center" title="Baixar Zip do Projeto">
                   <Download className="w-4 h-4" />
                 </button>
                 <button className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors flex items-center justify-center">
                   <MoreVertical className="w-4 h-4" />
                 </button>
                 <button 
                  onClick={() => { setSelectedProject(null); setViewingFile(null); }}
                  className="px-3 py-1.5 bg-zinc-800 hover:bg-rose-950 hover:text-rose-400 text-zinc-400 rounded-lg text-xs font-bold transition-colors ml-2"
                 >Fechar</button>
               </div>
            </div>

            {/* Content Area (Split between files and editor) */}
            <div className="flex-1 flex overflow-hidden">
               {/* File Tree / List */}
               <div className="w-64 border-r border-zinc-800 bg-zinc-950/30 overflow-y-auto p-4 shrink-0">
                 <h4 className="text-xs font-bold uppercase text-zinc-500 tracking-wider mb-4 flex items-center gap-2">
                   <Code2 className="w-4 h-4" /> Arquivos
                 </h4>
                 <div className="space-y-1">
                    {selectedProject.files.map(file => (
                       <button
                         key={file.id}
                         onClick={() => setViewingFile(file)}
                         className={cn(
                           "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold transition-colors group",
                           viewingFile?.id === file.id ? "bg-emerald-950 text-emerald-400 border border-emerald-500/20" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                         )}
                       >
                         <span className="flex items-center gap-2 truncate">
                           <Terminal className="w-3.5 h-3.5 opacity-50" />
                           {file.name}
                         </span>
                         <span className="text-[9px] font-normal opacity-50 group-hover:opacity-100">{file.size}</span>
                       </button>
                    ))}
                 </div>
               </div>

               {/* Editor / Viewer */}
               <div className="flex-1 bg-zinc-950 relative overflow-hidden flex flex-col">
                  {viewingFile ? (
                    <>
                      <div className="h-10 border-b border-zinc-800 flex items-center justify-between px-4 bg-zinc-900 shrink-0">
                        <span className="text-xs font-bold text-zinc-300 flex items-center gap-2">
                          <Edit3 className="w-3 h-3 text-emerald-500" />
                          Editando: <span className="text-emerald-400">{viewingFile.name}</span>
                        </span>
                        <button className="text-[10px] bg-emerald-600 hover:bg-emerald-500 text-zinc-50 px-3 py-1.5 rounded-md font-bold transition flex items-center gap-1.5">
                          SALVAR
                        </button>
                      </div>
                      <div className="flex-1 p-4 overflow-y-auto w-full relative group">
                        <textarea 
                          className="w-full h-full bg-transparent text-zinc-300 text-sm font-mono resize-none focus:outline-none placeholder-zinc-700 scrollbar-thin scrollbar-thumb-zinc-700 leading-relaxed"
                          defaultValue={viewingFile.content || `// Sem conteúdo em ${viewingFile.name}\n`}
                        />
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 p-8 space-y-4">
                      <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center shadow-inner">
                        <Eye className="w-6 h-6 opacity-50" />
                      </div>
                      <p className="text-sm">Selecione um arquivo à esquerda para visualizar e editar.</p>
                    </div>
                  )}
               </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
