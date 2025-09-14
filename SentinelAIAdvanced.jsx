import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';

// SVG Icon components
const ShieldIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
  </svg>
);

const LightningIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TargetIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

const EyeIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const BrainIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>
  </svg>
);

const NetworkIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="16" y="16" width="6" height="6" rx="1"/>
    <rect x="2" y="16" width="6" height="6" rx="1"/>
    <rect x="9" y="2" width="6" height="6" rx="1"/>
    <path d="m5 16 0-4 5-5"/>
    <path d="m20 16 0-4-5-5"/>
  </svg>
);

const TerminalIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5"/>
    <line x1="12" x2="20" y1="19" y2="19"/>
  </svg>
);

const AlertTriangleIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
    <path d="M12 9v4"/>
    <path d="m12 17 .01 0"/>
  </svg>
);

const ActivityIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

const CpuIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
);

const GaugeIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4"/>
    <path d="M3.34 19a10 10 0 1 1 17.32 0"/>
  </svg>
);

const RadarIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/>
    <path d="M4 6h.01"/>
    <path d="M2.29 9.75A10 10 0 0 0 21.71 14.25"/>
    <circle cx="12" cy="12" r="10"/>
    <path d="m15 9-6 6"/>
    <path d="m9 9 6 6"/>
  </svg>
);

const PlayIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

const PauseIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="4" height="16" x="6" y="4"/>
    <rect width="4" height="16" x="14" y="4"/>
  </svg>
);

const FlameIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
  </svg>
);

const BotIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8V4H8"/>
    <rect width="16" height="12" x="4" y="8" rx="2"/>
    <path d="M2 14h2"/>
    <path d="M20 14h2"/>
    <path d="M15 13v2"/>
    <path d="M9 13v2"/>
  </svg>
);

const RocketIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
  </svg>
);

const SkullIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="12" r="1"/>
    <circle cx="15" cy="12" r="1"/>
    <path d="M8 20v2h8v-2"/>
    <path d="m12.5 17-.5-1-.5 1h1z"/>
    <path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/>
  </svg>
);

const SendIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.912 12H4L2.023 4.135A.662.662 0 0 1 2 3.995c-.022-.721.772-1.221 1.46-.891L22 12 3.46 20.896c-.688.33-1.482-.17-1.46-.891a.662.662 0 0 1 .023-.14L4 12.005h5.912Z"/>
  </svg>
);

const MenuIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="6" y2="6"/>
    <line x1="4" x2="20" y1="12" y2="12"/>
    <line x1="4" x2="20" y1="18" y2="18"/>
  </svg>
);

