import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { Eye, RotateCcw, Sparkles } from 'lucide-react';
import { useTelemetry } from '../context/TelemetryContext';

export const UAV3DModel: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { telemetry, activeSubsystemHighlight, setActiveSubsystemHighlight } = useTelemetry();
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);

  // References for Three.js objects to animate
  const propRef1 = useRef<THREE.Mesh | null>(null);
  const propRef2 = useRef<THREE.Mesh | null>(null);
  const engineRef = useRef<THREE.Mesh | null>(null);
  const batteryRef = useRef<THREE.Mesh | null>(null);
  const generatorRef = useRef<THREE.Mesh | null>(null);
  const motorRef1 = useRef<THREE.Mesh | null>(null);
  const motorRef2 = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080b10, 0.03);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 5, 12);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f0ff, 1.2);
    dirLight.position.set(10, 20, 15);
    scene.add(dirLight);

    const backLight = new THREE.DirectionalLight(0x3b82f6, 0.8);
    backLight.position.set(-10, -10, -10);
    scene.add(backLight);

    const pointLightEngine = new THREE.PointLight(0xff6600, 2, 10);
    pointLightEngine.position.set(0, 0, -1.2);
    scene.add(pointLightEngine);

    // Aircraft Group
    const uavGroup = new THREE.Group();
    scene.add(uavGroup);

    // Materials
    const fuselageMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: wireframeMode,
    });

    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: wireframeMode,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x00f0ff,
      transmission: 0.8,
      opacity: 1,
      transparent: true,
      roughness: 0.1,
      wireframe: wireframeMode,
    });

    const engineMat = new THREE.MeshStandardMaterial({
      color: 0xff4500,
      emissive: 0xff3300,
      emissiveIntensity: 0.6,
      metalness: 0.9,
      wireframe: wireframeMode,
    });

    const batteryMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00c8ff,
      emissiveIntensity: 0.7,
      wireframe: wireframeMode,
    });

    const genMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.6,
      wireframe: wireframeMode,
    });

    const motorMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.7,
      wireframe: wireframeMode,
    });

    const propMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
    });

    // 1. Fuselage
    const fuselageGeo = new THREE.ConeGeometry(0.8, 6, 16);
    fuselageGeo.rotateX(Math.PI / 2);
    const fuselage = new THREE.Mesh(fuselageGeo, fuselageMat);
    uavGroup.add(fuselage);

    // Canopy
    const canopyGeo = new THREE.SphereGeometry(0.5, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const canopy = new THREE.Mesh(canopyGeo, glassMat);
    canopy.scale.set(0.9, 0.6, 2);
    canopy.position.set(0, 0.4, 0.5);
    uavGroup.add(canopy);

    // 2. Wings
    const wingGeo = new THREE.BoxGeometry(10, 0.1, 1.8);
    const mainWings = new THREE.Mesh(wingGeo, wingMat);
    mainWings.position.set(0, 0, 0.2);
    uavGroup.add(mainWings);

    // Winglets
    const wingletGeo = new THREE.BoxGeometry(0.1, 1, 0.8);
    const wingletL = new THREE.Mesh(wingletGeo, wingMat);
    wingletL.position.set(-4.95, 0.4, 0.2);
    const wingletR = new THREE.Mesh(wingletGeo, wingMat);
    wingletR.position.set(4.95, 0.4, 0.2);
    uavGroup.add(wingletL);
    uavGroup.add(wingletR);

    // 3. Tail Assembly (V-Tail)
    const tailLGeo = new THREE.BoxGeometry(0.1, 1.8, 1);
    const tailL = new THREE.Mesh(tailLGeo, wingMat);
    tailL.rotation.z = Math.PI / 4;
    tailL.position.set(-0.6, 0.8, -2.6);

    const tailR = new THREE.Mesh(tailLGeo, wingMat);
    tailR.rotation.z = -Math.PI / 4;
    tailR.position.set(0.6, 0.8, -2.6);

    uavGroup.add(tailL);
    uavGroup.add(tailR);

    // 4. Subsystem Components (Interactive Hotspots)
    // Turboshaft Engine (Rear Fuselage)
    const engineGeo = new THREE.CylinderGeometry(0.45, 0.45, 1.4, 16);
    engineGeo.rotateX(Math.PI / 2);
    const engineMesh = new THREE.Mesh(engineGeo, engineMat);
    engineMesh.position.set(0, -0.05, -1.5);
    engineMesh.userData = { name: 'Turboshaft Engine' };
    uavGroup.add(engineMesh);
    engineRef.current = engineMesh;

    // AC/DC Generator (Mid Body)
    const genGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.8, 16);
    genGeo.rotateX(Math.PI / 2);
    const genMesh = new THREE.Mesh(genGeo, genMat);
    genMesh.position.set(0, 0, -0.6);
    genMesh.userData = { name: 'Generator' };
    uavGroup.add(genMesh);
    generatorRef.current = genMesh;

    // Battery Pack (Forward Fuselage)
    const batteryGeo = new THREE.BoxGeometry(0.9, 0.4, 1.5);
    const batteryMesh = new THREE.Mesh(batteryGeo, batteryMat);
    batteryMesh.position.set(0, -0.1, 0.8);
    batteryMesh.userData = { name: 'Battery Pack' };
    uavGroup.add(batteryMesh);
    batteryRef.current = batteryMesh;

    // Dual Electric Motors & Nacelles on Wings
    const motorNacelleGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.9, 12);
    motorNacelleGeo.rotateX(Math.PI / 2);

    const motorMesh1 = new THREE.Mesh(motorNacelleGeo, motorMat);
    motorMesh1.position.set(-2.2, -0.1, 0.4);
    motorMesh1.userData = { name: 'Electric Motors' };
    uavGroup.add(motorMesh1);
    motorRef1.current = motorMesh1;

    const motorMesh2 = new THREE.Mesh(motorNacelleGeo, motorMat);
    motorMesh2.position.set(2.2, -0.1, 0.4);
    motorMesh2.userData = { name: 'Electric Motors' };
    uavGroup.add(motorMesh2);
    motorRef2.current = motorMesh2;

    // Propellers
    const propBladeGeo = new THREE.BoxGeometry(1.4, 0.08, 0.02);
    const prop1 = new THREE.Mesh(propBladeGeo, propMat);
    prop1.position.set(-2.2, -0.1, 0.9);
    uavGroup.add(prop1);
    propRef1.current = prop1;

    const prop2 = new THREE.Mesh(propBladeGeo, propMat);
    prop2.position.set(2.2, -0.1, 0.9);
    uavGroup.add(prop2);
    propRef2.current = prop2;

    // 5. Energy Particle Stream System
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      particleColors[i * 3] = 0;
      particleColors[i * 3 + 1] = 0.94;
      particleColors[i * 3 + 2] = 1;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    particlesRef.current = particles;

    // Mouse Controls (Rotate & Zoom)
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y,
      };

      uavGroup.rotation.y += deltaMove.x * 0.008;
      uavGroup.rotation.x += deltaMove.y * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      camera.position.z = THREE.MathUtils.clamp(camera.position.z + e.deltaY * 0.01, 5, 20);
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domElem.addEventListener('wheel', onWheel);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Auto subtle pitch & roll sway
      uavGroup.position.y = Math.sin(Date.now() * 0.0015) * 0.15;

      // Rotate propellers based on engine RPM
      const propSpeed = (telemetry.engineRPM / 60000) * Math.PI * 2;
      if (propRef1.current) propRef1.current.rotation.z += propSpeed;
      if (propRef2.current) propRef2.current.rotation.z += propSpeed;

      // Animate Particles
      if (particlesRef.current) {
        const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          positions[i * 3 + 2] -= 0.15; // Move backwards
          if (positions[i * 3 + 2] < -6) {
            positions[i * 3 + 2] = 6;
            positions[i * 3] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 3;
          }
        }
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElem.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElem.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, [telemetry.engineRPM, wireframeMode]);

  return (
    <div className="relative w-full h-[420px] lg:h-[480px] rounded-xl overflow-hidden glass-panel border border-cyan-500/30 tech-grid-bg scanline-overlay">
      {/* 3D Viewport Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Viewport Overlay Controls & HUD */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
        <div className="px-2.5 py-1 rounded bg-slate-900/80 border border-cyan-500/40 text-[11px] font-mono-tech text-cyan-300 flex items-center gap-1.5 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
          <span>HAL-UAV-X1 DIGITAL TWIN</span>
        </div>

        <button
          onClick={() => setWireframeMode(!wireframeMode)}
          className={`px-2.5 py-1 rounded text-[11px] font-mono-tech flex items-center gap-1 transition-all cursor-pointer border backdrop-blur-md ${
            wireframeMode
              ? 'bg-cyan-500/30 text-cyan-200 border-cyan-400 box-glow-cyan'
              : 'bg-slate-900/80 text-slate-400 border-slate-700 hover:text-slate-200'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{wireframeMode ? 'WIREFRAME ON' : 'SOLID MODEL'}</span>
        </button>
      </div>

      {/* Subsystem Hotspot Selector Buttons */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between flex-wrap gap-2 pointer-events-auto">
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'Turboshaft Engine', color: 'border-orange-500/50 bg-orange-500/10 text-orange-300' },
            { id: 'Generator', color: 'border-blue-500/50 bg-blue-500/10 text-blue-300' },
            { id: 'Battery Pack', color: 'border-cyan-500/50 bg-cyan-500/10 text-cyan-300' },
            { id: 'Electric Motors', color: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300' },
            { id: 'Propellers', color: 'border-slate-500/50 bg-slate-500/10 text-slate-300' },
          ].map((sub) => (
            <button
              key={sub.id}
              onClick={() => setActiveSubsystemHighlight(activeSubsystemHighlight === sub.id ? null : sub.id)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono-tech border transition-all cursor-pointer backdrop-blur-md ${
                activeSubsystemHighlight === sub.id ? `${sub.color} ring-1 ring-cyan-400 box-glow-cyan font-bold` : 'bg-slate-900/80 border-slate-700/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              • {sub.id}
            </button>
          ))}
        </div>

        <div className="text-[10px] font-mono-tech text-slate-400 flex items-center gap-1">
          <RotateCcw className="w-3 h-3 text-cyan-400" />
          <span>DRAG TO ROTATE | SCROLL TO ZOOM</span>
        </div>
      </div>
    </div>
  );
};
