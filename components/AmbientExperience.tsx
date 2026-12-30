"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Full-screen procedural WebGL liquid surface. Mouse movement creates local water ripples;
 * the native cursor remains unchanged. No decorative rings, grids or scanlines. */
export default function AmbientExperience() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1 : 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 15);

    const vertexShader = `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vPosition;
      uniform float uTime;
      uniform float uPhase;
      uniform float uAmplitude;
      uniform vec2 uMouse;
      uniform float uMouseActive;
      uniform float uMouseStrength;

      float waveHeight(vec2 p, float t) {
        float a = sin(p.x * 0.72 + sin(p.y * 0.52 + t * 0.42) * 1.35 + t * 0.58);
        float b = sin(p.y * 0.92 - p.x * 0.31 + t * 0.36);
        float c = sin((p.x + p.y) * 0.42 - t * 0.27 + sin(p.x * 0.28 + t * 0.2));
        float base = (a * 0.58 + b * 0.27 + c * 0.15) * uAmplitude;
        vec2 delta = p - uMouse;
        float radius = length(delta);
        float ripple = sin(radius * 5.8 - t * 4.2) * exp(-radius * 0.72);
        float push = exp(-radius * 0.48);
        return base + (ripple * 0.34 + push * 0.22) * uMouseStrength * uMouseActive;
      }

      void main() {
        vUv = uv;
        vec3 p = position;
        float t = uTime + uPhase;
        p.z += waveHeight(p.xy, t);
        float e = 0.035;
        float hx = waveHeight(p.xy + vec2(e, 0.0), t) - waveHeight(p.xy - vec2(e, 0.0), t);
        float hy = waveHeight(p.xy + vec2(0.0, e), t) - waveHeight(p.xy - vec2(0.0, e), t);
        vec3 n = normalize(vec3(-hx, -hy, 2.0 * e));
        vNormalView = normalize(normalMatrix * n);
        vPosition = (modelViewMatrix * vec4(p, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `;

    const fragmentShader = `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vPosition;
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uTint;
      uniform float uOpacity;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 lightA = normalize(vec3(-0.55, 0.72, 0.8));
        vec3 lightB = normalize(vec3(0.8, -0.25, 0.55));
        float diffuse = max(dot(n, lightA), 0.0) * 0.72 + max(dot(n, lightB), 0.0) * 0.24;
        float rim = pow(1.0 - max(dot(n, vec3(0.0, 0.0, 1.0)), 0.0), 2.3);
        float folds = pow(max(0.0, sin(vPosition.x * 1.55 + vPosition.y * 0.62 + uTime * 0.28)), 9.0);
        float sheen = pow(max(0.0, dot(reflect(normalize(vPosition), n), lightA)), 5.0);
        float vignette = smoothstep(1.28, 0.12, length((vUv - 0.5) * vec2(1.12, 1.0)));
        vec3 color = uDeep * (0.72 + diffuse * 0.72);
        color += uTint * (rim * 1.05 + folds * 0.58 + sheen * 0.72);
        color *= vignette;
        float alpha = min((0.24 + diffuse * 0.48 + rim * 0.42 + folds * 0.24) * uOpacity * vignette, 0.88);
        gl_FragColor = vec4(color, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `;

    const cloths: THREE.Mesh[] = [];
    const palettes = [
      { deep: new THREE.Color("#101a3d"), tint: new THREE.Color("#7888ff"), phase: 0, amp: 1.25, opacity: 1.0, x: -0.2, y: 0.2, rot: -0.12 },
      { deep: new THREE.Color("#102b4a"), tint: new THREE.Color("#58d6ee"), phase: 2.8, amp: 0.82, opacity: 0.58, x: 0.7, y: -0.35, rot: 0.1 },
    ];

    palettes.forEach((p) => {
      const geometry = new THREE.PlaneGeometry(23, 15, window.innerWidth < 760 ? 64 : 104, window.innerWidth < 760 ? 44 : 72);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 }, uPhase: { value: p.phase }, uAmplitude: { value: p.amp },
          uDeep: { value: p.deep }, uTint: { value: p.tint }, uOpacity: { value: p.opacity },
          uMouse: { value: new THREE.Vector2(999, 999) }, uMouseActive: { value: 0 }, uMouseStrength: { value: 0 },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(p.x, p.y, -1.4 + p.phase * 0.08);
      mesh.rotation.z = p.rot;
      scene.add(mesh);
      cloths.push(mesh);
    });

    const pointerTarget = new THREE.Vector2(999, 999);
    let pointerInside = false;
    let pointerStrength = 0;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const viewHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const viewWidth = viewHeight * camera.aspect;
      pointerTarget.set((event.clientX / window.innerWidth - 0.5) * viewWidth, (0.5 - event.clientY / window.innerHeight) * viewHeight);
      pointerInside = true;
      pointerStrength = Math.min(1.5, 0.65 + Math.hypot(event.movementX, event.movementY) * 0.012);
    };
    const onPointerLeave = () => { pointerInside = false; };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1 : 1.25));
    };
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    let raf = 0;
    const render = () => {
      const t = reducedMotion ? 0.8 : clock.getElapsedTime();
      pointerStrength += ((pointerInside ? 1 : 0) - pointerStrength) * 0.045;
      cloths.forEach((mesh, i) => {
        const uniforms = (mesh.material as THREE.ShaderMaterial).uniforms;
        uniforms.uTime.value = t * (i === 0 ? 0.48 : 0.34);
        uniforms.uMouse.value.lerp(pointerTarget, 0.16);
        uniforms.uMouseActive.value = pointerInside ? 1 : 0;
        uniforms.uMouseStrength.value = pointerStrength;
        mesh.position.y = (i === 0 ? 0.2 : -0.35) + Math.sin(t * 0.16 + i * 2) * 0.24;
      });
      renderer.render(scene, camera);
      if (!reducedMotion) raf = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      cloths.forEach((mesh) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="ambient-experience" aria-hidden="true" />;
}
