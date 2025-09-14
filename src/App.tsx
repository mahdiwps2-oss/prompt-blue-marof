import React, { useState, useEffect, useCallback } from 'react';
import { MenuIcon } from './icons';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import Scanner from './components/Scanner';
import Terminal from './components/Terminal';
import { 
  BrainIcon, 
  BotIcon, 
  RadarIcon, 
  LightningIcon, 
  NetworkIcon, 
  AlertTriangleIcon, 
  TerminalIcon 
} from './icons';
import { Module, SystemStats, Threat, Message, AIAnalysis, TerminalOutput } from './types';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Penetration Testing States
  const [threatLevel, setThreatLevel] = useState(42);
  const [scanProgress, setScanProgress] = useState(0);
  const [realTimeThreats, setRealTimeThreats] = useState<Threat[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [systemStats, setSystemStats] = useState<SystemStats>({
    cpu: 23, memory: 67, gpu: 89, network: 45, threats: 156, blocked: 1247, 
    scanned: 50000, vulnerabilities: 23, exploits: 89, fps: 60
  });
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis[]>([]);
  
  // Chat States
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: 'Sentinel AI Neural Core initialized. Advanced penetration testing capabilities online. How may I assist with your cybersecurity analysis?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Terminal States
  const [terminalOutput, setTerminalOutput] = useState<TerminalOutput[]>([]);
  const [currentCommand, setCurrentCommand] = useState('');

  const modules: Module[] = [
    { id: 'dashboard', name: 'Quantum Core', icon: BrainIcon, color: 'from-blue-500 to-purple-600' },
    { id: 'chat', name: 'AI Assistant', icon: BotIcon, color: 'from-cyan-500 to-blue-600' },
    { id: 'scanner', name: 'Neural Scan', icon: RadarIcon, color: 'from-green-500 to-blue-600' },
    { id: 'exploits', name: 'AI Arsenal', icon: LightningIcon, color: 'from-red-500 to-orange-600' },
    { id: 'network', name: 'Mesh Intel', icon: NetworkIcon, color: 'from-purple-500 to-pink-600' },
    { id: 'threats', name: 'Threat Radar', icon: AlertTriangleIcon, color: 'from-orange-500 to-red-600' },
    { id: 'terminal', name: 'Neural Terminal', icon: TerminalIcon, color: 'from-gray-500 to-gray-700' }
  ];

  // Real-time data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate realistic threat data
      const threatTypes = [
        { type: 'SQL Injection', severity: 'critical', ports: [80, 443, 8080] },
        { type: 'XSS Attack', severity: 'high', ports: [80, 443] },
        { type: 'Brute Force', severity: 'medium', ports: [22, 21, 3389] },
        { type: 'DDoS Attack', severity: 'critical', ports: [80, 443, 53] },
        { type: 'Port Scan', severity: 'low', ports: [22, 80, 443] },
        { type: 'Malware C&C', severity: 'critical', ports: [6667, 8080] },
        { type: 'Phishing', severity: 'high', ports: [80, 443] },
        { type: 'Buffer Overflow', severity: 'critical', ports: [135, 139, 445] }
      ];
      
      const threat = threatTypes[Math.floor(Math.random() * threatTypes.length)];
      const newThreat: Threat = {
        id: Date.now(),
        type: threat.type,
        severity: threat.severity as 'low' | 'medium' | 'high' | 'critical',
        source: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        target: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        port: threat.ports[Math.floor(Math.random() * threat.ports.length)],
        timestamp: new Date().toISOString(),
        country: ['US', 'CN', 'RU', 'IR', 'KP', 'BR', 'IN'][Math.floor(Math.random() * 7)]
      };
      
      setRealTimeThreats(prev => [...prev.slice(-50), newThreat]);
      
      // Update system stats
      setSystemStats(prev => ({
        ...prev,
        cpu: Math.max(0, Math.min(100, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(0, Math.min(100, prev.memory + (Math.random() - 0.5) * 5)),
        gpu: Math.max(0, Math.min(100, prev.gpu + (Math.random() - 0.5) * 8)),
        network: Math.max(0, Math.min(100, prev.network + (Math.random() - 0.5) * 15)),
        threats: prev.threats + Math.floor(Math.random() * 3),
        blocked: prev.blocked + Math.floor(Math.random() * 5),
        scanned: prev.scanned + Math.floor(Math.random() * 1000),
        vulnerabilities: prev.vulnerabilities + (Math.random() > 0.8 ? 1 : 0)
      }));
      
      setScanProgress(prev => isScanning ? Math.min(100, prev + Math.random() * 3) : prev);
      setThreatLevel(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 5)));
      
      // AI Analysis updates
      if (Math.random() > 0.7) {
        const analyses = [
          'Neural network detected anomalous traffic pattern',
          'Machine learning identified potential zero-day exploit',
          'Deep learning model flagged suspicious API calls',
          'AI classifier detected malware signature variants',
          'Quantum analysis found encrypted payload anomalies'
        ];
        
        setAiAnalysis(prev => [...prev.slice(-5), {
          id: Date.now(),
          message: analyses[Math.floor(Math.random() * analyses.length)],
          confidence: 85 + Math.random() * 15,
          timestamp: new Date().toISOString()
        }]);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [isScanning]);

  // Chat functionality
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // AI responses based on cybersecurity context
    setTimeout(() => {
      const responses = [
        `Analysis complete. Detected ${Math.floor(Math.random() * 50)} potential vulnerabilities in target network. Threat level: ${threatLevel.toFixed(0)}%`,
        `Neural network scan initiated. Processing ${systemStats.scanned.toLocaleString()} endpoints. Current system load: CPU ${systemStats.cpu.toFixed(0)}%, GPU ${systemStats.gpu.toFixed(0)}%`,
        `Advanced penetration testing protocols engaged. Identified ${systemStats.exploits} exploitable services across network infrastructure.`,
        `Quantum cryptographic analysis in progress. Blockchain security protocols validated. Zero-day detection algorithms active.`,
        `Deep learning models processing threat intelligence. Current threat vectors: SQL injection (23%), XSS (18%), brute force (31%).`
      ];

      const aiMessage: Message = {
        id: Date.now() + 1,
        type: 'ai',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Terminal functionality
  const executeCommand = useCallback((cmd: string) => {
    const commands: { [key: string]: string } = {
      'help': 'Available commands: scan, exploit, analyze, status, clear, nmap, metasploit',
      'scan': `Starting neural network scan... Found ${Math.floor(Math.random() * 20 + 10)} open ports`,
      'exploit': `Loading AI exploit modules... ${systemStats.exploits} payloads ready`,
      'analyze': `Deep learning analysis in progress... Threat level: ${threatLevel.toFixed(0)}%`,
      'status': `System: Online | Threats: ${systemStats.threats} | Blocked: ${systemStats.blocked}`,
      'nmap': 'Nmap 7.94 scan initiated... Neural enhancement active',
      'metasploit': 'MSF Console v6.3.25 - AI-Enhanced Exploitation Framework',
      'clear': 'CLEAR_TERMINAL'
    };
    
    const output = commands[cmd.toLowerCase()] || `Command '${cmd}' not recognized. Type 'help' for available commands.`;
    
    if (output === 'CLEAR_TERMINAL') {
      setTerminalOutput([]);
    } else {
      setTerminalOutput(prev => [...prev.slice(-20), {
        id: Date.now(),
        command: cmd,
        output: output,
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
  }, [systemStats, threatLevel]);

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return (
          <Dashboard
            threatLevel={threatLevel}
            scanProgress={scanProgress}
            systemStats={systemStats}
            realTimeThreats={realTimeThreats}
            aiAnalysis={aiAnalysis}
          />
        );
      case 'chat':
        return (
          <Chat
            messages={messages}
            inputValue={inputValue}
            setInputValue={setInputValue}
            isTyping={isTyping}
            onSendMessage={handleSendMessage}
            onKeyPress={handleKeyPress}
          />
        );
      case 'scanner':
        return (
          <Scanner
            isScanning={isScanning}
            scanProgress={scanProgress}
            onScanToggle={() => setIsScanning(!isScanning)}
          />
        );
      case 'terminal':
        return (
          <Terminal
            terminalOutput={terminalOutput}
            currentCommand={currentCommand}
            setCurrentCommand={setCurrentCommand}
            onExecuteCommand={executeCommand}
          />
        );
      default:
        return (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Module Under Development</h2>
              <p className="text-gray-400">This module is currently being enhanced with advanced AI capabilities.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-purple-950 relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/5 via-transparent to-purple-900/5 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-px bg-blue-400 animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="relative flex">
        {/* Sidebar */}
        <Sidebar
          modules={modules}
          activeModule={activeModule}
          onModuleChange={setActiveModule}
          sidebarOpen={sidebarOpen}
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          systemStats={systemStats}
        />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between p-4 bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-400 hover:text-white"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
            <h1 className="text-white font-bold">SENTINEL AI</h1>
            <div className="w-6"></div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {renderActiveModule()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;