import React, { useCallback, useEffect, useRef, useState } from 'react';
import vertexLogo from './assets/vertex-workforce-logo.png';
import ContactPage from './ContactPage.jsx';
import SolutionsPage from './SolutionsPage.jsx';
import SceneLoadingOverlay from './SceneLoadingOverlay.jsx';
import SiteFooter from './SiteFooter.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const noop = () => {};

function useSceneLoading() {
  const [isLoading, setIsLoading] = useState(true);
  const onSceneReady = useCallback(() => setIsLoading(false), []);
  return { isLoading, onSceneReady };
}

// Feature tab content data for the "Why Vertex" interactive section.
const FEATURE_TABS = {
  vetting: {
    badge: 'Quality assurance',
    title: 'Only the top 5% reach your desk',
    desc: 'Every candidate completes live architectural reviews, hands-on coding assessments, and culture-fit interviews led by domain practitioners.',
    point1: 'Practitioner-led technical interviews',
    point2: 'Verified enterprise project track records',
  },
  agility: {
    badge: 'Speed & scalability',
    title: 'Scale engineering pods on demand',
    desc: 'Whether you need one principal cloud architect tomorrow or a full agile squad next month, our talent network grows with your milestones.',
    point1: '48-hour initial shortlist turnaround',
    point2: 'Onshore, nearshore & remote options',
  },
  partnership: {
    badge: 'Trust & governance',
    title: 'Full compliance without the overhead',
    desc: 'We handle multi-state payroll, background checks, insurance, and SLA tracking with complete pricing transparency.',
    point1: 'No hidden fees or long-term lock-ins',
    point2: 'Dedicated success partner from day one',
  },
};

const SOLUTIONS = [
  {
    title: 'IT staffing & recruiting',
    desc: 'Source vetted software engineers, data scientists, cybersecurity analysts, and enterprise architects for contract, contract-to-hire, or direct placement.',
    points: [
      'Technical screening by senior engineers',
      '48-hour curated candidate shortlists',
      'Full-stack, AI/ML & DevOps specialists',
    ],
  },
  {
    title: 'Managed workforce services',
    desc: 'Streamline contingent labor with end-to-end compliance, onboarding, payroll administration, and SLA-driven delivery pods.',
    points: [
      'Seamless onboarding & compliance',
      'Dedicated account & delivery managers',
      'Flexible scaling for seasonal surges',
    ],
  },
  {
    title: 'Cloud & digital consulting',
    desc: 'Modernize legacy infrastructure with multi-cloud architectures, automated CI/CD pipelines, and roadmaps across AWS, Azure, and GCP.',
    points: [
      'Cloud migration & FinOps optimization',
      'Zero-trust security & governance',
      'Kubernetes & microservices architecture',
    ],
  },
];

