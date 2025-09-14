import React from 'react';
import { RadarIcon, PlayIcon, PauseIcon } from '../icons';

interface ScannerProps {
  isScanning: boolean;
  scanProgress: number;
  onScanToggle: () => void;
}

const Scanner: React.FC<ScannerProps> = ({
  isScanning,
  scanProgress,
  onScanToggle
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
          Neural Scanner Engine
        </h2>
        <div className="flex space-x-2">
          <button 
            onClick={onScanToggle}
            className={`px-6 py-2 rounded-lg transition-all duration-300 ${
              isScanning 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white'
            }`}
          >
            {isScanning ? <PauseIcon className="w-4 h-4 inline mr-2" /> : <PlayIcon className="w-4 h-4 inline mr-2" />}
            {isScanning ? 'Stop Scan' : 'Start Scan'}
          </button>
        </div>
      </div>
      
      <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
        <h3 className="text-xl text-white mb-4 flex items-center">
          <RadarIcon className="w-5 h-5 mr-2 text-green-400" />
          AI-Powered Target Scanner
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Target IP/Domain (e.g., 192.168.1.1)"
              className="bg-gray-800/80 text-white p-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
            />
            <input
              type="text"
              placeholder="Port Range (e.g., 1-1000)"
              className="bg-gray-800/80 text-white p-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select className="bg-gray-800/80 text-white p-3 rounded-lg border border-gray-600 focus:border-blue-500">
              <option>Neural Deep Scan</option>
              <option>Quantum Fast Scan</option>
              <option>AI Stealth Scan</option>
              <option>Machine Learning Scan</option>
            </select>
            
            <select className="bg-gray-800/80 text-white p-3 rounded-lg border border-gray-600 focus:border-blue-500">
              <option>All Ports (1-65535)</option>
              <option>Common Ports (Top 1000)</option>
              <option>Web Ports (80,443,8080...)</option>
              <option>Custom Range</option>
            </select>

            <select className="bg-gray-800/80 text-white p-3 rounded-lg border border-gray-600 focus:border-blue-500">
              <option>Normal Intensity</option>
              <option>High Performance</option>
              <option>Maximum Aggression</option>
              <option>Stealth Mode</option>
            </select>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Neural Analysis Progress</span>
              <span className="text-blue-400 font-mono">{scanProgress.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Live Results</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {[
              { port: 22, service: 'SSH', status: 'open', risk: 'medium' },
              { port: 80, service: 'HTTP', status: 'open', risk: 'low' },
              { port: 443, service: 'HTTPS', status: 'open', risk: 'low' },
              { port: 8080, service: 'HTTP-Proxy', status: 'open', risk: 'high' },
              { port: 3389, service: 'RDP', status: 'filtered', risk: 'high' },
              { port: 21, service: 'FTP', status: 'closed', risk: 'low' },
              { port: 23, service: 'Telnet', status: 'open', risk: 'critical' },
              { port: 25, service: 'SMTP', status: 'open', risk: 'medium' }
            ].map(result => (
              <div key={result.port} className="flex justify-between items-center p-3 bg-gray-800/60 rounded-lg">
                <div>
                  <span className="text-white font-medium">Port {result.port}</span>
                  <div className="text-sm text-gray-400">{result.service}</div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    result.status === 'open' ? 'bg-green-900 text-green-400' :
                    result.status === 'filtered' ? 'bg-yellow-900 text-yellow-400' :
                    'bg-red-900 text-red-400'
                  }`}>
                    {result.status.toUpperCase()}
                  </span>
                  <div className={`text-xs mt-1 ${
                    result.risk === 'critical' ? 'text-red-400' :
                    result.risk === 'high' ? 'text-orange-400' :
                    result.risk === 'medium' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {result.risk} risk
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4">AI Analysis</h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-blue-900 rounded-lg border-l-4 border-blue-500">
              <div className="text-blue-400 font-medium">Neural Detection</div>
              <div className="text-gray-300">Web server fingerprinted as Apache/2.4.41</div>
            </div>
            <div className="p-3 bg-yellow-900 rounded-lg border-l-4 border-yellow-500">
              <div className="text-yellow-400 font-medium">Anomaly Alert</div>
              <div className="text-gray-300">Unusual response patterns detected on port 8080</div>
            </div>
            <div className="p-3 bg-red-900 rounded-lg border-l-4 border-red-500">
              <div className="text-red-400 font-medium">Critical Risk</div>
              <div className="text-gray-300">Telnet service exposed - immediate action required</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;