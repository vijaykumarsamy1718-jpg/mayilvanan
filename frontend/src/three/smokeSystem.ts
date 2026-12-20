import * as THREE from 'three';

export interface SmokeSystemHandle {
  group: THREE.Group;
  update: (elapsed: number, pointerX: number, pointerY: number) => void;
  dispose: () => void;
}

const SMOKE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Faster, high-contrast domain-warped FBM billowing smoke shader with unmistakable directional flow
function buildSmokeFragmentShader(octaves: number): string {
  return /* glsl */ `
    uniform float uTime;
    uniform float uOpacity;
    uniform float uSeed;
    uniform vec2 uFlow;
    uniform vec3 uColorPrimary;
    uniform vec3 uColorSecondary;
    uniform vec3 uColorHighlight;

    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float value = 0.0;
      float amp = 0.54;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < ${octaves}; i++) {
        value += amp * noise(p);
        p = rot * p * 2.06 + vec2(1.7, 9.2);
        amp *= 0.5;
      }
      return value;
    }

    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;

      // Soft elliptical edge mask so rectangular bounds never appear
      float dist = length(centered * vec2(2.04, 2.1));
      float edgeMask = smoothstep(1.0, 0.14, dist);
      if (edgeMask <= 0.001) discard;

      float t = uTime * 0.65 + uSeed;
      vec2 p = uv * vec2(2.9, 2.4) + uFlow * t;

      // Double domain warp drives visibly curling, rolling smoke eddies
      vec2 warpA = vec2(
        fbm(p + vec2(t * 0.35, -t * 0.55)),
        fbm(p + vec2(5.2 - t * 0.3, -t * 0.42))
      );
      vec2 warpB = vec2(
        fbm(p + 2.35 * warpA + vec2(1.7 + t * 0.25, -t * 0.65)),
        fbm(p + 2.35 * warpA + vec2(8.3 - t * 0.22, -t * 0.48))
      );

      float density = fbm(p + 2.2 * warpB);
      float wisps = smoothstep(0.24, 0.78, density);
      float brightRibbons = smoothstep(0.42, 0.88, warpB.x * 0.55 + density * 0.6);

      float alpha = wisps * edgeMask * uOpacity;
      if (alpha <= 0.003) discard;

      float colorMix = clamp(warpA.y * 0.8 + (1.0 - uv.y) * 0.35, 0.0, 1.0);
      vec3 baseCol = mix(uColorPrimary, uColorSecondary, colorMix);
      vec3 finalCol = mix(baseCol, uColorHighlight, brightRibbons * 0.62);

      gl_FragColor = vec4(finalCol, alpha);
    }
  `;
}

/**
 * Generates a high-DPI 512x512 organic multi-lobed billowing smoke puff sprite texture
 * so drifting 3D smoke clouds look wispy and volumetric rather than circular blobs.
 */
function createBillowingSmokePuffTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);

  // Layer asymmetrical soft vapor lobes to form a natural curling smoke cloud
  const lobes = [
    { x: 256, y: 256, r: 190, a: 0.26 },
    { x: 195, y: 230, r: 135, a: 0.24 },
    { x: 320, y: 225, r: 140, a: 0.22 },
    { x: 245, y: 175, r: 120, a: 0.2 },
    { x: 285, y: 310, r: 135, a: 0.22 },
    { x: 185, y: 300, r: 115, a: 0.18 },
    { x: 345, y: 278, r: 105, a: 0.18 },
    { x: 235, y: 265, r: 95, a: 0.28 },
    { x: 292, y: 205, r: 85, a: 0.22 },
  ];

  lobes.forEach((l) => {
    const grad = ctx.createRadialGradient(l.x, l.y, l.r * 0.06, l.x, l.y, l.r);
    grad.addColorStop(0, `rgba(255, 255, 255, ${l.a})`);
    grad.addColorStop(0.45, `rgba(225, 245, 255, ${l.a * 0.55})`);
    grad.addColorStop(0.78, `rgba(180, 225, 255, ${l.a * 0.18})`);
    grad.addColorStop(1, 'rgba(180, 225, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

interface SmokePlumeSpec {
  pos: [number, number, number];
  rot: [number, number, number];
  size: [number, number];
  flow: [number, number];
  seed: number;
  opacity: number;
  primaryHex: number;
  secondaryHex: number;
  highlightHex: number;
  renderOrder: number;
  parallaxScale: number;
  swaySpeed: number;
  swayAmp: number;
}

interface DriftingPuff {
  mesh: THREE.Mesh;
  material: THREE.MeshBasicMaterial;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  phase: number;
  speed: number;
  startScale: number;
  endScale: number;
  rotSpeed: number;
  baseOpacity: number;
  waveAmp: number;
  waveFreq: number;
  parallaxScale: number;
}

/**
 * Builds a dynamic moving 3D smoke system combining:
 * 1) Flowing domain-warped GLSL billowing smoke plumes behind the portrait & chrome deck
 * 2) Continuously drifting, rising, expanding 3D smoke cloud puffs that visibly glide across the stage
 */
export function createCinematicSmokeSystem(options: {
  isSoftwareGl: boolean;
  isMobile: boolean;
}): SmokeSystemHandle {
  const { isSoftwareGl, isMobile } = options;
  const group = new THREE.Group();

  const octaves = isSoftwareGl ? 3 : isMobile ? 4 : 5;
  const fragmentShader = buildSmokeFragmentShader(octaves);

  const sharedPlaneGeo = new THREE.PlaneGeometry(1, 1);
  const puffTexture = createBillowingSmokePuffTexture();
  const shaderMaterials: THREE.ShaderMaterial[] = [];
  const puffMaterials: THREE.MeshBasicMaterial[] = [];

  // ---------------------------------------------------------------------------
  // LAYER A: Flowing GLSL Volumetric Billowing Plumes
  // ---------------------------------------------------------------------------
  const specs: SmokePlumeSpec[] = [
    // Hero Left-Behind Rising Electric Cyan-Blue Smoke (kept subtle & shifted right to stay clear of left copy)
    {
      pos: [-0.25, 0.55, -0.58],
      rot: [0, 0.14, 0.05],
      size: [6.0, 5.2],
      flow: [-0.52, -0.92],
      seed: 1.4,
      opacity: 0.3,
      primaryHex: 0x0284c7,
      secondaryHex: 0x38bdf8,
      highlightHex: 0xbae6fd,
      renderOrder: 2,
      parallaxScale: 0.25,
      swaySpeed: 0.55,
      swayAmp: 0.28,
    },
    // Hero Right-Behind Rising & Swirling Cyan-Blue Smoke
    {
      pos: [3.25, 0.4, -0.68],
      rot: [0, -0.16, -0.05],
      size: [6.4, 5.2],
      flow: [0.56, -0.88],
      seed: 7.2,
      opacity: 0.36,
      primaryHex: 0x0ea5e9,
      secondaryHex: 0x2563eb,
      highlightHex: 0x7dd3fc,
      renderOrder: 2,
      parallaxScale: 0.28,
      swaySpeed: 0.5,
      swayAmp: 0.3,
    },
    // Hero Upper Halo Crown Rising Plume
    {
      pos: [1.35, 2.05, -0.95],
      rot: [0.05, 0, 0],
      size: [7.6, 4.4],
      flow: [0.24, -1.05],
      seed: 13.7,
      opacity: 0.26,
      primaryHex: 0x0369a1,
      secondaryHex: 0x38bdf8,
      highlightHex: 0xe0f2fe,
      renderOrder: 2,
      parallaxScale: 0.22,
      swaySpeed: 0.42,
      swayAmp: 0.24,
    },
    // Foreground Lower Chrome Deck Rolling Mist (drifts briskly across bottom floor)
    {
      pos: [0.9, -2.05, 1.2],
      rot: [-0.22, 0.04, 0],
      size: [9.6, 2.9],
      flow: [-0.95, -0.25],
      seed: 21.3,
      opacity: 0.28,
      primaryHex: 0x0ea5e9,
      secondaryHex: 0xf97316,
      highlightHex: 0x7dd3fc,
      renderOrder: 8,
      parallaxScale: 0.4,
      swaySpeed: 0.62,
      swayAmp: 0.24,
    },
    // Lower-Left Orb Warm Amber + Cyan Smoke Tendril
    {
      pos: [-2.85, -1.85, 1.48],
      rot: [-0.14, 0.24, 0],
      size: [4.5, 2.6],
      flow: [0.68, -0.74],
      seed: 31.8,
      opacity: 0.26,
      primaryHex: 0xf97316,
      secondaryHex: 0x38bdf8,
      highlightHex: 0xfdba74,
      renderOrder: 8,
      parallaxScale: 0.34,
      swaySpeed: 0.68,
      swayAmp: 0.18,
    },
    // Scene 02 Services Atmospheric Drifting Smoke
    {
      pos: [9.2, -0.35, -14.8],
      rot: [0, -0.25, 0],
      size: [11.6, 6.2],
      flow: [-0.52, -0.68],
      seed: 44.5,
      opacity: 0.18,
      primaryHex: 0x1d4ed8,
      secondaryHex: 0x7c3aed,
      highlightHex: 0x38bdf8,
      renderOrder: 1,
      parallaxScale: 0.16,
      swaySpeed: 0.38,
      swayAmp: 0.26,
    },
    // Scene 03 Projects Atmospheric Drifting Smoke
    {
      pos: [-7.6, -0.2, -25.8],
      rot: [0, 0.24, 0],
      size: [11.8, 6.4],
      flow: [0.48, -0.62],
      seed: 58.1,
      opacity: 0.18,
      primaryHex: 0x0284c7,
      secondaryHex: 0x6d28d9,
      highlightHex: 0x7dd3fc,
      renderOrder: 1,
      parallaxScale: 0.16,
      swaySpeed: 0.36,
      swayAmp: 0.24,
    },
    // Scene 04 Contact Portal Convergence Smoke
    {
      pos: [0.0, -0.4, -36.5],
      rot: [0, 0, 0],
      size: [13.2, 7.2],
      flow: [0.28, -0.78],
      seed: 73.6,
      opacity: 0.2,
      primaryHex: 0x0ea5e9,
      secondaryHex: 0xf97316,
      highlightHex: 0xfdba74,
      renderOrder: 1,
      parallaxScale: 0.18,
      swaySpeed: 0.42,
      swayAmp: 0.28,
    },
  ];

  const activeSpecs = isSoftwareGl || isMobile ? specs.slice(0, 5) : specs;

  const animatedPlumes: {
    mesh: THREE.Mesh;
    baseX: number;
    baseY: number;
    spec: SmokePlumeSpec;
  }[] = [];

  activeSpecs.forEach((spec) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: spec.opacity },
        uSeed: { value: spec.seed },
        uFlow: { value: new THREE.Vector2(spec.flow[0], spec.flow[1]) },
        uColorPrimary: { value: new THREE.Color(spec.primaryHex) },
        uColorSecondary: { value: new THREE.Color(spec.secondaryHex) },
        uColorHighlight: { value: new THREE.Color(spec.highlightHex) },
      },
      vertexShader: SMOKE_VERTEX_SHADER,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
    });

    const mesh = new THREE.Mesh(sharedPlaneGeo, mat);
    mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    mesh.scale.set(spec.size[0], spec.size[1], 1);
    mesh.renderOrder = spec.renderOrder;
    mesh.frustumCulled = false;

    group.add(mesh);
    shaderMaterials.push(mat);
    animatedPlumes.push({
      mesh,
      baseX: spec.pos[0],
      baseY: spec.pos[1],
      spec,
    });
  });

  // ---------------------------------------------------------------------------
  // LAYER B: Physically Drifting, Rising & Expanding 3D Smoke Cloud Puffs
  // ---------------------------------------------------------------------------
  const driftingPuffs: DriftingPuff[] = [];

  const spawnPuff = (config: {
    start: [number, number, number];
    end: [number, number, number];
    phase: number;
    speed: number;
    startScale: number;
    endScale: number;
    rotSpeed: number;
    colorHex: number;
    opacity: number;
    renderOrder: number;
    waveAmp: number;
    waveFreq: number;
    parallaxScale: number;
  }) => {
    const mat = new THREE.MeshBasicMaterial({
      map: puffTexture,
      color: config.colorHex,
      transparent: true,
      opacity: config.opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      fog: false,
    });

    const mesh = new THREE.Mesh(sharedPlaneGeo, mat);
    mesh.renderOrder = config.renderOrder;
    mesh.frustumCulled = false;
    group.add(mesh);
    puffMaterials.push(mat);

    driftingPuffs.push({
      mesh,
      material: mat,
      startPos: new THREE.Vector3(...config.start),
      endPos: new THREE.Vector3(...config.end),
      phase: config.phase,
      speed: config.speed,
      startScale: config.startScale,
      endScale: config.endScale,
      rotSpeed: config.rotSpeed,
      baseOpacity: config.opacity,
      waveAmp: config.waveAmp,
      waveFreq: config.waveFreq,
      parallaxScale: config.parallaxScale,
    });
  };

  // 1) Continuously rolling floor smoke gliding across the lower chrome deck & recliner base
  const floorPuffCount = isSoftwareGl || isMobile ? 6 : 10;
  const floorColors = [0x38bdf8, 0x0ea5e9, 0x7dd3fc, 0xfb923c, 0x38bdf8];
  for (let i = 0; i < floorPuffCount; i++) {
    const lane = (i % 3) - 1;
    spawnPuff({
      start: [-3.8, -2.35 + lane * 0.28, 1.05 + (i % 4) * 0.22],
      end: [6.8, -1.75 + lane * 0.32, 1.25 + (i % 4) * 0.22],
      phase: i / floorPuffCount,
      speed: 0.11 + (i % 3) * 0.028,
      startScale: 2.2 + (i % 3) * 0.4,
      endScale: 3.8 + (i % 3) * 0.55,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 4) * 0.04),
      colorHex: floorColors[i % floorColors.length],
      opacity: i % 5 === 3 ? 0.16 : 0.2,
      renderOrder: 8,
      waveAmp: 0.24,
      waveFreq: 2.4,
      parallaxScale: 0.38,
    });
  }

  // 2) Rising electric cyan-blue smoke billows curling upward behind the portrait & neon halo
  const risePuffCount = isSoftwareGl || isMobile ? 6 : 12;
  const riseColors = [0x0ea5e9, 0x38bdf8, 0x60a5fa, 0x7dd3fc];
  for (let i = 0; i < risePuffCount; i++) {
    const spreadX = -0.8 + ((i * 1.15) % 5.6);
    const driftX = (i % 2 === 0 ? 1 : -1) * (0.8 + (i % 3) * 0.4);
    spawnPuff({
      start: [spreadX, -1.35, -0.45 - (i % 4) * 0.18],
      end: [spreadX + driftX, 3.65, -0.75 - (i % 4) * 0.18],
      phase: (i + 0.35) / risePuffCount,
      speed: 0.13 + (i % 4) * 0.025,
      startScale: 2.1 + (i % 3) * 0.38,
      endScale: 4.4 + (i % 3) * 0.5,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.18 + (i % 3) * 0.05),
      colorHex: riseColors[i % riseColors.length],
      opacity: 0.22,
      renderOrder: 2,
      waveAmp: 0.42,
      waveFreq: 2.0,
      parallaxScale: 0.26,
    });
  }

  // 3) Subtle drifting scene wisps across Scenes 02, 03 & 04
  if (!isSoftwareGl && !isMobile) {
    const deepZones: {
      cx: number;
      cy: number;
      cz: number;
      color: number;
    }[] = [
      { cx: 8.8, cy: -1.2, cz: -14.0, color: 0x60a5fa },
      { cx: 9.2, cy: -0.6, cz: -14.4, color: 0xa855f7 },
      { cx: -7.4, cy: -1.1, cz: -25.0, color: 0x38bdf8 },
      { cx: -7.0, cy: -0.5, cz: -25.4, color: 0x818cf8 },
      { cx: 0.0, cy: -1.5, cz: -35.6, color: 0xfb923c },
      { cx: 0.0, cy: -1.0, cz: -36.0, color: 0x38bdf8 },
    ];

    deepZones.forEach((zone, i) => {
      spawnPuff({
        start: [zone.cx - 4.8, zone.cy, zone.cz],
        end: [zone.cx + 4.8, zone.cy + 1.8, zone.cz],
        phase: (i * 0.29) % 1,
        speed: 0.09 + (i % 2) * 0.03,
        startScale: 3.4,
        endScale: 5.8,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.12,
        colorHex: zone.color,
        opacity: 0.14,
        renderOrder: 1,
        waveAmp: 0.35,
        waveFreq: 1.8,
        parallaxScale: 0.16,
      });
    });
  }

  const update = (elapsed: number, pointerX: number, pointerY: number) => {
    // 1. Update flowing GLSL smoke sheets
    for (let i = 0; i < shaderMaterials.length; i++) {
      shaderMaterials[i].uniforms.uTime.value = elapsed;
      const p = animatedPlumes[i];
      p.mesh.position.x =
        p.baseX +
        Math.sin(elapsed * p.spec.swaySpeed + p.spec.seed) * p.spec.swayAmp +
        pointerX * p.spec.parallaxScale;
      p.mesh.position.y =
        p.baseY +
        Math.cos(elapsed * p.spec.swaySpeed * 0.8 + p.spec.seed) *
          (p.spec.swayAmp * 0.55) +
        pointerY * (p.spec.parallaxScale * 0.45);
    }

    // 2. Update physically drifting, expanding, rotating 3D smoke puffs
    for (let i = 0; i < driftingPuffs.length; i++) {
      const puff = driftingPuffs[i];
      const raw = puff.phase + elapsed * puff.speed;
      const t = raw - Math.floor(raw); // Smooth continuous loop [0..1)

      const x =
        THREE.MathUtils.lerp(puff.startPos.x, puff.endPos.x, t) +
        Math.sin(t * Math.PI * puff.waveFreq + puff.phase * 6.28) *
          puff.waveAmp +
        pointerX * puff.parallaxScale;
      const y =
        THREE.MathUtils.lerp(puff.startPos.y, puff.endPos.y, t) +
        Math.cos(t * Math.PI * puff.waveFreq + puff.phase * 4.5) *
          (puff.waveAmp * 0.45) +
        pointerY * (puff.parallaxScale * 0.4);
      const z = THREE.MathUtils.lerp(puff.startPos.z, puff.endPos.z, t);

      const scale = THREE.MathUtils.lerp(puff.startScale, puff.endScale, t);
      // Smooth bell-curve envelope: gently fades in on spawn, holds peak mid-flight, dissolves cleanly at edge
      const envelope = Math.sin(t * Math.PI);
      const smoothFade = envelope * envelope;

      puff.mesh.position.set(x, y, z);
      puff.mesh.scale.set(scale, scale, 1);
      puff.mesh.rotation.z = puff.phase * 6.28 + elapsed * puff.rotSpeed;
      puff.material.opacity = puff.baseOpacity * smoothFade;
    }
  };

  const dispose = () => {
    sharedPlaneGeo.dispose();
    puffTexture.dispose();
    shaderMaterials.forEach((m) => m.dispose());
    puffMaterials.forEach((m) => m.dispose());
  };

  return { group, update, dispose };
}
