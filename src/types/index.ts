export interface SystemStats {
  cpu: number;
  memory: number;
  gpu: number;
  network: number;
  threats: number;
  blocked: number;
  scanned: number;
  vulnerabilities: number;
  exploits: number;
  fps: number;
}

export interface Threat {
  id: number;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  target: string;
  port: number;
  timestamp: string;
  country: string;
  ports?: number[];
}

export interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export interface AIAnalysis {
  id: number;
  message: string;
  confidence: number;
  timestamp: string;
}

export interface TerminalOutput {
  id: number;
  command: string;
  output: string;
  timestamp: string;
}

export interface Module {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  color: string;
}

export interface MetricCardProps {
  title: string;
  value: number | string;
  unit: string;
  color: string;
  icon: React.ComponentType<any>;
  change?: number;
}

export interface ThreatCardProps {
  threat: Threat;
}