import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const MAX_ATOM_RADIUS = 3.65; // outermost orbit rx (3.38) + electron halo clearance
const CAMERA_FOV = 42;

function createGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.32, midHex);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function computeResponsiveAtomLayout(width: number, height: number) {
  const safeW = Math.max(width, 280);
  const safeH = Math.max(height, 220);
  const aspect = safeW / safeH;

  let cameraZ = 8.4;
  let maxCap = 1.45;
  let fillRatio = 0.89;

  if (safeW < 640) {
    // Mobile: responsive centered centerpiece inside hero bounds
    cameraZ = 9.2;
    maxCap = 1.15;
    fillRatio = 0.84;
  } else if (safeW < 1024) {
    // Tablet: balanced responsive centerpiece scale
    cameraZ = 8.8;
    maxCap = 1.3;
    fillRatio = 0.87;
  }

  const halfFovRad = THREE.MathUtils.degToRad(CAMERA_FOV / 2);
  const k = fillRatio * Math.tan(halfFovRad);
  const maxWorldRadiusY = (cameraZ * k) / Math.sqrt(1 + k * k);
  const maxWorldRadiusX = maxWorldRadiusY * Math.min(aspect, 1);
  const fittedScale = Math.min(maxWorldRadiusX, maxWorldRadiusY) / MAX_ATOM_RADIUS;

  return {
    aspect,
    cameraZ,
    scale: Math.min(maxCap, Math.max(0.48, fittedScale)),
    isMobile: safeW < 768,
  };
}