const STATS = [
  { value: '500+', label: 'IT placements', sub: 'Fortune 500 & startups' },
  { value: '98%', label: 'Client retention', sub: 'Long-term enterprise trust' },
  { value: '10+', label: 'Years of experience', sub: 'Deep technical market insight' },
  { value: '24/7', label: 'Dedicated support', sub: 'Global delivery coverage' },
];

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '/solutions', label: 'Solutions' },
  { href: '#impact', label: 'Expertise' },
  { href: '#about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// Dynamically loads external scripts once for preview environments where npm imports may be unavailable.
function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.dataset.loaded = 'false';
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

// Ensures Google Fonts (Space Grotesk & Inter) are injected into the document head.
function ensureFontsLoaded() {
  if (!document.querySelector('link[data-vertex-fonts="true"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.vertexFonts = 'true';
    link.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap';
    document.head.appendChild(link);
  }
}

// Fixed 3D WebGL Headquarters background scene with OrbitControls, scroll parallax, and cleanup.
function HeadquartersCanvas({ orbitMode, resetSignal, onDraggingChange, onSceneReady = noop }) {
  const canvasRef = useRef(null);
  const orbitModeRef = useRef(orbitMode);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const targetRef = useRef(null);

  useEffect(() => {
    orbitModeRef.current = orbitMode;
    if (controlsRef.current) {
      controlsRef.current.enabled = orbitMode;
      if (orbitMode && targetRef.current) {
        controlsRef.current.target.copy(targetRef.current);
        controlsRef.current.update();
      }
    }
    if (!orbitMode) {
      onDraggingChange(false);
    }
  }, [orbitMode, onDraggingChange]);

  useEffect(() => {
    if (resetSignal === 0) return;
    if (cameraRef.current && controlsRef.current && targetRef.current) {
      cameraRef.current.position.set(10, 14, 42);
      controlsRef.current.target.copy(targetRef.current);
      controlsRef.current.update();
    }
  }, [resetSignal]);

  useEffect(() => {
    let disposed = false;
    let rafId = 0;
    let renderer = null;
    let scene = null;
    let controls = null;
    let pmremTarget = null;
    let fontsCancelled = false;
    let sceneReady = false;

    const markSceneReady = () => {
      if (!sceneReady && !disposed) {
        sceneReady = true;
        onSceneReady();
      }
    };

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const disposables = {
      geometries: [],
      materials: [],
      textures: [],
    };

    const trackGeo = (g) => {
      disposables.geometries.push(g);
      return g;
    };
    const trackMat = (m) => {
      disposables.materials.push(m);
      return m;
    };
    const trackTex = (t) => {
      disposables.textures.push(t);
      return t;
    };

    let handlePointerMove = null;
    let handleScroll = null;
    let handleResize = null;
    let handleControlStart = null;
    let handleControlEnd = null;

    async function initScene() {
      try {
        if (!window.THREE) {
          await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        if (!window.THREE.OrbitControls) {
          await loadScriptOnce(
            'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js'
          );
        }
      } catch (err) {
        console.warn('Three.js failed to load:', err);
        markSceneReady();
        return;
      }

      if (disposed) return;
      const THREE = window.THREE;

      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      } catch (err) {
        console.warn('WebGLRenderer unavailable:', err);
        markSceneReady();
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x091326, 0.0024);

      const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 400);
      camera.position.set(10, 14, 42);
      cameraRef.current = camera;

      const makeCanvas = (w, h) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        return c;
      };

      const makeTex = (c, rx, ry) => {
        const t = trackTex(new THREE.CanvasTexture(c));
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        if (rx) t.repeat.set(rx, ry);
        t.encoding = THREE.sRGBEncoding;
        return t;
      };

      // Sky dome + PMREM environment
      const sc = makeCanvas(1024, 512);
      const sx = sc.getContext('2d');
      const grad = sx.createLinearGradient(0, 0, 0, 512);
      [
        [0, '#040918'],
        [0.35, '#0b1d3d'],
        [0.54, '#1b3b6f'],
        [0.68, '#3b5c8a'],
        [0.76, '#647aa3'],
        [0.84, '#d98a5f'],
        [0.92, '#1e293b'],
        [1, '#050814'],
      ].forEach(([stop, color]) => grad.addColorStop(stop, color));
      sx.fillStyle = grad;
      sx.fillRect(0, 0, 1024, 512);

      const sg = sx.createRadialGradient(780, 415, 8, 780, 415, 220);
      sg.addColorStop(0, 'rgba(255,236,199,.95)');
      sg.addColorStop(0.25, 'rgba(255,168,107,.55)');
      sg.addColorStop(1, 'rgba(255,168,107,0)');
      sx.fillStyle = sg;
      sx.fillRect(0, 0, 1024, 512);

      const skyTex = makeTex(sc);
      const skyMesh = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(220, 40, 24)),
        trackMat(new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false }))
      );
      scene.add(skyMesh);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      const envGeo = new THREE.SphereGeometry(50, 32, 16);
      const envMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide });
      envScene.add(new THREE.Mesh(envGeo, envMat));
      pmremTarget = pmrem.fromScene(envScene, 0.04);
      scene.environment = pmremTarget.texture;
      envGeo.dispose();
      envMat.dispose();
      pmrem.dispose();

      // Lighting
      scene.add(new THREE.HemisphereLight(0xcbe5ff, 0x1e293b, 1.0));
      const sun = new THREE.DirectionalLight(0xfff1dc, 1.7);
      sun.position.set(28, 38, 34);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.camera.near = 5;
      sun.shadow.camera.far = 110;
      sun.shadow.camera.left = -30;
      sun.shadow.camera.bottom = -30;
      sun.shadow.camera.right = 30;
      sun.shadow.camera.top = 30;
      sun.shadow.bias = -0.0005;
      scene.add(sun);

      const fill = new THREE.DirectionalLight(0x7dd3fc, 0.85);
      fill.position.set(-30, 20, 22);
      scene.add(fill);

      const rim = new THREE.DirectionalLight(0x00f0ff, 0.95);
      rim.position.set(0, 26, -34);
      scene.add(rim);

      // Curtain wall glass texture
      const cw = makeCanvas(1024, 512);
      const cx = cw.getContext('2d');
      const bays = 10;
      const rows = 4;
      const bW = 102.4;
      const rH = 128;
      cx.fillStyle = '#0c1f38';
      cx.fillRect(0, 0, 1024, 512);
      for (let r = 0; r < rows; r += 1) {
        const y = r * rH;
        cx.fillStyle = '#0a1626';
        cx.fillRect(0, y + rH * 0.78, 1024, rH * 0.22);
        for (let b = 0; b < bays; b += 1) {
          const x = b * bW;
          if (Math.random() > 0.24) {
            const warm = Math.random() > 0.42;
            const ig = cx.createLinearGradient(x, y, x, y + rH * 0.78);
            if (warm) {
              ig.addColorStop(0, 'rgba(255,241,214,.78)');
              ig.addColorStop(0.35, 'rgba(214,198,172,.48)');
              ig.addColorStop(1, 'rgba(30,41,59,.65)');
            } else {
              ig.addColorStop(0, 'rgba(204,240,255,.72)');
              ig.addColorStop(0.4, 'rgba(108,168,214,.42)');
              ig.addColorStop(1, 'rgba(15,29,51,.7)');
            }
            cx.fillStyle = ig;
            cx.fillRect(x + 6, y + 6, bW - 12, rH * 0.72);
            cx.fillStyle = warm ? 'rgba(255,250,235,.92)' : 'rgba(224,246,255,.92)';
            cx.fillRect(x + 18, y + 12, bW - 36, 5);
            cx.fillStyle = 'rgba(15,23,42,.75)';
            cx.fillRect(x + 18, y + rH * 0.58, bW * 0.34, rH * 0.16);
            cx.fillRect(x + bW * 0.58, y + rH * 0.56, bW * 0.28, rH * 0.18);
            cx.fillStyle = 'rgba(125,211,252,.65)';
            cx.fillRect(x + 28, y + rH * 0.52, 16, 8);
            cx.fillRect(x + bW * 0.63, y + rH * 0.5, 14, 8);
          }
          cx.fillStyle = '#334155';
          cx.fillRect(x, y, 5, rH);
        }
        cx.fillStyle = '#475569';
        cx.fillRect(0, y, 1024, 4);
      }
      const curtainTex = makeTex(cw, 2, 2);
      curtainTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

      // Granite plaza texture
      const gc = makeCanvas(512, 512);
      const gx = gc.getContext('2d');
      gx.fillStyle = '#334155';
      gx.fillRect(0, 0, 512, 512);
      for (let yy = 0; yy < 512; yy += 64) {
        for (let xx = 0; xx < 512; xx += 64) {
          const sh = 44 + Math.floor(Math.random() * 18);
          gx.fillStyle = `rgb(${sh},${sh + 7},${sh + 18})`;
          gx.fillRect(xx + 2, yy + 2, 60, 60);
        }
      }
      const graniteTex = makeTex(gc, 6, 4);

      // Travertine planter texture
      const tc = makeCanvas(256, 256);
      const tx = tc.getContext('2d');
      tx.fillStyle = '#9aa3af';
      tx.fillRect(0, 0, 256, 256);
      tx.strokeStyle = 'rgba(30,41,59,.3)';
      tx.lineWidth = 2;
      for (let k = 0; k <= 256; k += 64) {
        tx.strokeRect(0, k, 256, 2);
        tx.strokeRect(k, 0, 2, 256);
      }
      const travTex = makeTex(tc, 2, 3);

      // Materials
      const alu = trackMat(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.25 }));
      const steel = trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.35 }));
      const trav = trackMat(new THREE.MeshStandardMaterial({ map: travTex, roughness: 0.8 }));
      const glassMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: curtainTex,
          emissiveMap: curtainTex,
          emissive: 0xffffff,
          emissiveIntensity: 0.55,
          metalness: 0.6,
          roughness: 0.18,
          envMapIntensity: 1.4,
        })
      );

      // HQ Group
      const hq = new THREE.Group();
      hq.position.z = -2;
      scene.add(hq);

      const box = (w, h, d, m, x, y, z, cast) => {
        const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), m);
        mesh.position.set(x, y, z);
        mesh.castShadow = Boolean(cast);
        mesh.receiveShadow = true;
        hq.add(mesh);
        return mesh;
      };

      const plazaW = 35;
      const plazaD = 25;
      const shaftW = 22;
      const shaftD = 10;
      const shaftH = 16;
      const shaftZ = -3;
      const roofY = 0.9 + shaftH;
      const parapetH = 2.25;

      box(
        plazaW,
        0.9,
        plazaD,
        trackMat(new THREE.MeshStandardMaterial({ map: graniteTex, roughness: 0.65, metalness: 0.12 })),
        0,
        0.45,
        0
      );

      // Low perimeter wall around the plaza, with a clear entrance at the front.
      const masonryCanvas = makeCanvas(512, 512);
      const masonryContext = masonryCanvas.getContext('2d');
      masonryContext.fillStyle = '#344252';
      masonryContext.fillRect(0, 0, 512, 512);
      for (let y = 0, row = 0; y < 512; y += 64, row += 1) {
        masonryContext.fillStyle = row % 2 === 0 ? '#3a4858' : '#303e4d';
        masonryContext.fillRect(0, y + 3, 512, 58);
        masonryContext.strokeStyle = 'rgba(9,18,30,.32)';
        masonryContext.lineWidth = 3;
        masonryContext.beginPath();
        masonryContext.moveTo(0, y);
        masonryContext.lineTo(512, y);
        masonryContext.stroke();
        for (let x = row % 2 === 0 ? 0 : -64; x < 512; x += 128) {
          masonryContext.beginPath();
          masonryContext.moveTo(x, y);
          masonryContext.lineTo(x, y + 64);
          masonryContext.stroke();
        }
      }
      for (let i = 0; i < 1600; i += 1) {
        const shade = 55 + Math.floor(Math.random() * 30);
        masonryContext.fillStyle = `rgba(${shade},${shade + 8},${shade + 18},.16)`;
        masonryContext.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 2, 1);
      }
      const masonryTexture = makeTex(masonryCanvas, 2, 1);
      const wallMat = trackMat(
        new THREE.MeshStandardMaterial({ map: masonryTexture, roughness: 0.9, metalness: 0.05 })
      );
      const wallCapMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.22, roughness: 0.62 })
      );
      const wallAccentMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x00d9ff,
          emissive: 0x00a8cc,
          emissiveIntensity: 0.22,
          metalness: 0.25,
          roughness: 0.5,
        })
      );
      const wallHeight = 1.55;
      const wallThickness = 0.42;
      const wallBaseY = 0.9;
      const wallSideX = plazaW / 2 - wallThickness / 2 - 0.15;
      const wallFrontZ = plazaD / 2 - wallThickness / 2 - 0.15;
      const wallBackZ = -wallFrontZ;
      const gateWidth = 12.5;

      const addWallSegment = (length, x, z, alongX) => {
        const width = alongX ? length : wallThickness;
        const depth = alongX ? wallThickness : length;
        box(width, wallHeight, depth, wallMat, x, wallBaseY + wallHeight / 2, z, true);
        box(
          width + (alongX ? 0 : 0.12),
          0.12,
          depth + (alongX ? 0.12 : 0),
          wallCapMat,
          x,
          wallBaseY + wallHeight + 0.06,
          z,
          true
        );
        box(
          width,
          0.04,
          depth,
          wallAccentMat,
          x,
          wallBaseY + wallHeight - 0.22,
          z,
          false
        );
      };

      const sideLength = plazaD - wallThickness - 0.3;
      addWallSegment(sideLength, -wallSideX, 0, false);
      addWallSegment(sideLength, wallSideX, 0, false);
      addWallSegment(plazaW - wallThickness - 0.3, 0, wallBackZ, true);

      const frontSegmentLength = (plazaW - gateWidth) / 2;
      const frontSegmentX = gateWidth / 2 + frontSegmentLength / 2;
      addWallSegment(frontSegmentLength, -frontSegmentX, wallFrontZ, true);
      addWallSegment(frontSegmentLength, frontSegmentX, wallFrontZ, true);

      const wallPostMat = wallCapMat;
      const postHeight = wallHeight + 0.26;
      const addWallPost = (x, z, height = postHeight, width = 0.62) => {
        box(
          width,
          height,
          width,
          wallPostMat,
          x,
          wallBaseY + height / 2,
          z,
          true
        );
      };

      [-9, -3, 3, 9].forEach((z) => {
        addWallPost(-wallSideX, z);
        addWallPost(wallSideX, z);
      });
      [-12, -6, 0, 6, 12].forEach((x) => addWallPost(x, wallBackZ));
      [-frontSegmentX, frontSegmentX].forEach((x) => addWallPost(x, wallFrontZ));

      const gatePillarHeight = 2.55;
      const gatePillarWidth = 0.92;
      [-gateWidth / 2, gateWidth / 2].forEach((x) => {
        addWallPost(x, wallFrontZ, gatePillarHeight, gatePillarWidth);
        box(
          1.08,
          0.14,
          1.08,
          wallCapMat,
          x,
          wallBaseY + gatePillarHeight + 0.07,
          wallFrontZ,
          true
        );
        box(
          0.07,
          1.55,
          0.04,
          wallAccentMat,
          x,
          wallBaseY + 1.45,
          wallFrontZ + 0.48,
          false
        );
      });

      const gateFrameMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.82, roughness: 0.28 })
      );
      const gateBarMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.3 })
      );
      const gateGoldMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0xd6b36a, metalness: 0.78, roughness: 0.26 })
      );
      const lanternFrameMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x273446, metalness: 0.72, roughness: 0.3 })
      );
      const lanternGlassMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xffd18c,
          emissive: 0xff9f43,
          emissiveIntensity: 0.72,
          roughness: 0.3,
          metalness: 0.08,
        })
      );
      [-gateWidth / 2, gateWidth / 2].forEach((x) => {
        const lanternY = wallBaseY + gatePillarHeight + 0.42;
        box(0.62, 0.08, 0.62, lanternFrameMat, x, lanternY - 0.28, wallFrontZ, true);
        box(0.38, 0.42, 0.38, lanternGlassMat, x, lanternY, wallFrontZ, false);
        box(0.62, 0.08, 0.62, lanternFrameMat, x, lanternY + 0.25, wallFrontZ, true);
        const lanternLight = new THREE.PointLight(0xffc477, 0.65, 6);
        lanternLight.position.set(x, lanternY, wallFrontZ);
        hq.add(lanternLight);
      });

      const gateLeafWidth = gateWidth / 2;
      const gateLeafHeight = 2.22;
      const gateFrontZ = wallFrontZ + gatePillarWidth / 2 + 0.08;

      const accessPostX = gateWidth / 2 + 1.05;
      const accessPostZ = gateFrontZ + 0.2;
      const accessScreenMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.8,
          metalness: 0.25,
          roughness: 0.28,
        })
      );
      box(0.48, 0.14, 0.5, gateFrameMat, accessPostX, wallBaseY + 0.07, accessPostZ, true);
      box(0.32, 1.08, 0.34, gateFrameMat, accessPostX, wallBaseY + 0.68, accessPostZ, true);
      box(0.22, 0.25, 0.035, accessScreenMat, accessPostX, wallBaseY + 0.86, accessPostZ + 0.19, false);
      box(0.1, 0.08, 0.04, gateGoldMat, accessPostX, wallBaseY + 0.57, accessPostZ + 0.19, false);

      const addGateLeaf = (hingeX, direction) => {
        const leaf = new THREE.Group();
        leaf.position.set(hingeX, wallBaseY, gateFrontZ);
        leaf.rotation.y = direction * Math.PI * 0.46;
        hq.add(leaf);

        const addGatePart = (geometry, material, x, y, z) => {
          const part = new THREE.Mesh(trackGeo(geometry), material);
          part.position.set(x, y, z);
          part.castShadow = true;
          part.receiveShadow = true;
          leaf.add(part);
          return part;
        };
        const leafCenterX = direction * gateLeafWidth / 2;
        const railDepth = 0.15;

        [0.12, 1.08, gateLeafHeight - 0.08].forEach((y) =>
          addGatePart(
            new THREE.BoxGeometry(gateLeafWidth, 0.12, railDepth),
            gateFrameMat,
            leafCenterX,
            y,
            0
          )
        );
        [0.08, gateLeafWidth - 0.08].forEach((x) =>
          addGatePart(
            new THREE.BoxGeometry(0.16, gateLeafHeight, railDepth),
            gateFrameMat,
            direction * x,
            gateLeafHeight / 2,
            0
          )
        );
        [0.38, 1.1, 1.82].forEach((y) =>
          addGatePart(
            new THREE.CylinderGeometry(0.11, 0.11, 0.18, 12),
            gateGoldMat,
            direction * 0.08,
            y,
            -0.02
          )
        );

        const barCount = 13;
        for (let i = 1; i <= barCount; i += 1) {
          const x = (gateLeafWidth / (barCount + 1)) * i;
          addGatePart(
            new THREE.BoxGeometry(0.055, 1.5, 0.065),
            gateBarMat,
            direction * x,
            1.03,
            0
          );
          addGatePart(
            new THREE.ConeGeometry(0.055, 0.16, 4),
            gateGoldMat,
            direction * x,
            1.88,
            0
          );
        }

        const medallion = addGatePart(
          new THREE.TorusGeometry(0.25, 0.035, 8, 20),
          gateGoldMat,
          leafCenterX,
          1.58,
          0.09
        );
        medallion.rotation.z = Math.PI / 4;
        addGatePart(
          new THREE.BoxGeometry(0.19, 0.19, 0.08),
          gateGoldMat,
          leafCenterX,
          1.58,
          0.1
        ).rotation.z = Math.PI / 4;

        [0.28, 1.08, 1.88].forEach((y) => {
          addGatePart(
            new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12),
            gateGoldMat,
            0,
            y,
            -0.03
          );
        });
      };

      addGateLeaf(-gateWidth / 2, 1);
      addGateLeaf(gateWidth / 2, -1);

      const guard = new THREE.Group();
      guard.position.set(gateWidth / 2 - 1.55, wallBaseY, wallFrontZ - 2.55);
      hq.add(guard);

      const guardUniformMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x17263b, roughness: 0.76 })
      );
      const guardPantsMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x101b2c, roughness: 0.84 })
      );
      const guardSkinMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0xb87953, roughness: 0.82 })
      );
      const guardBootMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x090f19, roughness: 0.68 })
      );
      const guardHiVisMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xe7bd53,
          emissive: 0x4c3510,
          emissiveIntensity: 0.2,
          roughness: 0.58,
        })
      );

      const addGuardPart = (geometry, material, x, y, z, scale) => {
        const part = new THREE.Mesh(trackGeo(geometry), material);
        part.position.set(x, y, z);
        if (scale) part.scale.set(scale[0], scale[1], scale[2]);
        part.castShadow = true;
        part.receiveShadow = true;
        guard.add(part);
        return part;
      };

      const addGuardLimb = (start, end, topRadius, bottomRadius, material) => {
        const from = new THREE.Vector3(start[0], start[1], start[2]);
        const to = new THREE.Vector3(end[0], end[1], end[2]);
        const direction = to.clone().sub(from);
        const limb = addGuardPart(
          new THREE.CylinderGeometry(topRadius, bottomRadius, direction.length(), 8),
          material,
          0,
          0,
          0
        );
        limb.position.copy(from).add(to).multiplyScalar(0.5);
        limb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
        return limb;
      };

      const addGuardSphere = (radius, material, x, y, z, scale) =>
        addGuardPart(new THREE.SphereGeometry(radius, 12, 10), material, x, y, z, scale);

      addGuardPart(new THREE.CylinderGeometry(0.25, 0.3, 0.62, 10), guardUniformMat, 0, 1.3, 0);
      addGuardPart(new THREE.CylinderGeometry(0.23, 0.25, 0.25, 10), guardPantsMat, 0, 0.84, 0);
      [-0.14, 0.14].forEach((x) => {
        addGuardLimb([x, 0.76, 0], [x, 0.19, 0.02], 0.085, 0.12, guardPantsMat);
        addGuardPart(
          new THREE.BoxGeometry(0.22, 0.15, 0.34),
          guardBootMat,
          x,
          0.09,
          0.08
        );
      });

      addGuardSphere(0.11, guardUniformMat, -0.27, 1.47, 0, [1.2, 1, 1]);
      addGuardSphere(0.11, guardUniformMat, 0.27, 1.47, 0, [1.2, 1, 1]);
      addGuardLimb([-0.29, 1.46, 0], [-0.38, 1.08, 0.04], 0.075, 0.1, guardUniformMat);
      addGuardLimb([-0.38, 1.08, 0.04], [-0.3, 0.84, 0.08], 0.06, 0.075, guardUniformMat);
      addGuardLimb([0.29, 1.46, 0], [0.4, 1.15, 0.08], 0.075, 0.1, guardUniformMat);
      addGuardLimb([0.4, 1.15, 0.08], [0.32, 1.02, 0.27], 0.06, 0.075, guardUniformMat);
      addGuardSphere(0.07, guardSkinMat, -0.3, 0.82, 0.09);
      addGuardSphere(0.07, guardSkinMat, 0.32, 1.02, 0.28);

      addGuardPart(new THREE.CylinderGeometry(0.075, 0.08, 0.14, 10), guardSkinMat, 0, 1.66, 0);
      addGuardSphere(0.17, guardSkinMat, 0, 1.85, 0.01, [0.92, 1.08, 0.9]);
      addGuardPart(new THREE.BoxGeometry(0.42, 0.05, 0.28), guardUniformMat, 0, 2.02, 0.035);
      addGuardPart(new THREE.BoxGeometry(0.32, 0.13, 0.25), guardUniformMat, 0, 2.09, -0.005);
      addGuardSphere(0.025, guardSkinMat, 0, 1.83, 0.16, [1, 1, 1.35]);
      [-0.065, 0.065].forEach((x) =>
        addGuardSphere(0.018, guardBootMat, x, 1.89, 0.15, [1, 0.8, 0.65])
      );

      [-0.12, 0.12].forEach((x) =>
        addGuardPart(
          new THREE.BoxGeometry(0.045, 0.49, 0.035),
          guardHiVisMat,
          x,
          1.31,
          0.27
        )
      );
      addGuardPart(
        new THREE.BoxGeometry(0.36, 0.055, 0.04),
        guardHiVisMat,
        0,
        1.15,
        0.28
      );
      addGuardPart(new THREE.BoxGeometry(0.5, 0.09, 0.31), gateFrameMat, 0, 1.02, 0.02);
      [-0.2, 0.2].forEach((x) =>
        addGuardPart(new THREE.BoxGeometry(0.11, 0.16, 0.1), guardUniformMat, x, 0.99, 0.12)
      );
      addGuardPart(new THREE.BoxGeometry(0.12, 0.18, 0.08), gateFrameMat, -0.22, 1.57, 0.17);
      addGuardPart(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6), gateFrameMat, -0.22, 1.74, 0.17);
      addGuardPart(new THREE.BoxGeometry(0.045, 0.045, 0.025), accessScreenMat, -0.22, 1.59, 0.22);
      addGuardPart(new THREE.BoxGeometry(0.12, 0.15, 0.035), gateGoldMat, 0.17, 1.47, 0.29);
      addGuardPart(new THREE.BoxGeometry(0.045, 0.07, 0.018), accessScreenMat, 0.17, 1.47, 0.312);
      addGuardPart(new THREE.BoxGeometry(0.12, 0.16, 0.08), gateFrameMat, -0.34, 1.48, 0.06);

      for (let s = 0; s < 3; s += 1) {
        box(11.5 + s * 0.9, 0.22, 1 + s * 0.5, alu, 0, 0.78 - s * 0.22, shaftZ + shaftD / 2 + 0.5 + s * 0.25 + 3);
      }

      box(shaftW, shaftH, shaftD, glassMat, 0, 0.9 + shaftH / 2, shaftZ, true);

      const facadeFrameMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.34 })
      );
      const facadeFrontZ = shaftZ + shaftD / 2 + 0.08;
      const facadeBackZ = shaftZ - shaftD / 2 - 0.08;
      for (let i = 0; i <= 10; i += 1) {
        const x = -shaftW / 2 + (shaftW / 10) * i;
        if (Math.abs(x) > 1.5) {
          box(0.055, shaftH, 0.12, facadeFrameMat, x, 0.9 + shaftH / 2, facadeFrontZ, false);
        }
        box(0.055, shaftH, 0.12, facadeFrameMat, x, 0.9 + shaftH / 2, facadeBackZ, false);
      }

      for (let i = 0; i <= 4; i += 1) {
        const z = shaftZ - shaftD / 2 + (shaftD / 4) * i;
        box(0.12, shaftH, 0.055, facadeFrameMat, -shaftW / 2 - 0.08, 0.9 + shaftH / 2, z, false);
        box(0.12, shaftH, 0.055, facadeFrameMat, shaftW / 2 + 0.08, 0.9 + shaftH / 2, z, false);
      }

      for (let floor = 1; floor < 4; floor += 1) {
        const floorY = 0.9 + (shaftH / 4) * floor;
        box(shaftW + 0.18, 0.1, 0.16, facadeFrameMat, 0, floorY, facadeFrontZ, false);
        box(shaftW + 0.18, 0.1, 0.16, facadeFrameMat, 0, floorY, facadeBackZ, false);
        box(0.16, 0.1, shaftD + 0.18, facadeFrameMat, -shaftW / 2 - 0.08, floorY, shaftZ, false);
        box(0.16, 0.1, shaftD + 0.18, facadeFrameMat, shaftW / 2 + 0.08, floorY, shaftZ, false);
      }

      const entryGlassMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x7dd3fc,
          emissive: 0x075985,
          emissiveIntensity: 0.22,
          metalness: 0.45,
          roughness: 0.16,
          transparent: true,
          opacity: 0.72,
        })
      );
      const entryCenterY = 2.28;
      const entryFrontZ = shaftZ + shaftD / 2 + 0.14;
      [-0.62, 0.62].forEach((x) => {
        box(1.18, 2.58, 0.08, entryGlassMat, x, entryCenterY, entryFrontZ, false);
        box(0.035, 0.38, 0.045, alu, x + (x < 0 ? 0.36 : -0.36), entryCenterY, entryFrontZ + 0.06, false);
      });
      [-1.34, 1.34].forEach((x) =>
        box(0.12, 2.9, 0.18, facadeFrameMat, x, 2.35, entryFrontZ, false)
      );
      box(2.8, 0.14, 0.18, facadeFrameMat, 0, 3.8, entryFrontZ, false);
      box(2.56, 0.48, 0.08, entryGlassMat, 0, 3.48, entryFrontZ, false);
      box(0.055, 2.58, 0.1, facadeFrameMat, 0, entryCenterY, entryFrontZ, false);
      box(2.78, 0.1, 0.24, alu, 0, 0.98, entryFrontZ, false);

      box(7.2, 0.2, 2.35, steel, 0, 4.08, shaftZ + shaftD / 2 + 1.15, true);
      box(7.36, 0.08, 2.48, alu, 0, 4.22, shaftZ + shaftD / 2 + 1.15, true);
      box(6.6, 0.035, 0.06, facadeFrameMat, 0, 3.97, shaftZ + shaftD / 2 + 2.3, false);
      [-3.25, 3.25].forEach((x) =>
        box(0.14, 2.95, 0.14, alu, x, 2.48, shaftZ + shaftD / 2 + 2.15, true)
      );
      const canopyLampMat = trackMat(
        new THREE.MeshBasicMaterial({ color: 0xffe6b3 })
      );
      const canopyZ = shaftZ + shaftD / 2 + 1.15;
      [-2.4, 0, 2.4].forEach((x) => {
        box(0.28, 0.035, 0.28, canopyLampMat, x, 3.965, canopyZ, false);
        const canopyLight = new THREE.PointLight(0xffd18a, 0.38, 4);
        canopyLight.position.set(x, 3.85, canopyZ);
        hq.add(canopyLight);
      });

      box(shaftW + 0.8, 0.35, shaftD + 0.8, alu, 0, roofY + 0.17, shaftZ);

      // Parapet, penthouse, solar panels, spire & beacon
      box(shaftW + 1.6, parapetH, shaftD + 0.75, steel, 0, roofY + parapetH / 2, shaftZ, true);
      box(shaftW + 1.9, 0.2, shaftD + 1.05, alu, 0, roofY + parapetH + 0.1, shaftZ);

      const pentY = roofY + parapetH + 0.2;
      box(13.2, 2.2, 5.6, glassMat, 0, pentY + 1.1, shaftZ, true);
      box(13.8, 0.22, 6.2, alu, 0, pentY + 2.3, shaftZ);

      const solar = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x172554,
          metalness: 0.75,
          roughness: 0.18,
          emissive: 0x0c4a6e,
          emissiveIntensity: 0.2,
        })
      );
      [-8.2, 8.2].forEach((px) => {
        for (let i = -1; i <= 1; i += 1) {
          const panel = box(2.6, 0.08, 1.4, solar, px, pentY + 0.45, shaftZ + i * 2.1, true);
          panel.rotation.x = 0.28;
        }
      });

      const spire = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.06, 0.22, 5.5, 14)), alu);
      spire.position.set(4.5, pentY + 5.1, shaftZ - 1.4);
      hq.add(spire);

      const beacon = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.24, 16, 16)),
        trackMat(new THREE.MeshBasicMaterial({ color: 0x00f0ff }))
      );
      beacon.position.set(4.5, pentY + 8, shaftZ - 1.4);
      hq.add(beacon);

      const beaconLight = new THREE.PointLight(0x00f0ff, 2, 22);
      beaconLight.position.copy(beacon.position);
      hq.add(beaconLight);

      const lobby = new THREE.PointLight(0xffedd5, 2.2, 20);
      lobby.position.set(0, 3.2, shaftZ + shaftD / 2 + 3);
      hq.add(lobby);

      // Reflecting pools
      const poolMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0e7490,
          metalness: 0.55,
          roughness: 0.08,
          clearcoat: 1,
          envMapIntensity: 1.6,
        })
      );
      const pools = [];
      [-9.8, 9.8].forEach((px) => {
        box(7.2, 0.28, 3.6, steel, px, 1.04, 7.2);
        const geo = trackGeo(new THREE.PlaneGeometry(6.7, 3.1, 24, 12));
        geo.rotateX(-Math.PI / 2);
        const base = geo.attributes.position.array.slice();
        const mesh = new THREE.Mesh(geo, poolMat);
        mesh.position.set(px, 1.2, 7.2);
        hq.add(mesh);
        pools.push({ geo, base });
      });

      // Swaying plaza trees
      const barkCanvas = makeCanvas(256, 512);
      const barkContext = barkCanvas.getContext('2d');
      barkContext.fillStyle = '#58402f';
      barkContext.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 36; i += 1) {
        const x = (i / 36) * 256;
        barkContext.strokeStyle = i % 3 === 0 ? 'rgba(27,18,14,.38)' : 'rgba(190,139,92,.14)';
        barkContext.lineWidth = i % 3 === 0 ? 3 : 1;
        barkContext.beginPath();
        barkContext.moveTo(x, 0);
        barkContext.lineTo(x + Math.sin(i * 2.4) * 8, 512);
        barkContext.stroke();
      }
      const barkTexture = makeTex(barkCanvas);
      const barkM = trackMat(
        new THREE.MeshStandardMaterial({ map: barkTexture, roughness: 0.94 })
      );
      const soilMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x352d23, roughness: 1 })
      );
      const leafMats = [0x1d4d32, 0x28643a, 0x367944, 0x4b8548].map((color) =>
        trackMat(new THREE.MeshStandardMaterial({ color, roughness: 0.88 }))
      );
      const foliageGeo = trackGeo(new THREE.SphereGeometry(1, 16, 12));
      const trees = [];

      const addTree = (x, z, sc, seed) => {
        const gp = new THREE.Group();
        gp.position.set(x, 0.9, z);
        hq.add(gp);

        const pl = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2, 0.36, 2)), trav);
        pl.position.y = 0.18;
        pl.castShadow = true;
        pl.receiveShadow = true;
        gp.add(pl);
        const soil = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.7, 0.06, 1.7)), soilMat);
        soil.position.y = 0.38;
        soil.receiveShadow = true;
        gp.add(soil);
        for (let i = 0; i < 5; i += 1) {
          const angle = (i / 5) * Math.PI * 2 + seed;
          const shrub = new THREE.Mesh(
            foliageGeo,
            leafMats[(i + Math.floor(seed * 2)) % leafMats.length]
          );
          shrub.position.set(Math.cos(angle) * 0.68, 0.61, Math.sin(angle) * 0.68);
          shrub.scale.set(0.28, 0.2, 0.28);
          shrub.castShadow = true;
          gp.add(shrub);
        }

        const piv = new THREE.Group();
        piv.position.y = 0.36;
        gp.add(piv);

        const tr = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.1 * sc, 0.25 * sc, 3.7 * sc, 9)),
          barkM
        );
        tr.position.y = 1.85 * sc;
        tr.castShadow = true;
        piv.add(tr);

        for (let i = 0; i < 5; i += 1) {
          const a = (i / 5) * Math.PI * 2 + seed;
          const start = new THREE.Vector3(
            0,
            (1.8 + (i % 2) * 0.38) * sc,
            0
          );
          const end = new THREE.Vector3(
            Math.cos(a) * 1.2 * sc,
            (3.45 + (i % 3) * 0.16) * sc,
            Math.sin(a) * 1.2 * sc
          );
          const branchDirection = end.clone().sub(start);
          const branch = new THREE.Mesh(
            trackGeo(
              new THREE.CylinderGeometry(
                0.045 * sc,
                0.095 * sc,
                branchDirection.length(),
                7
              )
            ),
            barkM
          );
          branch.position.copy(start).add(end).multiplyScalar(0.5);
          branch.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            branchDirection.normalize()
          );
          branch.castShadow = true;
          piv.add(branch);
        }

        for (let i = 0; i < 11; i += 1) {
          const a = (i / 6) * Math.PI * 2 + seed;
          const top = i === 0;
          const inner = i > 6;
          const rad = top ? 0 : (inner ? 0.48 : 0.9) * sc;
          const wobble = Math.sin(seed * 8 + i * 2.7);
          const size = (top ? 0.88 : inner ? 0.62 : 0.72) * sc;
          const crown = new THREE.Mesh(
            foliageGeo,
            leafMats[(i + Math.floor(seed * 2)) % leafMats.length]
          );
          crown.position.set(
            Math.cos(a) * rad,
            (top ? 4.55 : inner ? 3.55 + wobble * 0.12 : 3.78 + wobble * 0.18) * sc,
            Math.sin(a) * rad
          );
          crown.scale.set(size * 1.16, size * (0.88 + Math.abs(wobble) * 0.14), size);
          crown.rotation.set(wobble * 0.16, a, Math.cos(seed + i) * 0.14);
          crown.castShadow = true;
          piv.add(crown);
        }

        for (let i = 0; i < 20; i += 1) {
          const angle = i * 2.399963 + seed;
          const radius = (0.58 + (i % 4) * 0.11) * sc;
          const size = (0.2 + (i % 3) * 0.035) * sc;
          const cluster = new THREE.Mesh(
            foliageGeo,
            leafMats[(i + Math.floor(seed * 3)) % leafMats.length]
          );
          cluster.position.set(
            Math.cos(angle) * radius,
            (3.45 + (i % 5) * 0.17) * sc,
            Math.sin(angle) * radius
          );
          cluster.scale.set(size * 1.25, size * 0.82, size);
          cluster.rotation.y = angle;
          cluster.castShadow = true;
          piv.add(cluster);
        }

        trees.push({ piv, ph: seed * 2.3, amp: 0.014 / Math.max(0.75, sc) });
      };

      addTree(-13.8, 4.2, 1.05, 1.1);
      addTree(13.8, 4.2, 1.05, 2.4);
      addTree(-13.8, -1.8, 1.2, 3.7);
      addTree(13.8, -1.8, 1.2, 4.9);
      addTree(-6.2, 8.6, 0.92, 6.2);
      addTree(6.2, 8.6, 0.92, 7.5);

      const asphaltCanvas = makeCanvas(256, 256);
      const asphaltContext = asphaltCanvas.getContext('2d');
      asphaltContext.fillStyle = '#252b33';
      asphaltContext.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1800; i += 1) {
        const shade = 55 + Math.floor(Math.random() * 45);
        asphaltContext.fillStyle = `rgba(${shade},${shade},${shade},.2)`;
        asphaltContext.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1);
      }
      const asphaltTexture = makeTex(asphaltCanvas, 4, 2);
      const asphaltMat = trackMat(
        new THREE.MeshStandardMaterial({ map: asphaltTexture, roughness: 0.96, metalness: 0.02 })
      );
      const parkingLineMat = trackMat(
        new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.78 })
      );
      const tireMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x11151a, roughness: 0.94, metalness: 0.02 })
      );
      const rimMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0xb9c2ca, roughness: 0.28, metalness: 0.88 })
      );
      const carTrimMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x161e27, roughness: 0.4, metalness: 0.45 })
      );
      const carGlassMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x28445a,
          metalness: 0.35,
          roughness: 0.12,
          transparent: true,
          opacity: 0.82,
          clearcoat: 0.8,
        })
      );
      const headlightMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xfff1cc,
          emissive: 0xffc66d,
          emissiveIntensity: 0.55,
          roughness: 0.22,
        })
      );
      const taillightMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xb91c2c,
          emissive: 0x7f1020,
          emissiveIntensity: 0.4,
          roughness: 0.3,
        })
      );
      const plateMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5, metalness: 0.1 })
      );
      const carPaintMats = [
        trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0x173b58,
            metalness: 0.68,
            roughness: 0.23,
            clearcoat: 0.95,
            clearcoatRoughness: 0.16,
          })
        ),
        trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0xaab4bd,
            metalness: 0.74,
            roughness: 0.2,
            clearcoat: 0.9,
            clearcoatRoughness: 0.18,
          })
        ),
      ];

      box(22, 0.08, 9.2, asphaltMat, 0, 0.94, 18.6, false);
      [-10.65, -7.35, 7.35, 10.65].forEach((x) =>
        box(0.065, 0.012, 7.8, parkingLineMat, x, 0.987, 18.6, false)
      );
      [-9, 9].forEach((x) => box(3.2, 0.012, 0.065, parkingLineMat, x, 0.987, 15.15, false));

      const addParkedCar = (x, z, paintMat, isSuv) => {
        const car = new THREE.Group();
        car.position.set(x, 0.98, z);
        hq.add(car);

        const addPart = (geometry, material, px, py, pz, rotation = null) => {
          const part = new THREE.Mesh(trackGeo(geometry), material);
          part.position.set(px, py, pz);
          if (rotation) part.rotation.set(rotation.x || 0, rotation.y || 0, rotation.z || 0);
          part.castShadow = true;
          part.receiveShadow = true;
          car.add(part);
          return part;
        };
        const addBox = (w, h, d, material, px, py, pz, rotation = null) =>
          addPart(new THREE.BoxGeometry(w, h, d), material, px, py, pz, rotation);

        const cabinHeight = isSuv ? 0.78 : 0.68;
        const cabinY = isSuv ? 1.2 : 1.15;
        addBox(2.05, 0.58, 4.35, paintMat, 0, 0.56, 0);
        addBox(1.98, 0.2, 1.35, paintMat, 0, 0.78, -1.48);
        addBox(1.94, 0.18, 0.86, paintMat, 0, 0.76, 1.63);
        addBox(isSuv ? 1.8 : 1.72, cabinHeight, 2.02, paintMat, 0, cabinY, -0.02);
        addBox(isSuv ? 1.72 : 1.62, 0.08, 1.72, paintMat, 0, cabinY + cabinHeight / 2 + 0.035, -0.02);

        addBox(1.53, 0.55, 0.035, carGlassMat, 0, cabinY + 0.02, -0.94, { x: 0.48 });
        addBox(1.48, 0.48, 0.035, carGlassMat, 0, cabinY - 0.01, 0.9, { x: -0.45 });
        [-1, 1].forEach((side) => {
          [-0.48, 0.46].forEach((windowZ) =>
            addBox(0.035, 0.46, 0.68, carGlassMat, side * 0.86, cabinY + 0.015, windowZ)
          );
          addBox(0.07, cabinHeight, 0.09, paintMat, side * 0.87, cabinY, 0);
          addBox(0.025, 0.015, 1.5, carTrimMat, side * 1.03, 0.57, -0.04);
          addBox(0.18, 0.045, 0.055, rimMat, side * 1.045, 0.72, -0.12);
          addBox(0.2, 0.13, 0.24, paintMat, side * 1.08, 1.16, -0.64);
          addBox(0.24, 0.09, 0.15, carTrimMat, side * 1.13, 1.13, -0.68);
        });

        addBox(1.9, 0.17, 0.16, carTrimMat, 0, 0.49, -2.16);
        addBox(1.9, 0.17, 0.16, carTrimMat, 0, 0.49, 2.16);
        addBox(0.72, 0.2, 0.045, carTrimMat, 0, 0.64, -2.19);
        addBox(0.78, 0.11, 0.045, plateMat, 0, 0.45, -2.25);
        addBox(0.58, 0.1, 0.045, plateMat, 0, 0.45, 2.24);
        [-0.69, 0.69].forEach((side) => {
          addBox(0.42, 0.18, 0.045, headlightMat, side, 0.73, -2.19);
          addBox(0.28, 0.28, 0.045, taillightMat, side * 0.78, 0.71, 2.19);
          addBox(0.045, 0.19, 0.035, carTrimMat, side * 0.52, 0.69, -2.22);
          addBox(0.035, 0.25, 0.025, carTrimMat, side * 0.86, 0.69, 2.215);
        });

        [-1, 1].forEach((side) => {
          [-1.36, 1.34].forEach((wheelZ) => {
            const tire = addPart(new THREE.CylinderGeometry(0.34, 0.34, 0.27, 24), tireMat, side * 1.02, 0.34, wheelZ);
            tire.rotation.z = Math.PI / 2;
            const rim = addPart(new THREE.CylinderGeometry(0.205, 0.205, 0.285, 20), rimMat, side * 1.03, 0.34, wheelZ);
            rim.rotation.z = Math.PI / 2;
            const hub = addPart(new THREE.CylinderGeometry(0.075, 0.075, 0.3, 16), carTrimMat, side * 1.04, 0.34, wheelZ);
            hub.rotation.z = Math.PI / 2;
            const rimRing = addPart(new THREE.TorusGeometry(0.205, 0.022, 7, 20), rimMat, side * 1.17, 0.34, wheelZ, { y: Math.PI / 2 });
            for (let spokeIndex = 0; spokeIndex < 5; spokeIndex += 1) {
              const angle = (spokeIndex / 5) * Math.PI * 2;
              addBox(
                0.025,
                0.035,
                0.16,
                rimMat,
                side * 1.18,
                0.34 + Math.sin(angle) * 0.09,
                wheelZ + Math.cos(angle) * 0.09,
                { x: angle }
              );
            }
            rimRing.castShadow = false;
          });
        });

        if (isSuv) {
          [-0.62, 0.62].forEach((side) =>
            addBox(0.055, 0.045, 1.55, carTrimMat, side, cabinY + cabinHeight / 2 + 0.1, -0.02)
          );
        }
      };

      addParkedCar(-9, 18.6, carPaintMats[0], false);
      addParkedCar(9, 18.6, carPaintMats[1], true);

      // Marquee sign (redrawn once document.fonts.ready resolves)
      const mc = makeCanvas(3072, 512);
      const mx = mc.getContext('2d');
      const signTex = trackTex(new THREE.CanvasTexture(mc));
      signTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      signTex.encoding = THREE.sRGBEncoding;

      const drawMarqueeSign = () => {
        mx.clearRect(0, 0, 3072, 512);
        mx.fillStyle = '#071124';
        mx.fillRect(0, 0, 3072, 512);
        mx.strokeStyle = '#00f0ff';
        mx.lineWidth = 10;
        mx.strokeRect(20, 20, 3032, 472);
        mx.lineWidth = 22;
        mx.lineJoin = 'round';
        mx.lineCap = 'round';
        mx.beginPath();
        mx.moveTo(150, 145);
        mx.lineTo(255, 375);
        mx.lineTo(360, 145);
        mx.stroke();
        mx.textAlign = 'left';
        mx.textBaseline = 'middle';
        mx.fillStyle = '#fff';
        mx.font = 'bold 148px "Space Grotesk", Arial, sans-serif';
        mx.fillText('VERTEX', 440, 185);
        mx.fillStyle = '#38f8ff';
        mx.font = 'bold 94px "Inter", Arial, sans-serif';
        mx.fillText('WORKFORCE SOLUTIONS LLC', 440, 345);
        signTex.needsUpdate = true;
      };

      drawMarqueeSign();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!fontsCancelled && !disposed) {
            drawMarqueeSign();
          }
        });
      }

      const signMat = trackMat(new THREE.MeshBasicMaterial({ map: signTex }));
      const signGeo = trackGeo(new THREE.PlaneGeometry(22.2, 2.25));
      const sf = new THREE.Mesh(signGeo, signMat);
      sf.position.set(0, roofY + parapetH / 2, shaftZ + (shaftD + 0.75) / 2 + 0.05);
      hq.add(sf);

      const sb = new THREE.Mesh(signGeo, signMat);
      sb.position.set(0, roofY + parapetH / 2, shaftZ - (shaftD + 0.75) / 2 - 0.05);
      sb.rotation.y = Math.PI;
      hq.add(sb);

      // Tide ground + wireframe + particles
      const gGeo = trackGeo(new THREE.PlaneGeometry(260, 260, 90, 90));
      gGeo.rotateX(-Math.PI / 2);
      const posAttr = gGeo.attributes.position;
      const baseCoords = posAttr.array.slice();

      const ground = new THREE.Mesh(
        gGeo,
        trackMat(new THREE.MeshStandardMaterial({ color: 0x0a1a33, roughness: 0.5, metalness: 0.4 }))
      );
      ground.position.y = -1.2;
      ground.receiveShadow = true;
      scene.add(ground);

      const wireMaterial = trackMat(
        new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.14 })
      );
      const wire = new THREE.Mesh(gGeo, wireMaterial);
      wire.position.y = -1.18;
      scene.add(wire);

      const particleMaterial = trackMat(
        new THREE.PointsMaterial({ color: 0x00f0ff, size: 0.22, transparent: true, opacity: 0.7, sizeAttenuation: true })
      );
      const pts = new THREE.Points(gGeo, particleMaterial);
      pts.position.y = -1.15;
      scene.add(pts);

      // OrbitControls & interaction state
      const cCyan = new THREE.Color(0x00f0ff);
      const cInd = new THREE.Color(0x6366f1);
      const cAq = new THREE.Color(0x38bdf8);
      const act = new THREE.Color();

      let tmx = 0;
      let tmy = 0;
      let cmx = 0;
      let cmy = 0;
      let tScroll = 0;
      let cScroll = 0;

      const hqTarget = new THREE.Vector3(0, 12.3, -2);
      targetRef.current = hqTarget;

      controls = new THREE.OrbitControls(camera, canvas);
      controls.target.copy(hqTarget);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.minDistance = 18;
      controls.maxDistance = 72;
      controls.maxPolarAngle = Math.PI * 0.49;
      controls.enabled = orbitModeRef.current;
      controlsRef.current = controls;

      handleControlStart = () => {
        if (orbitModeRef.current) onDraggingChange(true);
      };
      handleControlEnd = () => {
        onDraggingChange(false);
      };
      controls.addEventListener('start', handleControlStart);
      controls.addEventListener('end', handleControlEnd);

      handlePointerMove = (e) => {
        if (orbitModeRef.current) return;
        tmx = (e.clientX / window.innerWidth) * 2 - 1;
        tmy = -(e.clientY / window.innerHeight) * 2 + 1;
      };

      const updateScroll = () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        tScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      };
      handleScroll = updateScroll;
      updateScroll();

      handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        updateScroll();
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        if (disposed) return;
        rafId = window.requestAnimationFrame(animate);

        const t = clock.getElapsedTime();
        cmx += (tmx - cmx) * 0.05;
        cmy += (tmy - cmy) * 0.05;
        cScroll += (tScroll - cScroll) * 0.055;

        const amp = 1.6 + Math.sin(cScroll * Math.PI) * 1.3;
        const ws = t * 0.65;
        const arr = posAttr.array;
        for (let i = 0; i < arr.length; i += 3) {
          const x = baseCoords[i];
          const z = baseCoords[i + 2];
          const dx = Math.max(0, Math.abs(x) - 17.5);
          const dz = Math.max(0, Math.abs(z + 2) - 12.5);
          const mask = Math.min(1, Math.hypot(dx, dz) / 8.5);
          arr[i + 1] =
            (Math.sin(x * 0.095 + ws + cScroll * 3) * amp + Math.cos(z * 0.11 + ws * 0.85) * amp * 0.65) * mask;
        }
        posAttr.needsUpdate = true;

        if (cScroll < 0.5) act.copy(cCyan).lerp(cInd, cScroll * 2);
        else act.copy(cInd).lerp(cAq, (cScroll - 0.5) * 2);
        particleMaterial.color.copy(act);
        wireMaterial.color.copy(act);

        const pulse = Math.sin(t * 4.2) * 0.5 + 0.5;
        beaconLight.intensity = 1 + pulse * 2.5;
        beacon.scale.setScalar(0.86 + pulse * 0.32);

        trees.forEach((tr) => {
          tr.piv.rotation.z = Math.sin(t * 1.45 + tr.ph) * tr.amp;
          tr.piv.rotation.x = Math.cos(t * 1.15 + tr.ph * 0.8) * tr.amp * 0.7;
        });

        pools.forEach((p, n) => {
          const a = p.geo.attributes.position;
          const A = a.array;
          const B = p.base;
          for (let i = 0; i < A.length; i += 3) {
            A[i + 1] =
              B[i + 1] + Math.sin(B[i] * 2.2 + t * 2.1 + n) * 0.015 + Math.cos(B[i + 2] * 3 + t * 1.7) * 0.012;
          }
          a.needsUpdate = true;
        });

        if (orbitModeRef.current) {
          controls.update();
        } else {
          const ang = cScroll * Math.PI * 1.25 + cmx * 0.18;
          const rad = 42 - Math.sin(cScroll * Math.PI) * 7;
          const h = 13.5 + Math.sin(cScroll * Math.PI * 2) * 3.2 + cmy * 1.8;
          camera.position.x += (Math.sin(ang) * rad - camera.position.x) * 0.07;
          camera.position.y += (h - camera.position.y) * 0.07;
          camera.position.z += (Math.cos(ang) * rad - 2 - camera.position.z) * 0.07;
          camera.lookAt(0, 10 + cScroll * 1.5, -2);
        }

        renderer.render(scene, camera);
        markSceneReady();
      };

      animate();
    }

    initScene().catch((err) => {
      console.warn('Three.js scene initialization failed:', err);
      markSceneReady();
    });

    return () => {
      disposed = true;
      fontsCancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (handlePointerMove) window.removeEventListener('pointermove', handlePointerMove);
      if (handleScroll) window.removeEventListener('scroll', handleScroll);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (controls) {
        if (handleControlStart) controls.removeEventListener('start', handleControlStart);
        if (handleControlEnd) controls.removeEventListener('end', handleControlEnd);
        controls.dispose();
      }
      if (pmremTarget) pmremTarget.dispose();
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      disposables.textures.forEach((t) => t.dispose());
      if (renderer) {
        renderer.dispose();
      }
      if (scene) {
        scene.clear();
      }
      onDraggingChange(false);
    };
  }, [onDraggingChange, onSceneReady]);

  const canvasCursorClass = orbitMode
    ? 'pointer-events-auto cursor-grab active:cursor-grabbing'
    : 'pointer-events-none cursor-default';

  return (
    <>
      <canvas
        ref={canvasRef}
        id="webgl-canvas"
        className={`fixed inset-0 w-screen h-screen z-0 block ${canvasCursorClass}`}
      />
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(5,8,20,.28) 0%, rgba(5,8,20,.76) 100%)',
        }}
      />
    </>
  );
}

