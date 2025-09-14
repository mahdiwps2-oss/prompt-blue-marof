import React from 'react';
import { ShieldIcon, XIcon } from '../icons';
import { Module, SystemStats } from '../types';

interface SidebarProps {
  modules: Module[];
  activeModule: string;
  onModuleChange: (moduleId: string) => void;
  sidebarOpen: boolean;
  onSidebarToggle: () => void;
  systemStats: SystemStats;
}

const Sidebar: React.FC<SidebarProps> = ({
  modules,
  activeModule,
  onModuleChange,
  sidebarOpen,
  onSidebarToggle,
  systemStats
}) => {
  return (
    <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-80 bg-gray-900/70 backdrop-blur-xl border-r border-gray-700/50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-2xl`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
              <ShieldIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">SENTINEL AI</h2>
              <p className="text-gray-400 text-sm">Neural Penetration Platform</p>
              <p className="text-xs text-cyan-400">v3.0.1 Quantum</p>
            </div>
          </div>
          <button 
            onClick={onSidebarToggle}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <XIcon className="h-6 w-6" />
          </button>
        </div>

        <nav className="space-y-2">
          {modules.map(module => (
            <button
              key={module.id}
              onClick={() => onModuleChange(module.id)}
              className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 group ${
                activeModule === module.id
                  ? `bg-gradient-to-r ${module.color} text-white shadow-lg transform scale-105`
                  : 'text-gray-400 hover:bg-gray-800/60 hover:text-white'
              }`}
            >
              <module.icon className={`w-5 h-5 ${
                activeModule === module.id ? 'animate-pulse' : 'group-hover:scale-110'
              } transition-transform duration-300`} />
              <span className="font-medium">{module.name}</span>
              {activeModule === module.id && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>
              )}
            </button>
          ))}
        </nav>

        {/* System Status */}
        <div className="mt-8 p-4 bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700/50">
          <h3 className="text-white font-medium mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="16" height="16" x="4" y="4" rx="2"/>
              <rect width="6" height="6" x="9" y="9" rx="1"/>
              <path d="M15 2v2"/>
              <path d="M15 20v2"/>
              <path d="M2 15h2"/>
              <path d="M2 9h2"/>
              <path d="M20 15h2"/>
              <path d="M20 9h2"/>
              <path d="M9 2v2"/>
              <path d="M9 20v2"/>
            </svg>
            Quantum Core Status
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Neural Load</span>
              <span className="text-green-400 font-medium">{systemStats.cpu.toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Memory</span>
              <span className="text-blue-400 font-medium">{systemStats.memory.toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">GPU Compute</span>
              <span className="text-purple-400 font-medium">{systemStats.gpu.toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Network I/O</span>
              <span className="text-orange-400 font-medium">{systemStats.network.toFixed(0)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;