const XIcon = ({ className = '', ...props }) => (
  <svg className={className} {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m18 6-12 12"/>
    <path d="m6 6 12 12"/>
  </svg>
);

// Reveal-on-scroll helpers for soft entrance animations
const useReveal = () => {
  const elementRef = useRef(null);
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsShown(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { elementRef, isShown };
};

const Reveal = ({ children, className = '' }) => {
  const { elementRef, isShown } = useReveal();
  return (
    <div
      ref={elementRef}
      className={`${className} transform transition-all duration-700 ease-out ${
        isShown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      {children}
    </div>
  );
};

const SentinelAIAdvanced = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Penetration Testing States
  const [threatLevel, setThreatLevel] = useState(42);
  const [scanProgress, setScanProgress] = useState(0);
  const [realTimeThreats, setRealTimeThreats] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [systemStats, setSystemStats] = useState({
    cpu: 23,
    memory: 67,
    gpu: 89,
    network: 45,
    threats: 156,
    blocked: 1247,
    scanned: 50000,
    vulnerabilities: 23,
    exploits: 89,
    fps: 60
  });
  const [aiAnalysis, setAiAnalysis] = useState([]);

  // Chat States
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content:
        'Sentinel AI Neural Core initialized. Advanced penetration testing capabilities online. How may I assist with your cybersecurity analysis?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Terminal States
  const [terminalOutput, setTerminalOutput] = useState([]);
  const [currentCommand, setCurrentCommand] = useState('');

  const threatVisualizationRef = useRef(null);
  const backgroundRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Real-time data simulation
  useEffect(() => {
    const interval = setInterval(() => {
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
      const newThreat = {
        id: Date.now(),
        ...threat,
        source: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(
          Math.random() * 255
        )}.${Math.floor(Math.random() * 255)}`,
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

      setScanProgress(prev => (isScanning ? Math.min(100, prev + Math.random() * 3) : prev));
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

        setAiAnalysis(prev => [
          ...prev.slice(-5),
          {
            id: Date.now(),
            message: analyses[Math.floor(Math.random() * analyses.length)],
            confidence: 85 + Math.random() * 15,
            timestamp: new Date().toISOString()
          }
        ]);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [isScanning]);

  // 3D Visualization Effect
  useEffect(() => {
    if (!threatVisualizationRef.current) return;

    const container = threatVisualizationRef.current;
    const containerWidth = 400;
    const containerHeight = 300;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a0f, 1, 100);

    const camera = new THREE.PerspectiveCamera(75, containerWidth / containerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(containerWidth, containerHeight);
    container.appendChild(renderer.domElement);

    const nodes = [];
    const connections = [];

    for (let i = 0; i < 12; i++) {
      const geometry = new THREE.OctahedronGeometry(0.8, 2);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(0.6 + i * 0.05, 0.8, 0.5),
        transparent: true,
        opacity: 0.9
      });

      const node = new THREE.Mesh(geometry, material);
      const angle = (i / 12) * Math.PI * 2;
      const radius = 8 + Math.sin(i * 0.5) * 3;

      node.position.set(Math.cos(angle) * radius, Math.sin(i * 0.3) * 4, Math.sin(angle) * radius);

      nodes.push(node);
      scene.add(node);
    }

    nodes.forEach((node, i) => {
      const next = nodes[(i + 1) % nodes.length];
      const points = [node.position, next.position];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.4 });
      const line = new THREE.Line(geometry, material);
      connections.push(line);
      scene.add(line);
    });

    camera.position.set(15, 15, 15);
    camera.lookAt(0, 0, 0);

    let time = 0;
    let animationFrameId = 0;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      time += 0.01;

      nodes.forEach((node, index) => {
        node.rotation.x += 0.005;
        node.rotation.y += 0.008;
        const pulse = 1 + Math.sin(time * 3 + index) * 0.1;
        node.scale.setScalar(pulse);

        const threatIntensity = Math.sin(time * 2 + index) * 0.3 + 0.7;
        const color = new THREE.Color().setHSL((1 - threatIntensity) * 0.3, 0.8, 0.5 + threatIntensity * 0.3);
        node.material.color = color;
      });

      camera.position.x = Math.cos(time * 0.1) * 20;
      camera.position.z = Math.sin(time * 0.1) * 20;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, [threatLevel]);

  // Global background starfield for a cinematic feel
  useEffect(() => {
    if (!backgroundRef.current) return;
    const container = backgroundRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 60;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1200;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const radius = 100 * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0x66ccff, size: 0.6, sizeAttenuation: true, transparent: true, opacity: 0.6 });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    let frame = 0;
    const animate = () => {
      frame++;
      stars.rotation.y += 0.0008;
      stars.rotation.x += 0.0004;
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    let animationId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const { clientWidth, clientHeight } = container;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  // Chat helpers
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', content: inputValue, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const responses = [
        `Analysis complete. Detected ${Math.floor(Math.random() * 50)} potential vulnerabilities in target network. Threat level: ${threatLevel.toFixed(0)}%`,
        `Neural network scan initiated. Processing ${systemStats.scanned.toLocaleString()} endpoints. Current system load: CPU ${systemStats.cpu.toFixed(0)}%, GPU ${systemStats.gpu.toFixed(0)}%`,
        `Advanced penetration testing protocols engaged. Identified ${systemStats.exploits} exploitable services across network infrastructure.`,
        'Quantum cryptographic analysis in progress. Blockchain security protocols validated. Zero-day detection algorithms active.',
        'Deep learning models processing threat intelligence. Current threat vectors: SQL injection (23%), XSS (18%), brute force (31%).'
      ];

      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Terminal functionality
  const executeCommand = useCallback(
    cmd => {
      const commands = {
        help: 'Available commands: scan, exploit, analyze, status, clear, nmap, metasploit',
        scan: `Starting neural network scan... Found ${Math.floor(Math.random() * 20 + 10)} open ports`,
        exploit: `Loading AI exploit modules... ${systemStats.exploits} payloads ready`,
        analyze: `Deep learning analysis in progress... Threat level: ${threatLevel.toFixed(0)}%`,
        status: `System: Online | Threats: ${systemStats.threats} | Blocked: ${systemStats.blocked}`,
        nmap: 'Nmap 7.94 scan initiated... Neural enhancement active',
        metasploit: 'MSF Console v6.3.25 - AI-Enhanced Exploitation Framework',
        clear: 'CLEAR_TERMINAL'
      };

      const output = commands[cmd.toLowerCase()] || `Command '${cmd}' not recognized. Type 'help' for available commands.`;

      if (output === 'CLEAR_TERMINAL') {
        setTerminalOutput([]);
      } else {
        setTerminalOutput(prev => [
          ...prev.slice(-20),
          { id: Date.now(), command: cmd, output, timestamp: new Date().toLocaleTimeString() }
        ]);
      }
    },
    [systemStats, threatLevel]
  );

  const modules = [
    { id: 'dashboard', name: 'Quantum Core', icon: BrainIcon, color: 'from-blue-500 to-purple-600' },
    { id: 'chat', name: 'AI Assistant', icon: BotIcon, color: 'from-cyan-500 to-blue-600' },
    { id: 'scanner', name: 'Neural Scan', icon: RadarIcon, color: 'from-green-500 to-blue-600' },
    { id: 'exploits', name: 'AI Arsenal', icon: LightningIcon, color: 'from-red-500 to-orange-600' },
    { id: 'network', name: 'Mesh Intel', icon: NetworkIcon, color: 'from-purple-500 to-pink-600' },
    { id: 'threats', name: 'Threat Radar', icon: AlertTriangleIcon, color: 'from-orange-500 to-red-600' },
    { id: 'terminal', name: 'Neural Terminal', icon: TerminalIcon, color: 'from-gray-500 to-gray-700' }
  ];

  const ThreatCard = ({ threat }) => (
    <div
      className={`p-3 rounded-lg border-l-4 mb-2 backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
        threat.severity === 'critical'
          ? 'bg-red-950/80 border-red-400'
          : threat.severity === 'high'
          ? 'bg-orange-950/80 border-orange-400'
          : 'bg-yellow-950/80 border-yellow-400'
      } shadow-lg`}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div
            className={`w-2 h-2 rounded-full animate-pulse ${
              threat.severity === 'critical' ? 'bg-red-400' : threat.severity === 'high' ? 'bg-orange-400' : 'bg-yellow-400'
            }`}
          ></div>
          <span className="text-white font-medium">{threat.type}</span>
          <span className="text-xs bg-gray-700 px-2 py-1 rounded">{threat.country}</span>
        </div>
        <span className="text-xs text-gray-400">{new Date(threat.timestamp).toLocaleTimeString()}</span>
      </div>
      <div className="text-sm text-gray-300 mt-1">
        {threat.source} → {threat.target}:{threat.port}
      </div>
    </div>
  );

  const MetricCard = ({ title, value, unit, color, icon: Icon, change }) => {
    const cardRef = useRef(null);
    const [transformStyle, setTransformStyle] = useState('');

    const handleMouseMove = e => {
      const element = cardRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 14;
      const rotateX = (0.5 - y) * 14;
      setTransformStyle(`perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`);
    };

    const handleLeave = () => setTransformStyle('');

    return (
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleLeave}
        className="relative bg-gray-900/80 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50 transition-all duration-300 group shadow-xl"
        style={{ transform: transformStyle, boxShadow: '0 10px 30px rgba(0, 200, 255, 0.08)' }}
      >
        <div className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(120deg, rgba(34,211,238,.25), rgba(99,102,241,.25), rgba(236,72,153,.25))' }} />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">{title}</p>
            <p className={`text-2xl font-bold ${color} transition-colors duration-300 filter drop-shadow-[0_0_6px_rgba(56,189,248,0.25)]`}>
              {typeof value === 'number' ? value.toLocaleString() : value}
              {unit}
            </p>
            {change !== undefined && (
              <p className={`text-xs ${change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {change > 0 ? '↑' : '↓'} {Math.abs(change)}%
              </p>
            )}
          </div>
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
            <Icon className={`relative w-8 h-8 ${color} transition-transform duration-300 group-hover:scale-110`} />
          </div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <Reveal className="text-center mb-8 relative">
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
      </Reveal>

      <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard title="Threat Level" value={threatLevel.toFixed(0)} unit="%" color="text-red-400" icon={FlameIcon} change={-2.3} />
        <MetricCard title="Active Scans" value={scanProgress.toFixed(0)} unit="%" color="text-blue-400" icon={ActivityIcon} change={5.7} />
        <MetricCard title="Neural Nodes" value={systemStats.scanned} unit="" color="text-green-400" icon={BrainIcon} change={12.4} />
        <MetricCard title="Blocked Attacks" value={systemStats.blocked} unit="" color="text-purple-400" icon={ShieldIcon} change={8.9} />
      </Reveal>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Reveal className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <TargetIcon className="w-5 h-5 mr-2 text-cyan-400" />
              Quantum Neural Network Matrix
            </h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 bg-blue-600/80 text-white text-sm rounded hover:bg-blue-700 transition-colors">3D View</button>
            </div>
          </div>
          <div ref={threatVisualizationRef} className="w-full h-80 rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 to-blue-900/20"></div>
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
        </Reveal>

        <Reveal className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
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
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Reveal className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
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
                  <div className={`h-2 ${stat.color} rounded-full transition-all duration-500`} style={{ width: `${stat.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <BotIcon className="w-5 h-5 mr-2 text-green-400" />
            AI Neural Analysis
          </h3>
          <div className="space-y-3 h-64 overflow-y-auto">
            {aiAnalysis.slice(-5).reverse().map(analysis => (
              <div key={analysis.id} className="p-3 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg border border-blue-500/20">
                <div className="text-sm text-white">{analysis.message}</div>
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-green-400">Confidence: {analysis.confidence.toFixed(1)}%</span>
                  <span className="text-xs text-gray-400">{new Date(analysis.timestamp).toLocaleTimeString()}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );

  const renderChat = () => (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map(message => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-3xl ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
              <div className={`flex items-start space-x-3 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.type === 'user' ? 'bg-blue-600' : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                  }`}
                >
                  {message.type === 'user' ? <span className="text-sm font-bold">U</span> : <ShieldIcon className="h-4 w-4" />}
                </div>
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-100 border border-gray-700'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className="text-xs mt-2 opacity-60">{message.timestamp.toLocaleTimeString()}</p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="max-w-3xl">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                  <ShieldIcon className="h-4 w-4" />
                </div>
                <div className="bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-700 p-6">
        <div className="flex items-end space-x-4">
          <div className="flex-1">
            <div className="relative">
              <textarea
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask Sentinel AI about cybersecurity analysis..."
                className="w-full bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 pr-12 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                rows="1"
                style={{ minHeight: '48px', maxHeight: '120px' }}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="absolute right-2 bottom-2 w-8 h-8 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg flex items-center justify-center transition-colors"
              >
                <SendIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderScanner = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">Neural Scanner Engine</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsScanning(!isScanning)}
            className={`px-6 py-2 rounded-lg transition-all duration-300 ${
              isScanning ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white'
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
              <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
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
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      result.status === 'open'
                        ? 'bg-green-900 text-green-400'
                        : result.status === 'filtered'
                        ? 'bg-yellow-900 text-yellow-400'
                        : 'bg-red-900 text-red-400'
                    }`}
                  >
                    {result.status.toUpperCase()}
                  </span>
                  <div
                    className={`text-xs mt-1 ${
                      result.risk === 'critical'
                        ? 'text-red-400'
                        : result.risk === 'high'
                        ? 'text-orange-400'
                        : result.risk === 'medium'
                        ? 'text-yellow-400'
                        : 'text-green-400'
                    }`}
                  >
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

  const renderTerminal = () => (
    <div className="space-y-6">
      <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-400 to-green-600 bg-clip-text text-transparent">AI Neural Terminal</h2>

      <div className="bg-black/90 backdrop-blur-sm rounded-xl p-6 border border-green-500/30 shadow-xl font-mono">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-green-500/20">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-green-400 ml-4">sentinel@quantum-core:~$</span>
          </div>
          <button onClick={() => executeCommand('clear')} className="text-gray-400 hover:text-green-400 text-sm">
            Clear Terminal
          </button>
        </div>

        <div className="h-96 overflow-y-auto space-y-1 text-sm">
          <div className="text-green-400">
            Sentinel AI Web Neural Terminal v3.0.1
            <br />
            Quantum Core Initialized | Neural Networks: Online
            <br />
            Type 'help' for available commands.
            <br />
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          </div>

          {terminalOutput.map(output => (
            <div key={output.id} className="space-y-1">
              <div className="text-blue-400">
                <span className="text-green-400">sentinel@quantum-core:~$</span> {output.command}
              </div>
              <div className="text-gray-300 pl-4">{output.output}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-green-500/20">
          <span className="text-green-400">sentinel@quantum-core:~$</span>
          <input
            type="text"
            value={currentCommand}
            onChange={e => setCurrentCommand(e.target.value)}
            onKeyPress={e => {
              if (e.key === 'Enter' && currentCommand.trim()) {
                executeCommand(currentCommand);
                setCurrentCommand('');
              }
            }}
            className="flex-1 bg-transparent text-green-400 outline-none"
            placeholder="Enter command..."
            autoFocus
          />
        </div>
      </div>
    </div>
  );

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return renderDashboard();
      case 'chat':
        return renderChat();
      case 'scanner':
        return renderScanner();
      case 'terminal':
        return renderTerminal();
      case 'exploits':
      case 'network':
      case 'threats':
      default:
        return (
          <div className="p-6 text-gray-300">
            <h3 className="text-xl font-semibold mb-2">Module Coming Soon</h3>
            <p>We're preparing advanced capabilities for this module.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-purple-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div ref={backgroundRef} className="absolute inset-0 pointer-events-none" />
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
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '3px 3px' }}
        />
      </div>

      <div className="relative flex">
        {/* Sidebar */}
        <div
          className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-80 bg-gray-900/70 backdrop-blur-xl border-r border-gray-700/50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-2xl`}
        >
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
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
                <XIcon className="h-6 w-6" />
              </button>
            </div>

            <nav className="space-y-2">
              {modules.map(module => (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 group ${
                    activeModule === module.id
                      ? `bg-gradient-to-r ${module.color} text-white shadow-lg transform scale-105`
                      : 'text-gray-400 hover:bg-gray-800/60 hover:text-white'
                  }`}
                >
                  <module.icon
                    className={`w-5 h-5 ${activeModule === module.id ? 'animate-pulse' : 'group-hover:scale-110'} transition-transform duration-300`}
                  />
                  <span className="font-medium">{module.name}</span>
                  {activeModule === module.id && <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></div>}
                </button>
              ))}
            </nav>

            <div className="mt-8 p-4 bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-700/50">
              <h3 className="text-white font-medium mb-3 flex items-center">
                <CpuIcon className="w-4 h-4 mr-2 text-blue-400" />
                Quantum Core Status
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Neural Load</span>
                  <span className="text-green-400 font-medium">{systemStats.cpu.toFixed(0)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Memory</span>
                  <span className="text-green-400 font-medium">{systemStats.memory.toFixed(0)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">GPU Compute</span>
                  <span className="text-green-400 font-medium">{systemStats.gpu.toFixed(0)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Network I/O</span>
                  <span className="text-green-400 font-medium">{systemStats.network.toFixed(0)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 ml-0 lg:ml-80 p-6">
          <div className="flex lg:hidden mb-4">
            <button onClick={() => setSidebarOpen(true)} className="text-gray-300 hover:text-white inline-flex items-center space-x-2">
              <MenuIcon className="w-6 h-6" />
              <span>Open Menu</span>
            </button>
          </div>
          {renderModule()}
        </div>
      </div>
    </div>
  );
};

export default SentinelAIAdvanced;

