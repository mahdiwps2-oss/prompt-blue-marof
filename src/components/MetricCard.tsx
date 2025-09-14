import React from 'react';
import { MetricCardProps } from '../types';

const MetricCard: React.FC<MetricCardProps> = ({ title, value, unit, color, icon: Icon, change }) => (
  <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 group hover:scale-105 shadow-lg">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-400 text-sm">{title}</p>
        <p className={`text-2xl font-bold ${color} transition-colors duration-300`}>
          {typeof value === 'number' ? value.toLocaleString() : value}{unit}
        </p>
        {change && (
          <p className={`text-xs ${change > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {change > 0 ? '↑' : '↓'} {Math.abs(change)}%
          </p>
        )}
      </div>
      <Icon className={`w-8 h-8 ${color} group-hover:scale-110 transition-transform duration-300`} />
    </div>
  </div>
);

export default MetricCard;