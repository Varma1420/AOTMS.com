import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface Prism3DCanvasProps {
  accentColor?: number;
  secondaryColor?: number;
}

export function Prism3DCanvas({
  accentColor = 0x0066ff,
  secondaryColor = 0xff5a1f,
}: Prism3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;
    let isVisible = true;

    try {
      const w = el.clientWidth || 360;
      const h = el.clientHeight || 288;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
      camera.position.set(0, 0, 5.4);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.35 : 2));
      renderer.setSize(w, h);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      el.appendChild(renderer.domElement);

      // Realistic 3D lighting (Electric Blue + Vibrant Orange + Cool Key Rim)
      const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.7);
      scene.add(ambientLight);

      const blueLight = new THREE.PointLight(0x38bdf8, 12, 16);
      blueLight.position.set(2.8, 2.2, 3.2);
      scene.add(blueLight);

      const orangeLight = new THREE.PointLight(0xff5a1f, 11, 16);
      orangeLight.position.set(-2.8, -1.8, 2.8);
      scene.add(orangeLight);

      const rimLight = new THREE.DirectionalLight(0x0066ff, 1.8);
      rimLight.position.set(0, 4, -3);
      scene.add(rimLight);

      // Root neural core assembly (handles float + mouse tilt)
      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1. Translucent shaded 3D glass/crystal inner core for true depth
      const crystalGeo = new THREE.IcosahedronGeometry(0.96, 0);
      const crystalMat = new THREE.MeshPhysicalMaterial({
        color: 0x091633,
        emissive: 0x003388,
        emissiveIntensity: 0.45,
        roughness: 0.18,
        metalness: 0.35,
        transparent: true,
        opacity: 0.72,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      });
      const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
      rootGroup.add(crystalMesh);

      // 2. Inner vibrant-orange geometric wireframe structure
      const innerGeo = new THREE.OctahedronGeometry(0.84, 1);
      const innerWire = new THREE.WireframeGeometry(innerGeo);
      const innerMat = new THREE.LineBasicMaterial({
        color: secondaryColor,
        transparent: true,
        opacity: 0.92,
      });
      const innerWireMesh = new THREE.LineSegments(innerWire, innerMat);
      rootGroup.add(innerWireMesh);

      // Inner solid glowing ember core sphere
      const emberCoreGeo = new THREE.SphereGeometry(0.24, 24, 24);
      const emberCoreMat = new THREE.MeshStandardMaterial({
        color: 0xff5a1f,
        emissive: 0xff5a1f,
        emissiveIntensity: 1.6,
        roughness: 0.25,
      });
      const emberCore = new THREE.Mesh(emberCoreGeo, emberCoreMat);
      rootGroup.add(emberCore);

      // 3. Outer electric-blue interconnected geodesic wireframe cage
      const outerGeo = new THREE.IcosahedronGeometry(1.42, 1);
      const outerWire = new THREE.WireframeGeometry(outerGeo);
      const outerMat = new THREE.LineBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.75,
      });
      const outerWireMesh = new THREE.LineSegments(outerWire, outerMat);
      rootGroup.add(outerWireMesh);

      // Subtle outer cyan shell edges for extra depth
      const edgeGeo = new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.56, 0));
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.32,
      });
      const edgeMesh = new THREE.LineSegments(edgeGeo, edgeMat);
      rootGroup.add(edgeMesh);

      // Vertex node spheres on the outer geodesic cage
      const posAttr = outerGeo.getAttribute("position");
      const uniquePts: THREE.Vector3[] = [];
      for (let i = 0; i < posAttr.count; i++) {
        const v = new THREE.Vector3(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
        if (!uniquePts.some((p) => p.distanceToSquared(v) < 0.01)) {
          uniquePts.push(v);
        }
      }
      const vertexNodeGeo = new THREE.SphereGeometry(0.036, 10, 10);
      const vertexNodeMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.4,
      });
      for (const pt of uniquePts.slice(0, 24)) {
        const node = new THREE.Mesh(vertexNodeGeo, vertexNodeMat);
        node.position.copy(pt);
        outerWireMesh.add(node);
      }

      // 4. Dual inclined metallic orbital rings (Blue + Orange)
      const ringBlueGeo = new THREE.TorusGeometry(1.82, 0.018, 14, 96);
      const ringBlueMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0066ff,
        emissiveIntensity: 0.85,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.8,
      });
      const ringBlue = new THREE.Mesh(ringBlueGeo, ringBlueMat);
      ringBlue.rotation.x = Math.PI / 2.5;
      ringBlue.rotation.y = 0.35;
      rootGroup.add(ringBlue);

      const ringOrangeGeo = new THREE.TorusGeometry(2.04, 0.013, 12, 96);
      const ringOrangeMat = new THREE.MeshStandardMaterial({
        color: 0xff5a1f,
        emissive: 0xff5a1f,
        emissiveIntensity: 0.85,
        metalness: 0.8,
        roughness: 0.25,
        transparent: true,
        opacity: 0.65,
      });
      const ringOrange = new THREE.Mesh(ringOrangeGeo, ringOrangeMat);
      ringOrange.rotation.x = -Math.PI / 3.1;
      ringOrange.rotation.y = -0.45;
      rootGroup.add(ringOrange);

      // 5. Four orbital pillar satellites ("4 PILLARS SYNCED")
      const satGeo = new THREE.SphereGeometry(0.068, 16, 16);
      const satellites: {
        mesh: THREE.Mesh;
        radius: number;
        speed: number;
        offset: number;
        tilt: number;
      }[] = [];
      for (let i = 0; i < 4; i++) {
        const isOrange = i % 2 === 1;
        const satMat = new THREE.MeshStandardMaterial({
          color: isOrange ? 0xff5a1f : 0x38bdf8,
          emissive: isOrange ? 0xff5a1f : 0x0066ff,
          emissiveIntensity: 1.5,
        });
        const mesh = new THREE.Mesh(satGeo, satMat);
        rootGroup.add(mesh);
        satellites.push({
          mesh,
          radius: i % 2 === 0 ? 1.82 : 2.04,
          speed: 0.65 + i * 0.12,
          offset: (i * Math.PI) / 2,
          tilt: i % 2 === 0 ? 0.55 : -0.62,
        });
      }

      // 6. Subtle ambient neural micro-particles
      const pCount = isMobile ? 60 : 120;
      const pPositions = new Float32Array(pCount * 3);
      const pColors = new Float32Array(pCount * 3);
      const cBlue = new THREE.Color(0x38bdf8);
      const cOrange = new THREE.Color(0xff5a1f);
      for (let i = 0; i < pCount; i++) {
        const r = 1.9 + Math.random() * 1.4;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pPositions[i * 3 + 2] = r * Math.cos(phi);
        const col = i % 3 === 0 ? cOrange : cBlue;
        pColors[i * 3] = col.r;
        pColors[i * 3 + 1] = col.g;
        pColors[i * 3 + 2] = col.b;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.036,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
      });
      const particles = new THREE.Points(pGeo, pMat);
      rootGroup.add(particles);

      // Mouse interaction state (smooth damped perspective tilt)
      let targetMouseX = 0;
      let targetMouseY = 0;
      let currentMouseX = 0;
      let currentMouseY = 0;
      let isHovered = false;

      const onPointerMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          isHovered = true;
          targetMouseX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
          targetMouseY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        } else {
          isHovered = false;
          targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.65;
          targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.65;
        }
      };

      const onPointerLeave = () => {
        isHovered = false;
        targetMouseX = 0;
        targetMouseY = 0;
      };

      const onResize = () => {
        if (!el || !renderer) return;
        const nw = el.clientWidth || 360;
        const nh = el.clientHeight || 288;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(el);

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      el.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("resize", onResize);

      const clock = new THREE.Clock();
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!isVisible) return;

        const t = clock.getElapsedTime();

        // Smoothly interpolate mouse response
        currentMouseX += (targetMouseX - currentMouseX) * 0.06;
        currentMouseY += (targetMouseY - currentMouseY) * 0.06;

        // Floating vertical & subtle hover scale
        rootGroup.position.y = Math.sin(t * 1.45) * 0.1;
        const targetScale = isHovered ? 1.05 : 1.0;
        rootGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);

        // Mouse-driven perspective orientation
        rootGroup.rotation.y = currentMouseX * 0.55;
        rootGroup.rotation.x = currentMouseY * 0.42;

        // Continuous 360° counter-rotation of nested 3D geometries
        outerWireMesh.rotation.y = t * 0.32;
        outerWireMesh.rotation.x = t * 0.16;

        crystalMesh.rotation.y = t * 0.32;
        crystalMesh.rotation.x = t * 0.16;

        innerWireMesh.rotation.y = -t * 0.52;
        innerWireMesh.rotation.z = t * 0.34;

        edgeMesh.rotation.y = -t * 0.18;
        edgeMesh.rotation.x = t * 0.12;

        ringBlue.rotation.z = t * 0.38;
        ringOrange.rotation.z = -t * 0.28;

        emberCore.scale.setScalar(1 + Math.sin(t * 3.1) * 0.08);
        particles.rotation.y = t * 0.14;

        for (const s of satellites) {
          const angle = t * s.speed + s.offset;
          s.mesh.position.x = Math.cos(angle) * s.radius;
          s.mesh.position.y = Math.sin(angle) * Math.sin(s.tilt) * s.radius;
          s.mesh.position.z = Math.sin(angle) * Math.cos(s.tilt) * s.radius;
        }

        renderer?.render(scene, camera);
      };
      loop();

      return () => {
        cancelAnimationFrame(raf);
        observer.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("resize", onResize);

        crystalGeo.dispose();
        crystalMat.dispose();
        innerGeo.dispose();
        innerWire.dispose();
        innerMat.dispose();
        emberCoreGeo.dispose();
        emberCoreMat.dispose();
        outerGeo.dispose();
        outerWire.dispose();
        outerMat.dispose();
        edgeGeo.dispose();
        edgeMat.dispose();
        vertexNodeGeo.dispose();
        vertexNodeMat.dispose();
        ringBlueGeo.dispose();
        ringBlueMat.dispose();
        ringOrangeGeo.dispose();
        ringOrangeMat.dispose();
        satGeo.dispose();
        pGeo.dispose();
        pMat.dispose();
        renderer?.dispose();
        if (renderer && renderer.domElement.parentNode === el) {
          el.removeChild(renderer.domElement);
        }
      };
    } catch {
      setFallbackMode(true);
      return undefined;
    }
  }, [accentColor, secondaryColor]);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
      >
        <div className="absolute size-44 rounded-full bg-[#0066FF]/20 blur-2xl" />
        <div className="absolute size-28 rounded-full bg-[#FF5A1F]/20 blur-xl" />
        <svg viewBox="0 0 200 200" className="relative size-44 animate-[spin_24s_linear_infinite]">
          <ellipse
            cx="100"
            cy="100"
            rx="82"
            ry="28"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            opacity="0.7"
          />
          <polygon
            points="100,26 164,63 164,137 100,174 36,137 36,63"
            fill="rgba(0,102,255,0.12)"
            stroke="#0066FF"
            strokeWidth="2"
          />
          <polygon
            points="100,52 142,100 100,148 58,100"
            fill="rgba(255,90,31,0.14)"
            stroke="#FF5A1F"
            strokeWidth="2"
          />
          <circle cx="100" cy="100" r="10" fill="#FF5A1F" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
