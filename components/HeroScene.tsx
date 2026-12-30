"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Organic animated point-field sculpture.
 * A dense parametric sphere is deformed with layered travelling waves;
 * vertex colours move from electric blue to violet based on height/angle.
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 8.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);

    const columns = 116;
    const rows = 88;
    const count = columns * rows;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const colorBlue = new THREE.Color("#43aaff");
    const colorCyan = new THREE.Color("#77e4ff");
    const colorViolet = new THREE.Color("#c46bff");
    const temp = new THREE.Color();

    // Fibonacci-like latitude/longitude sampling produces a dense, even point surface.
    let index = 0;
    for (let y = 0; y < rows; y++) {
      const v = y / (rows - 1);
      const phi = Math.PI * (v - 0.5);
      for (let x = 0; x < columns; x++) {
        const u = x / columns;
        const theta = u * Math.PI * 2;
        const cp = Math.cos(phi);
        const sx = cp * Math.cos(theta);
        const sy = Math.sin(phi);
        const sz = cp * Math.sin(theta);

        const p = index * 3;
        base[p] = sx;
        base[p + 1] = sy;
        base[p + 2] = sz;

        const violetMix = THREE.MathUtils.smoothstep(
          0.5 - sy + 0.13 * Math.sin(theta * 2.0),
          0.45,
          1.05
        );
        temp.copy(colorBlue).lerp(colorCyan, THREE.MathUtils.smoothstep(sy, -0.2, 0.85));
        temp.lerp(colorViolet, violetMix * 0.82);
        colors[p] = temp.r;
        colors[p + 1] = temp.g;
        colors[p + 2] = temp.b;
        index++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    const positionAttribute = new THREE.BufferAttribute(positions, 3);
    positionAttribute.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("position", positionAttribute);
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setDrawRange(0, count);
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.7);

    const material = new THREE.PointsMaterial({
      size: 0.027,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    const mesh = new THREE.Points(geometry, material);
    mesh.scale.set(2.48, 2.28, 1.22);
    root.add(mesh);

    // A dim second layer creates depth without competing with the main point surface.
    const haloGeometry = geometry.clone();
    const haloMaterial = new THREE.PointsMaterial({
      size: 0.012,
      color: new THREE.Color("#6c79ff"),
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const halo = new THREE.Points(haloGeometry, haloMaterial);
    halo.scale.set(2.58, 2.38, 1.28);
    halo.position.z = -0.28;
    root.add(halo);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };
    host.addEventListener("pointermove", onPointer);
    host.addEventListener("pointerleave", onLeave);

    const clock = new THREE.Clock();
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const time = reduced ? 0 : clock.getElapsedTime();

      if (!reduced) {
        pointerX += (targetX - pointerX) * 0.035;
        pointerY += (targetY - pointerY) * 0.035;
        root.rotation.y += (pointerX * 0.28 - root.rotation.y) * 0.018;
        root.rotation.x += (-pointerY * 0.24 - root.rotation.x) * 0.018;
        root.rotation.z = Math.sin(time * 0.18) * 0.045;
        root.position.y = Math.sin(time * 0.48) * 0.08;
      }

      const pos = positionAttribute.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const p = i * 3;
        const x = base[p];
        const y = base[p + 1];
        const z = base[p + 2];
        const theta = Math.atan2(z, x);
        const latitude = Math.asin(THREE.MathUtils.clamp(y, -1, 1));

        const waveA = Math.sin(theta * 3.2 + latitude * 4.4 + time * 0.9);
        const waveB = Math.cos(theta * 5.1 - latitude * 2.6 - time * 0.62);
        const waveC = Math.sin(latitude * 8.0 + theta * 1.7 + time * 0.42);
        const ripple = 1 + 0.105 * waveA + 0.052 * waveB + 0.028 * waveC;
        const pinch = 0.10 * Math.sin(theta * 2.0 + time * 0.35) * Math.pow(Math.abs(y), 1.6);

        pos[p] = x * (ripple - pinch);
        pos[p + 1] = y * (ripple + 0.045 * waveB);
        pos[p + 2] = z * (ripple - pinch);
      }

      positionAttribute.needsUpdate = true;

const haloPositionAttribute = haloGeometry.attributes.position as THREE.BufferAttribute;

haloPositionAttribute.copy(positionAttribute);
haloPositionAttribute.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointer);
      host.removeEventListener("pointerleave", onLeave);
      geometry.dispose();
      haloGeometry.dispose();
      material.dispose();
      haloMaterial.dispose();
      renderer.dispose();
      if (host.contains(renderer.domElement)) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="hero-scene hero-point-mesh" ref={mountRef} aria-hidden="true" />;
}