export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedFallback, setReducedFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setReducedFallback(true);
      return;
    }

    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;
    let postMountRaf = 0;
    let isVisible = true;

    try {
      const scene = new THREE.Scene();
      const initialRect = container.getBoundingClientRect();
      const initialW = Math.max(280, Math.round(initialRect.width || container.clientWidth || 350));
      const initialH = Math.max(220, Math.round(initialRect.height || container.clientHeight || 310));
      const initialLayout = computeResponsiveAtomLayout(initialW, initialH);

      const camera = new THREE.PerspectiveCamera(CAMERA_FOV, initialLayout.aspect, 0.1, 100);
      camera.position.set(0, 0, initialLayout.cameraZ);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({
        antialias: !initialLayout.isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, initialLayout.isMobile ? 1.25 : 1.75));
      renderer.setSize(initialW, initialH, false);
      renderer.domElement.style.cssText =
        "display:block;width:100%;height:100%;margin:0 auto;";
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.shadowMap.enabled = !initialLayout.isMobile;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);

      // Lighting for metallic/glass reflections, depth & shadows
      const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.55);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.4);
      keyLight.position.set(5, 6, 7);
      if (!initialLayout.isMobile) {
        keyLight.castShadow = true;
      }
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xff5a1f, 1.35);
      rimLight.position.set(-6, -4, -3);
      scene.add(rimLight);

      const nucleusPointLight = new THREE.PointLight(0x38bdf8, 18, 18);
      nucleusPointLight.position.set(0, 0, 0);
      scene.add(nucleusPointLight);

      const orangeAccentLight = new THREE.PointLight(0xff5a1f, 9, 14);
      orangeAccentLight.position.set(2.2, -1.6, 2.0);
      scene.add(orangeAccentLight);

      // Main 3D Atom Group centered and strictly bounded inside the hero stage
      const atomGroup = new THREE.Group();
      atomGroup.position.set(0, 0, 0);
      atomGroup.scale.setScalar(initialLayout.scale);
      scene.add(atomGroup);

      // Glow sprite textures
      const cyanGlowTex = createGlowTexture("rgba(56, 189, 248, 0.95)", "rgba(0, 102, 255, 0.35)");
      const orangeGlowTex = createGlowTexture("rgba(255, 130, 70, 0.95)", "rgba(255, 90, 31, 0.32)");

      // ─── 1. Glowing Nucleus Cluster + Glass Containment Shell ───
      const nucleusGroup = new THREE.Group();
      atomGroup.add(nucleusGroup);

      const nucleonGeo = new THREE.SphereGeometry(0.25, 24, 24);
      const blueNucleonMat = new THREE.MeshPhysicalMaterial({
        color: 0x0066ff,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.25,
        metalness: 0.45,
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      });
      const cyanNucleonMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.4,
        metalness: 0.3,
        roughness: 0.15,
        clearcoat: 1,
      });
      const orangeNucleonMat = new THREE.MeshPhysicalMaterial({
        color: 0xff5a1f,
        emissive: 0xff5a1f,
        emissiveIntensity: 1.15,
        metalness: 0.55,
        roughness: 0.22,
        clearcoat: 0.9,
      });

      const nucleonOffsets: [number, number, number, "blue" | "cyan" | "orange"][] = [
        [0, 0, 0, "cyan"],
        [0.19, 0.12, 0.1, "blue"],
        [-0.18, -0.11, 0.14, "blue"],
        [0.14, -0.17, -0.12, "orange"],
        [-0.15, 0.18, -0.11, "cyan"],
        [0.04, 0.21, 0.15, "blue"],
        [-0.05, -0.2, -0.15, "cyan"],
        [0.2, -0.02, -0.14, "blue"],
        [-0.21, 0.03, 0.12, "orange"],
        [0.02, -0.04, 0.22, "cyan"],
      ];

      for (const [nx, ny, nz, kind] of nucleonOffsets) {
        const mat =
          kind === "cyan"
            ? cyanNucleonMat
            : kind === "orange"
              ? orangeNucleonMat
              : blueNucleonMat;
        const m = new THREE.Mesh(nucleonGeo, mat);
        m.position.set(nx * 1.12, ny * 1.12, nz * 1.12);
        m.castShadow = !initialLayout.isMobile;
        m.receiveShadow = !initialLayout.isMobile;
        nucleusGroup.add(m);
      }

      // Translucent glass-like outer nucleus shell
      const glassShellGeo = new THREE.SphereGeometry(0.64, 36, 36);
      const glassShellMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        emissive: 0x0052d4,
        emissiveIntensity: 0.35,
        metalness: 0.1,
        roughness: 0.08,
        transparent: true,
        opacity: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        ior: 1.45,
        reflectivity: 0.9,
      });
      const glassShell = new THREE.Mesh(glassShellGeo, glassShellMat);
      nucleusGroup.add(glassShell);

      // Nucleus bloom sprite
      const nucleusHaloMat = new THREE.SpriteMaterial({
        map: cyanGlowTex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const nucleusHalo = new THREE.Sprite(nucleusHaloMat);
      nucleusHalo.scale.set(3.1, 3.1, 1);
      nucleusGroup.add(nucleusHalo);

      // ─── 2. Four Elliptical Electron Orbits + Glowing Electrons ───
      interface OrbitSpec {
        rx: number;
        ry: number;
        tiltX: number;
        tiltY: number;
        tiltZ: number;
        speed: number;
        ringColor: number;
        emissiveColor: number;
        electronColor: "cyan" | "orange";
        electronCount: number;
      }

      const orbitSpecs: OrbitSpec[] = [
        {
          rx: 3.05,
          ry: 1.68,
          tiltX: 1.05,
          tiltY: 0.35,
          tiltZ: 0.28,
          speed: 1.15,
          ringColor: 0x38bdf8,
          emissiveColor: 0x0066ff,
          electronColor: "cyan",
          electronCount: 2,
        },
        {
          rx: 3.22,
          ry: 1.8,
          tiltX: -0.92,
          tiltY: 0.62,
          tiltZ: -0.52,
          speed: -0.95,
          ringColor: 0x0066ff,
          emissiveColor: 0x0052d4,
          electronColor: "cyan",
          electronCount: 2,
        },
        {
          rx: 3.38,
          ry: 1.92,
          tiltX: 0.35,
          tiltY: -1.08,
          tiltZ: 0.72,
          speed: 0.82,
          ringColor: 0x38bdf8,
          emissiveColor: 0x0ea5e9,
          electronColor: "cyan",
          electronCount: 2,
        },
        {
          rx: 2.75,
          ry: 1.52,
          tiltX: -0.45,
          tiltY: -0.58,
          tiltZ: -0.95,
          speed: 1.35,
          ringColor: 0xff5a1f,
          emissiveColor: 0xff5a1f,
          electronColor: "orange",
          electronCount: 2,
        },
      ];

      const disposables: { dispose: () => void }[] = [
        nucleonGeo,
        blueNucleonMat,
        cyanNucleonMat,
        orangeNucleonMat,
        glassShellGeo,
        glassShellMat,
        nucleusHaloMat,
        cyanGlowTex,
        orangeGlowTex,
      ];

      const electronGeo = new THREE.SphereGeometry(0.13, 20, 20);
      const cyanElectronMat = new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        emissive: 0x38bdf8,
        emissiveIntensity: 2.0,
        metalness: 0.25,
        roughness: 0.1,
        clearcoat: 1,
      });
      const orangeElectronMat = new THREE.MeshPhysicalMaterial({
        color: 0xffedd5,
        emissive: 0xff5a1f,
        emissiveIntensity: 1.9,
        metalness: 0.3,
        roughness: 0.12,
        clearcoat: 1,
      });
      disposables.push(electronGeo, cyanElectronMat, orangeElectronMat);

      interface ActiveElectron {
        group: THREE.Group;
        rx: number;
        ry: number;
        speed: number;
        phase: number;
      }
      const electrons: ActiveElectron[] = [];
      const orbitGroups: THREE.Group[] = [];

      for (const spec of orbitSpecs) {
        const orbitGroup = new THREE.Group();
        orbitGroup.rotation.set(spec.tiltX, spec.tiltY, spec.tiltZ);
        atomGroup.add(orbitGroup);
        orbitGroups.push(orbitGroup);

        const curve = new THREE.EllipseCurve(0, 0, spec.rx, spec.ry, 0, Math.PI * 2, false, 0);
        const pts2d = curve.getPoints(initialLayout.isMobile ? 72 : 120);
        const pts3d = pts2d.map((p) => new THREE.Vector3(p.x, p.y, 0));
        const closedCurve = new THREE.CatmullRomCurve3(pts3d, true);
        const tubeGeo = new THREE.TubeGeometry(
          closedCurve,
          initialLayout.isMobile ? 72 : 128,
          0.028,
          10,
          true
        );
        const tubeMat = new THREE.MeshPhysicalMaterial({
          color: spec.ringColor,
          emissive: spec.emissiveColor,
          emissiveIntensity: 0.65,
          metalness: 0.78,
          roughness: 0.18,
          transparent: true,
          opacity: spec.electronColor === "orange" ? 0.58 : 0.72,
          clearcoat: 0.9,
        });
        const ringMesh = new THREE.Mesh(tubeGeo, tubeMat);
        orbitGroup.add(ringMesh);
        disposables.push(tubeGeo, tubeMat);

        for (let eIdx = 0; eIdx < spec.electronCount; eIdx++) {
          const eHolder = new THREE.Group();
          const eMat =
            spec.electronColor === "orange" ? orangeElectronMat : cyanElectronMat;
          const eMesh = new THREE.Mesh(electronGeo, eMat);
          eHolder.add(eMesh);

          const haloMat = new THREE.SpriteMaterial({
            map: spec.electronColor === "orange" ? orangeGlowTex : cyanGlowTex,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const halo = new THREE.Sprite(haloMat);
          halo.scale.set(0.82, 0.82, 1);
          eHolder.add(halo);
          disposables.push(haloMat);

          orbitGroup.add(eHolder);
          electrons.push({
            group: eHolder,
            rx: spec.rx,
            ry: spec.ry,
            speed: spec.speed,
            phase: eIdx * Math.PI + orbitGroups.length * 0.85,
          });
        }
      }

      // ─── 3. Contained Quantum Background Particles ───
      const particleCount = initialLayout.isMobile ? 90 : 210;
      const pPos = new Float32Array(particleCount * 3);
      const pCol = new Float32Array(particleCount * 3);
      const cCyan = new THREE.Color(0x38bdf8);
      const cBlue = new THREE.Color(0x0066ff);
      const cOrange = new THREE.Color(0xff5a1f);

      for (let i = 0; i < particleCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 14;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;

        const r = Math.random();
        const col = r < 0.52 ? cCyan : r < 0.84 ? cBlue : cOrange;
        pCol[i * 3] = col.r;
        pCol[i * 3 + 1] = col.g;
        pCol[i * 3 + 2] = col.b;
      }

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
      const pMat = new THREE.PointsMaterial({
        size: initialLayout.isMobile ? 0.042 : 0.036,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);
      disposables.push(pGeo, pMat);

      // ─── 4. Smooth Clamped Mouse Interaction & Responsive Resize ───
      let targetMouseX = 0;
      let targetMouseY = 0;
      let currentMouseX = 0;
      let currentMouseY = 0;
      let isMobileViewport = initialLayout.isMobile;

      const onPointerMove = (e: PointerEvent) => {
        if (isTouchDevice || isMobileViewport || e.pointerType === "touch") return;
        targetMouseX = Math.max(-1, Math.min(1, (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2));
        targetMouseY = Math.max(-1, Math.min(1, (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2));
      };

      const applySize = () => {
        if (!container || !renderer) return;
        const rect = container.getBoundingClientRect();
        const nw = Math.max(280, Math.round(rect.width || container.clientWidth || 350));
        const nh = Math.max(220, Math.round(rect.height || container.clientHeight || 310));
        const layout = computeResponsiveAtomLayout(nw, nh);
        isMobileViewport = layout.isMobile;
        if (isMobileViewport) {
          targetMouseX = 0;
          targetMouseY = 0;
        }
        camera.aspect = layout.aspect;
        camera.position.set(0, 0, layout.cameraZ);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, layout.isMobile ? 1.25 : 1.75));
        renderer.setSize(nw, nh, false);
        atomGroup.scale.setScalar(layout.scale);
      };

      postMountRaf = requestAnimationFrame(applySize);

      const resizeObserver =
        typeof ResizeObserver !== "undefined" ? new ResizeObserver(applySize) : null;
      resizeObserver?.observe(container);

      const intersectionObserver =
        typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(
              (entries) => {
                isVisible = entries[0]?.isIntersecting ?? true;
              },
              { threshold: 0.02 }
            )
          : null;
      intersectionObserver?.observe(container);

      if (!isTouchDevice) {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
      }
      window.addEventListener("resize", applySize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        if (!isVisible) return;

        const t = clock.getElapsedTime();

        // Smooth interpolation for cursor rotation & tilt (bounded to prevent sudden jumps)
        currentMouseX += (targetMouseX - currentMouseX) * 0.055;
        currentMouseY += (targetMouseY - currentMouseY) * 0.055;

        const autoYaw = t * 0.18;
        const autoPitch = Math.sin(t * 0.45) * 0.07;

        const suppressMouse = isTouchDevice || isMobileViewport;
        atomGroup.rotation.y = autoYaw + (suppressMouse ? 0 : currentMouseX * 0.48);
        atomGroup.rotation.x = autoPitch + (suppressMouse ? 0 : currentMouseY * 0.3);

        // Strictly centered & gently animated on mobile/touch; parallax on desktop
        atomGroup.position.x = suppressMouse ? 0 : currentMouseX * 0.16;
        atomGroup.position.y = suppressMouse
          ? Math.sin(t * 0.95) * 0.06
          : Math.sin(t * 1.1) * 0.08 - currentMouseY * 0.1;
        atomGroup.position.z = 0;

        nucleusGroup.rotation.y = -t * 0.45;
        nucleusGroup.rotation.x = t * 0.3;
        const pulse = 1 + Math.sin(t * 2.8) * 0.055;
        nucleusHalo.scale.set(3.1 * pulse, 3.1 * pulse, 1);
        nucleusPointLight.intensity = 16 + Math.sin(t * 2.8) * 3.5;

        for (const el of electrons) {
          const theta = t * el.speed + el.phase;
          el.group.position.x = el.rx * Math.cos(theta);
          el.group.position.y = el.ry * Math.sin(theta);
          el.group.position.z = 0;
        }

        particles.rotation.y = t * 0.02 + (suppressMouse ? 0 : currentMouseX * 0.06);
        particles.rotation.x = suppressMouse ? 0 : -currentMouseY * 0.04;

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(postMountRaf);
        cancelAnimationFrame(animationId);
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        if (!isTouchDevice) {
          window.removeEventListener("pointermove", onPointerMove);
        }
        window.removeEventListener("resize", applySize);

        for (const item of disposables) {
          item.dispose();
        }
        renderer?.dispose();
        if (renderer && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setReducedFallback(true);
      return undefined;
    }
  }, []);

  if (reducedFallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden opacity-75"
      >
        <div className="size-48 rounded-full bg-[#0066FF]/25 blur-[70px]" />
        <div className="absolute size-24 rounded-full bg-[#38BDF8]/30 blur-[32px]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="hero-atom-canvas"
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full overflow-hidden"
    />
  );
}
