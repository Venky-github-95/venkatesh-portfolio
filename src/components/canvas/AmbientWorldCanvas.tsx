"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function AmbientWorldCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "low-power" });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.z = 8.5;

    // Botanical emerald & signal amber particle lattice
    const count = isMobile ? 140 : 340;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const emerald = new THREE.Color("#3ee07f");
    const amber = new THREE.Color("#e89b3c");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const spreadX = 14;
      const spreadY = 9;
      positions[i3] = (((i * 73) % 100) / 100 - 0.5) * spreadX;
      positions[i3 + 1] = (((i * 41) % 100) / 100 - 0.5) * spreadY;
      positions[i3 + 2] = (((i * 19) % 100) / 100 - 0.5) * 6;

      const c = i % 5 === 0 ? amber : emerald;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.055 : 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Subtle geometric wireframe sculpture representing engineered systems
    const meshGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const meshMat = new THREE.MeshBasicMaterial({
      color: "#3ee07f",
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const wireframeOrb = new THREE.Mesh(meshGeo, meshMat);
    wireframeOrb.position.set(isMobile ? 0 : 2.3, 0.1, -1.5);
    scene.add(wireframeOrb);

    const mouse = { x: 0, y: 0 };
    let scrollFactor = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      scrollFactor = total > 0 ? window.scrollY / total : 0;
    };

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    let time = 0;

    const renderFrame = () => {
      time += 0.004;
      particles.rotation.y = time * 0.18 + mouse.x * 0.08;
      particles.rotation.x = mouse.y * 0.05 + scrollFactor * 0.25;
      wireframeOrb.rotation.y = time * 0.45 + scrollFactor * 2.2;
      wireframeOrb.rotation.x = time * 0.22 + mouse.y * 0.14;
      wireframeOrb.position.y = 0.1 - scrollFactor * 1.4;
      renderer?.render(scene, camera);
    };

    if (reduceMotion) {
      renderFrame();
    } else {
      const tick = () => {
        renderFrame();
        rafId = window.requestAnimationFrame(tick);
      };
      tick();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      particleGeo.dispose();
      particleMat.dispose();
      meshGeo.dispose();
      meshMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}