// Top navigation bar with responsive mobile drawer.
function Navbar({ mobileMenuOpen, onToggleMobile, onCloseMobile, theme, onToggleTheme }) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 bg-[#050814]/70 backdrop-blur-xl border-b border-white/[0.08]"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" onClick={onCloseMobile} className="flex items-center gap-3">
            <img
              src={vertexLogo}
              alt="Vertex Workforce Solutions LLC"
              className="block h-auto w-[168px] object-contain sm:w-[208px] md:w-[220px]"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-[#00f0ff] transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="/contact"
              className="hidden sm:inline-flex px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#00f0ff] to-[#6366f1] text-[#050814] hover:opacity-95 transition-opacity"
            >
              Partner with us
            </a>
            <button
              type="button"
              onClick={onToggleMobile}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2.5 rounded-xl border border-white/10 text-slate-200 hover:border-[#00f0ff]/50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050814]/95">
          <div className="px-4 py-4 space-y-2 text-slate-200">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className="block px-4 py-2.5 rounded-xl hover:bg-white/5 hover:text-[#00f0ff] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

// Root application component.
function HomePage({ theme, onToggleTheme }) {
  const [activeTab, setActiveTab] = useState('vetting');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [orbitMode, setOrbitMode] = useState(false);
  const [orbitDragging, setOrbitDragging] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const { isLoading, onSceneReady } = useSceneLoading();

  useEffect(() => {
    ensureFontsLoaded();
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('active'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentFeature = FEATURE_TABS[activeTab] || FEATURE_TABS.vetting;
  const glassCardClass =
    'bg-[#0a0f24]/50 backdrop-blur-xl border border-white/[0.09] shadow-[0_8px_32px_rgba(0,0,0,0.37)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00f0ff]/40 hover:shadow-[0_12px_40px_rgba(0,240,255,0.14)] hover:bg-[#0c1430]/65';

  return (
    <div
      aria-busy={isLoading}
      className="min-h-screen bg-[#050814] text-white font-sans antialiased overflow-x-hidden selection:bg-[#00f0ff]/30 selection:text-[#00f0ff]"
    >
      <style>{`
        :root { color-scheme: dark; }
        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #050814; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #00f0ff, #6366f1); border-radius: 4px; }
        .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.8s, transform 0.8s; }
        .reveal.active { opacity: 1; transform: none; }
        .text-gradient {
          background: linear-gradient(135deg, #fff 0%, #00f0ff 55%, #6366f1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @keyframes scrollWheel {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(10px); opacity: 0; }
        }
        .scroll-wheel { animation: scrollWheel 1.6s infinite ease-in-out; }
        @media (prefers-reduced-motion: reduce) {
          .reveal { transition: none; }
          .scroll-wheel { animation: none; }
        }
      `}</style>

      {/* Fixed 3D HQ Background */}
      <HeadquartersCanvas
        orbitMode={orbitMode}
        resetSignal={resetSignal}
        onDraggingChange={setOrbitDragging}
        onSceneReady={onSceneReady}
      />
      <SceneLoadingOverlay isLoading={isLoading} />

      {/* Floating 3D HQ Orbit Controls */}
      <div className="fixed bottom-6 left-4 sm:left-6 z-50 flex flex-wrap items-center gap-2 max-w-[calc(100vw-2rem)]">
        <button
          type="button"
          onClick={() => setOrbitMode((prev) => !prev)}
          className={`${glassCardClass} border-[#00f0ff]/40 rounded-full px-4 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm font-display font-semibold cursor-pointer ${
            orbitDragging ? 'cursor-grabbing' : ''
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-pulse" />
          <span>{orbitMode ? 'Exit 3D orbit view' : 'Inspect 3D HQ'}</span>
        </button>

        {orbitMode && (
          <>
            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              className={`${glassCardClass} rounded-full px-3.5 py-2.5 text-xs font-display font-semibold text-slate-200 cursor-pointer`}
            >
              Reset view
            </button>
            <div className={`${glassCardClass} rounded-full px-3.5 py-2 text-xs text-[#00f0ff]`}>
              Drag to rotate · Scroll to zoom
            </div>
          </>
        )}
      </div>

      {/* Main Content Layer */}
      <div
        className={`relative z-10 flex flex-col min-h-screen transition-opacity duration-300 ${
          orbitMode ? 'opacity-[0.08] pointer-events-none select-none' : 'opacity-100'
        }`}
      >
        <Navbar
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobile={() => setMobileMenuOpen((prev) => !prev)}
          onCloseMobile={() => setMobileMenuOpen(false)}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pt-24 pb-16">
          <div className="max-w-5xl mx-auto">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full ${glassCardClass} text-xs sm:text-sm font-medium text-[#00f0ff] mb-8`}>
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
              Next-generation IT staffing & digital consulting
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] mb-6">
              Connecting <span className="text-gradient">elite IT talent</span>
              <br className="hidden sm:block" /> with next-gen enterprises
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed mb-10 font-light">
              Vertex Workforce Solutions LLC bridges the gap between ambitious organizations and top-tier technology specialists, powering scalable engineering, cloud transformation, and resilient digital operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/solutions"
                className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-[#050814] bg-gradient-to-r from-[#00f0ff] to-[#6366f1] hover:opacity-95 transition-opacity"
              >
                Explore solutions
              </a>
              <a href="/contact" className={`w-full sm:w-auto px-8 py-4 rounded-full font-semibold ${glassCardClass}`}>
                Hire talent
              </a>
            </div>
          </div>

          <a
            href="#impact"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-300 hover:text-[#00f0ff] transition-colors"
          >
            <span className="text-[11px] uppercase tracking-[0.25em] font-medium">Scroll</span>
            <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
              <div className="w-1 h-2 bg-[#00f0ff] rounded-full scroll-wheel" />
            </div>
          </a>
        </section>

        {/* Impact Stats Section */}
        <section id="impact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className={`${glassCardClass} rounded-3xl p-8 sm:p-12 reveal`}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display font-bold text-4xl sm:text-5xl text-gradient">{stat.value}</div>
                    <div className="text-slate-200 font-medium">{stat.label}</div>
                    <div className="text-xs text-slate-400">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Home capabilities overview */}
        <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center reveal">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#00f0ff]">
                What we do
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
                Talent and technology <span className="text-gradient">for every stage.</span>
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg">
                From finding specialized people to modernizing cloud platforms, explore the ways
                Vertex can help your organization move forward.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {SOLUTIONS.map((solution, index) => (
                <article
                  key={solution.title}
                  className={`${glassCardClass} flex h-full flex-col rounded-3xl p-7 sm:p-8`}
                >
                  <span className="mb-4 text-sm font-semibold tracking-[0.18em] text-[#00f0ff]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{solution.title}</h3>
                  <p className="mt-4 flex-grow leading-7 text-slate-300">{solution.desc}</p>
                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
                    {solution.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden="true" className="text-[#00f0ff]">✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/solutions"
                    className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#00f0ff] transition-colors hover:text-white"
                  >
                    Explore this solution <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About Interactive Tabs Section */}
        <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-6 reveal">
                <span className="text-[#00f0ff] font-display text-sm uppercase tracking-[0.2em] font-semibold">
                  Why Vertex
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                  Built for speed, <span className="text-gradient">precision & scale</span>
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
                  Technology transformations succeed or fail based on the people driving them. We remove hiring friction by pairing deep technical vetting with agile workforce strategies.
                </p>
                <div className="space-y-3 pt-2">
                  {[
                    { key: 'vetting', label: 'Multi-stage technical vetting' },
                    { key: 'agility', label: 'Agile global delivery model' },
                    { key: 'partnership', label: 'Transparent partnership & compliance' },
                  ].map((tab) => {
                    const isActive = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`w-full text-left px-5 py-4 rounded-2xl border font-display font-semibold cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#00f0ff]/10 border-[#00f0ff]/55 text-white'
                            : 'border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 reveal">
                <div className={`${glassCardClass} rounded-3xl p-8 sm:p-10 min-h-[340px] flex flex-col justify-center`}>
                  <div className="inline-flex w-fit px-3.5 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-xs font-semibold uppercase tracking-wider mb-5">
                    {currentFeature.badge}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl mb-4">{currentFeature.title}</h3>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 font-light">
                    {currentFeature.desc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm text-slate-200">
                    <span>{currentFeature.point1}</span>
                    <span>{currentFeature.point2}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter navLinks={NAV_LINKS} solutions={SOLUTIONS} />
      </div>

    </div>
  );
}

function ContactRoute({ theme, onToggleTheme }) {
  const { isLoading, onSceneReady } = useSceneLoading();

  return (
    <div aria-busy={isLoading} className="min-h-screen bg-[#050814]">
      <HeadquartersCanvas
        orbitMode={false}
        resetSignal={0}
        onDraggingChange={noop}
        onSceneReady={onSceneReady}
      />
      <ContactPage
        theme={theme}
        onToggleTheme={onToggleTheme}
        navLinks={NAV_LINKS}
        solutions={SOLUTIONS}
      />
      <SceneLoadingOverlay isLoading={isLoading} />
    </div>
  );
}

function SolutionsRoute({ theme, onToggleTheme }) {
  const { isLoading, onSceneReady } = useSceneLoading();

  return (
    <div aria-busy={isLoading} className="min-h-screen bg-[#050814]">
      <HeadquartersCanvas
        orbitMode={false}
        resetSignal={0}
        onDraggingChange={noop}
        onSceneReady={onSceneReady}
      />
      <SolutionsPage
        theme={theme}
        onToggleTheme={onToggleTheme}
        navLinks={NAV_LINKS}
        solutions={SOLUTIONS}
        featureHighlights={Object.values(FEATURE_TABS)}
        stats={STATS}
      />
      <SceneLoadingOverlay isLoading={isLoading} />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    window.localStorage.getItem('vertex-theme') === 'light' ? 'light' : 'dark'
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('vertex-theme', theme);
  }, [theme]);

  const onToggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/contact') return <ContactRoute theme={theme} onToggleTheme={onToggleTheme} />;
  if (path === '/solutions') return <SolutionsRoute theme={theme} onToggleTheme={onToggleTheme} />;
  return <HomePage theme={theme} onToggleTheme={onToggleTheme} />;
}