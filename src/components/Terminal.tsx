import React from 'react';
import { TerminalOutput } from '../types';

interface TerminalProps {
  terminalOutput: TerminalOutput[];
  currentCommand: string;
  setCurrentCommand: (command: string) => void;
  onExecuteCommand: (command: string) => void;
}

const Terminal: React.FC<TerminalProps> = ({
  terminalOutput,
  currentCommand,
  setCurrentCommand,
  onExecuteCommand
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentCommand.trim()) {
      onExecuteCommand(currentCommand);
      setCurrentCommand('');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-400 to-green-600 bg-clip-text text-transparent">
        AI Neural Terminal
      </h2>

      <div className="bg-black/90 backdrop-blur-sm rounded-xl p-6 border border-green-500/30 shadow-xl font-mono">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-green-500/20">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-green-400 ml-4">sentinel@quantum-core:~$</span>
          </div>
          <button 
            onClick={() => onExecuteCommand('clear')}
            className="text-gray-400 hover:text-green-400 text-sm"
          >
            Clear Terminal
          </button>
        </div>
        
        <div className="h-96 overflow-y-auto space-y-1 text-sm">
          <div className="text-green-400">
            Sentinel AI Web Neural Terminal v3.0.1<br/>
            Quantum Core Initialized | Neural Networks: Online<br/>
            Type 'help' for available commands.<br/>
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          </div>
          
          {terminalOutput.map(output => (
            <div key={output.id} className="space-y-1">
              <div className="text-blue-400">
                <span className="text-green-400">sentinel@quantum-core:~$</span> {output.command}
              </div>
              <div className="text-gray-300 pl-4">
                {output.output}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-green-500/20">
          <span className="text-green-400">sentinel@quantum-core:~$</span>
          <input
            type="text"
            value={currentCommand}
            onChange={(e) => setCurrentCommand(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent text-green-400 outline-none"
            placeholder="Enter command..."
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};

export default Terminal;