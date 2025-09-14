import React from 'react';
import { TargetIcon, EyeIcon, GaugeIcon, BotIcon, FlameIcon, ActivityIcon, BrainIcon, ShieldIcon } from '../icons';
import MetricCard from './MetricCard';
import ThreatCard from './ThreatCard';
import ThreatVisualization from './ThreatVisualization';
import { SystemStats, Threat, AIAnalysis } from '../types';

interface DashboardProps {
  threatLevel: number;
  scanProgress: number;
  systemStats: SystemStats;
  realTimeThreats: Threat[];
  aiAnalysis: AIAnalysis[];
}

const Dashboard: React.FC<DashboardProps> = ({
  threatLevel,
  scanProgress,
  systemStats,
  realTimeThreats,
  aiAnalysis
}) => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-3xl blur-xl"></div>
        <div className="relative">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4 animate-pulse">
            SENTINEL AI WEB
          </h1>
          <p className="text-xl text-gray-300 mb-4">Advanced Quantum Neural Penetration Testing Platform</p>
          <div className="flex justify-center space-x-4">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-900/50 to-green-800/50 px-4 py-2 rounded-full backdrop-blur-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm">Quantum Core Online</span>
            </div>
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-900/50 to-blue-800/50 px-4 py-2 rounded-full backdrop-blur-sm">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-400 text-sm">Neural Networks Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard title="Threat Level" value={threatLevel.toFixed(0)} unit="%" color="text-red-400" icon={FlameIcon} change={-2.3} />
        <MetricCard title="Active Scans" value={scanProgress.toFixed(0)} unit="%" color="text-blue-400" icon={ActivityIcon} change={5.7} />
        <MetricCard title="Neural Nodes" value={systemStats.scanned} unit="" color="text-green-400" icon={BrainIcon} change={12.4} />
        <MetricCard title="Blocked Attacks" value={systemStats.blocked} unit="" color="text-purple-400" icon={ShieldIcon} change={8.9} />
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* 3D Network Visualization */}
        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <TargetIcon className="w-5 h-5 mr-2 text-cyan-400" />
              Quantum Neural Network Matrix
            </h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 bg-blue-600/80 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                3D View
              </button>
            </div>
          </div>
          <ThreatVisualization threatLevel={threatLevel} />
          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-cyan-400 font-bold">32</div>
              <div className="text-gray-400">Active Nodes</div>
            </div>
            <div className="text-center">
              <div className="text-green-400 font-bold">99.7%</div>
              <div className="text-gray-400">AI Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-purple-400 font-bold">{systemStats.fps}</div>
              <div className="text-gray-400">FPS</div>
            </div>
          </div>
        </div>

        {/* Real-time Threat Intelligence */}
        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <EyeIcon className="w-5 h-5 mr-2 text-red-400" />
              Live Threat Feed
            </h3>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-red-400">LIVE</span>
            </div>
          </div>
          <div className="h-80 overflow-y-auto space-y-2">
            {realTimeThreats.slice(-10).reverse().map(threat => (
              <ThreatCard key={threat.id} threat={threat} />
            ))}
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <GaugeIcon className="w-5 h-5 mr-2 text-blue-400" />
            Quantum System Monitor
          </h3>
          <div className="space-y-4">
            {[
              { name: 'CPU Usage', value: systemStats.cpu, color: 'bg-blue-500' },
              { name: 'Memory', value: systemStats.memory, color: 'bg-green-500' },
              { name: 'GPU Compute', value: systemStats.gpu, color: 'bg-purple-500' },
              { name: 'Network I/O', value: systemStats.network, color: 'bg-orange-500' }
            ].map(stat => (
              <div key={stat.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">{stat.name}</span>
                  <span className="text-white font-medium">{stat.value.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-2 ${stat.color} rounded-full transition-all duration-500`}
                    style={{ width: `${stat.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <BotIcon className="w-5 h-5 mr-2 text-green-400" />
            AI Neural Analysis
          </h3>
          <div className="space-y-3 h-64 overflow-y-auto">
            {aiAnalysis.slice(-5).reverse().map(analysis => (
              <div key={analysis.id} className="p-3 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg border border-blue-500/20">
                <div className="text-sm text-white">{analysis.message}</div>
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-green-400">
                    Confidence: {analysis.confidence.toFixed(1)}%
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(analysis.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;