'use client';

import React, { useState } from 'react';
import DashboardHeader from '@/components/DashboardHeader';
import Sidebar from '@/components/Sidebar';
import { motion, AnimatePresence } from 'motion/react';

import Overview from '@/components/Overview';
import NetworkMap from '@/components/NetworkMap';
import Missions from '@/components/Missions';
import Logs from '@/components/Logs';
import TokenHub from '@/components/TokenHub';
import Errors from '@/components/Errors';
import Memory from '@/components/Memory';
import Rules from '@/components/Rules';
import Agents from '@/components/Agents';
import OpenClaw2D from '@/components/OpenClaw2D';
import Projetos from '@/components/Projetos';

// Placeholder components for other tabs
// (All tabs are now implemented)

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <Overview />;
      case 'network': return <NetworkMap />;
      case 'missions': return <Missions />;
      case 'logs': return <Logs />;
      case 'tokens': return <TokenHub />;
      case 'errors': return <Errors />;
      case 'memory': return <Memory />;
      case 'rules': return <Rules />;
      case 'agents': return <Agents />;
      case 'openclaw': return <OpenClaw2D />;
      case 'projetos': return <Projetos />;
      default: return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <DashboardHeader />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
