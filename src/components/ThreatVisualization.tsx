import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreatVisualizationProps {
  threatLevel: number;
}

const ThreatVisualization: React.FC<ThreatVisualizationProps> = ({ threatLevel }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a0f, 1, 100);
    
    const camera = new THREE.PerspectiveCamera(75, 400 / 300, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(400, 300);
    containerRef.current.appendChild(renderer.domElement);

    // Create network nodes
    const nodes: THREE.Mesh[] = [];
    const connections: THREE.Line[] = [];
    
    // Server nodes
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
      
      node.position.set(
        Math.cos(angle) * radius,
        Math.sin(i * 0.3) * 4,
        Math.sin(angle) * radius
      );
      
      nodes.push(node);
      scene.add(node);
    }

    // Create connections
    nodes.forEach((node, i) => {
      const next = nodes[(i + 1) % nodes.length];
      const points = [node.position, next.position];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 0.4
      });
      
      const line = new THREE.Line(geometry, material);
      connections.push(line);
      scene.add(line);
    });

    camera.position.set(15, 15, 15);
    camera.lookAt(0, 0, 0);

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;
      
      // Animate nodes
      nodes.forEach((node, index) => {
        node.rotation.x += 0.005;
        node.rotation.y += 0.008;
        
        const pulse = 1 + Math.sin(time * 3 + index) * 0.1;
        node.scale.setScalar(pulse);
        
        // Threat-based coloring
        const threatIntensity = Math.sin(time * 2 + index) * 0.3 + 0.7;
        const color = new THREE.Color().setHSL(
          (1 - threatIntensity) * 0.3,
          0.8,
          0.5 + threatIntensity * 0.3
        );
        if (node.material instanceof THREE.MeshBasicMaterial) {
          node.material.color = color;
        }
      });

      // Camera orbit
      camera.position.x = Math.cos(time * 0.1) * 20;
      camera.position.z = Math.sin(time * 0.1) * 20;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [threatLevel]);

  return (
    <div ref={containerRef} className="w-full h-80 rounded-lg overflow-hidden bg-gradient-to-br from-gray-900 to-blue-900/20"></div>
  );
};

export default ThreatVisualization;