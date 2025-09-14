import React from 'react';
import { ThreatCardProps } from '../types';

const ThreatCard: React.FC<ThreatCardProps> = ({ threat }) => (
  <div className={`p-3 rounded-lg border-l-4 mb-2 backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
    threat.severity === 'critical' ? 'bg-red-950/80 border-red-400' :
    threat.severity === 'high' ? 'bg-orange-950/80 border-orange-400' :
    'bg-yellow-950/80 border-yellow-400'
  } shadow-lg`}>
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <div className={`w-2 h-2 rounded-full animate-pulse ${
          threat.severity === 'critical' ? 'bg-red-400' :
          threat.severity === 'high' ? 'bg-orange-400' : 'bg-yellow-400'
        }`}></div>
        <span className="text-white font-medium">{threat.type}</span>
        <span className="text-xs bg-gray-700 px-2 py-1 rounded">{threat.country}</span>
      </div>
      <span className="text-xs text-gray-400">
        {new Date(threat.timestamp).toLocaleTimeString()}
      </span>
    </div>
    <div className="text-sm text-gray-300 mt-1">
      {threat.source} → {threat.target}:{threat.port}
    </div>
  </div>
);

export default ThreatCard;