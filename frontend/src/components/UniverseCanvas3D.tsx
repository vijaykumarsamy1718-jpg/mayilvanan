import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HERO_CONCEPT_IMAGE, SAMPLE_PROJECTS } from '../data/portfolioData';
import {
  createCityWindowTexture,
  createHoloCodeTexture,
  createPlanetTexture,
  createServicePanelTexture,
  loadSharpPortraitTexture,
} from '../three/proceduralTextures';
import {
  createFresnelRimMaterial,
  createOpticalGlassMaterial,
  createPanelGlazeMaterial,
} from '../three/glassMaterials';
import { createCinematicSmokeSystem } from '../three/smokeSystem';

export interface UniverseScrollState {
  /** Section-anchored continuous scene track [0..3]:
   *  0 = Scene 01 Intro, 1 = Scene 02 Services, 2 = Scene 03 Projects, 3 = Scene 04 Contact */
  cameraTrack: number;
  /** Active discrete scene index [0..3] */
  sceneIndex: number;
  /** Normalized scroll velocity for subtle cinematic FOV & camera roll */
  scrollVelocity?: number;
}

interface UniverseCanvas3DProps {
  scrollStateRef: React.MutableRefObject<UniverseScrollState>;
}

// Pre-allocated math helpers outside animation loop (Zero GC)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _camPos = new THREE.Vector3();
const _camLook = new THREE.Vector3();
const _desiredPos = new THREE.Vector3();
const _desiredLook = new THREE.Vector3();

// 4-Scene Camera Waypoints anchored cleanly to each section
const CAMERA_KEYFRAMES = [
  // Scene 01 – Introduction (Portrait cockpit, planet, digital city & Fresnel glass W orb)
  {
    pos: new THREE.Vector3(0.0, 0.28, 9.0),
    look: new THREE.Vector3(0.35, -0.05, 0.0),
  },
  // Scene 02 – Services (Camera frames the floating 3D optical-glass service panels up close)
  {
    pos: new THREE.Vector3(7.1, 0.48, -5.8),
    look: new THREE.Vector3(8.8, 0.15, -12.6),
  },
  // Scene 03 – Projects (Camera glides right into the 3D 4:3 holographic website mockup screens)
  {
    pos: new THREE.Vector3(-4.9, 0.6, -16.0),
    look: new THREE.Vector3(-7.4, 0.35, -23.4),
  },
  // Scene 04 – Contact (Wide convergence framing where all 3D orbital rings & Fresnel orb unite)
  {
    pos: new THREE.Vector3(0.0, 0.55, -25.8),
    look: new THREE.Vector3(0.0, 0.15, -34.2),
  },
];

// Centripetal Catmull-Rom splines pass smoothly through all 4 keyframes without sharp corners
const CAMERA_POS_CURVE = new THREE.CatmullRomCurve3(
  CAMERA_KEYFRAMES.map((k) => k.pos),
  false,
  'centripetal',
  0.5
);
const CAMERA_LOOK_CURVE = new THREE.CatmullRomCurve3(
  CAMERA_KEYFRAMES.map((k) => k.look),
  false,
  'centripetal',
  0.5
);

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Builds a multi-part 3D Glowing Optical Fresnel Glass Orb housing an extruded glowing "W" prism.
 */
function buildGlowingWOrb(
  isSoftwareGl: boolean,
  geometries: THREE.BufferGeometry[],
  materials: THREE.Material[]
): { group: THREE.Group; wMesh: THREE.Mesh; ringLight: THREE.Mesh } {
  const group = new THREE.Group();

  // Machined brushed titanium circular pedestal
  const baseGeo = new THREE.CylinderGeometry(0.95, 1.1, 0.34, 48);
  const baseMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e253d,
    metalness: 0.95,
    roughness: 0.18,
    clearcoat: 0.85,
    envMapIntensity: 1.6,
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.y = -0.84;
  baseMesh.castShadow = !isSoftwareGl;
  baseMesh.receiveShadow = !isSoftwareGl;
  group.add(baseMesh);

  // Upper chrome bevel collar
  const bevelGeo = new THREE.TorusGeometry(0.94, 0.045, 20, 64);
  const bevelMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 1.8,
  });
  const bevelMesh = new THREE.Mesh(bevelGeo, bevelMat);
  bevelMesh.rotation.x = Math.PI / 2;
  bevelMesh.position.y = -0.68;
  group.add(bevelMesh);

  // Warm sunset-orange luminous energy ring
  const collarGeo = new THREE.TorusGeometry(0.83, 0.05, 20, 64);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xffedd5,
    emissive: 0xf97316,
    emissiveIntensity: 2.4,
    roughness: 0.2,
    metalness: 0.25,
    fog: false,
  });
  const ringLight = new THREE.Mesh(collarGeo, collarMat);
  ringLight.rotation.x = Math.PI / 2;
  ringLight.position.y = -0.64;
  group.add(ringLight);

  // Optical glass crystal sphere (refraction + clearcoat specular reflection)
  const domeGeo = new THREE.SphereGeometry(0.87, 48, 36);
  const domeMat = createOpticalGlassMaterial(isSoftwareGl, {
    tintHex: 0xe0e7ff,
    attenuationHex: 0x7c3aed,
    ior: 1.52,
    thickness: 1.4,
    softwareOpacity: 0.28,
  });
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.renderOrder = 6;
  group.add(domeMesh);

  // Additive Fresnel glass rim shell (Electric Blue crown -> Warm Orange base)
  const fresnelGeo = new THREE.SphereGeometry(0.895, 48, 36);
  const fresnelMat = createFresnelRimMaterial({
    primaryColor: 0x60a5fa,
    secondaryColor: 0xfb923c,
    power: 3.1,
    intensity: 1.25,
  });
  const fresnelMesh = new THREE.Mesh(fresnelGeo, fresnelMat);
  fresnelMesh.renderOrder = 7;
  group.add(fresnelMesh);

  // Extruded geometric 3D "W" emblem glowing warm golden-orange inside the crystal orb
  const wShape = new THREE.Shape();
  wShape.moveTo(-0.46, 0.3);
  wShape.lineTo(-0.32, 0.3);
  wShape.lineTo(-0.18, -0.14);
  wShape.lineTo(-0.04, 0.24);
  wShape.lineTo(0.06, 0.24);
  wShape.lineTo(0.2, -0.14);
  wShape.lineTo(0.34, 0.3);
  wShape.lineTo(0.48, 0.3);
  wShape.lineTo(0.27, -0.32);
  wShape.lineTo(0.14, -0.32);
  wShape.lineTo(0.01, 0.04);
  wShape.lineTo(-0.12, -0.32);
  wShape.lineTo(-0.25, -0.32);
  wShape.closePath();

  const wGeo = new THREE.ExtrudeGeometry(wShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  wGeo.center();
  const wMat = new THREE.MeshStandardMaterial({
    color: 0xfff7ed,
    emissive: 0xf97316,
    emissiveIntensity: 2.3,
    roughness: 0.2,
    metalness: 0.35,
    fog: false,
  });
  const wMesh = new THREE.Mesh(wGeo, wMat);
  wMesh.position.y = -0.01;
  wMesh.renderOrder = 4;
  group.add(wMesh);

  geometries.push(baseGeo, bevelGeo, collarGeo, domeGeo, fresnelGeo, wGeo);
  materials.push(baseMat, bevelMat, collarMat, domeMat, fresnelMat, wMat);

  return { group, wMesh, ringLight };
}

export const UniverseCanvas3D: React.FC<UniverseCanvas3DProps> = ({
  scrollStateRef,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const computePixelRatio = () => {
      if (isSoftwareGl) return 1;
      // Preserve crisp Retina clarity on desktop & mobile without excessive GPU fill cost
      const cap = window.innerWidth < 768 ? 1.75 : 2.0;
      return Math.min(window.devicePixelRatio || 1, cap);
    };

    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(computePixelRatio());
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl && !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x060710, 1);

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060710);
    // Gentle far-horizon linear fog ONLY beyond 34 units — keeps all 4 active scenes 100% sharp!
    scene.fog = new THREE.Fog(0x060710, 34, 88);

    // Studio PBR environment reflections (RoomEnvironment + PMREMGenerator)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.035);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const computeBaseFov = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      return aspect < 1 ? Math.min(72, 42 + (1 - aspect) * 46) : 42;
    };
    let baseFov = computeBaseFov(width, height);
    const camera = new THREE.PerspectiveCamera(baseFov, width / height, 0.1, 145);
    camera.position.copy(CAMERA_KEYFRAMES[0].pos);
    _camPos.copy(CAMERA_KEYFRAMES[0].pos);
    _camLook.copy(CAMERA_KEYFRAMES[0].look);
    camera.lookAt(_camLook);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Signature Purple + Electric Blue + Warm Sunset Orange Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x16122c, 0.95);
    scene.add(hemiLight);

    const electricBlueKey = new THREE.DirectionalLight(0x60a5fa, 2.35);
    electricBlueKey.position.set(8, 10, 10);
    if (!isSoftwareGl && !isMobile) {
      electricBlueKey.castShadow = true;
      electricBlueKey.shadow.mapSize.set(1024, 1024);
      electricBlueKey.shadow.camera.near = 1;
      electricBlueKey.shadow.camera.far = 42;
      electricBlueKey.shadow.camera.left = -12;
      electricBlueKey.shadow.camera.right = 12;
      electricBlueKey.shadow.camera.top = 12;
      electricBlueKey.shadow.camera.bottom = -12;
      electricBlueKey.shadow.bias = -0.0005;
      electricBlueKey.shadow.normalBias = 0.02;
    }
    scene.add(electricBlueKey);

    const purpleRim = new THREE.DirectionalLight(0xa855f7, 2.25);
    purpleRim.position.set(-10, 7, -8);
    scene.add(purpleRim);

    const orangeHorizonLight = new THREE.PointLight(0xf97316, 4.8, 40, 1.5);
    orangeHorizonLight.position.set(-5.0, -1.1, 3.2);
    scene.add(orangeHorizonLight);

    const servicesAccentLight = new THREE.PointLight(0x8b5cf6, 4.4, 28, 1.4);
    servicesAccentLight.position.set(8.6, 2.4, -10.0);
    scene.add(servicesAccentLight);

    const servicesWarmRim = new THREE.PointLight(0xfb923c, 3.2, 22, 1.5);
    servicesWarmRim.position.set(12.2, -1.2, -11.8);
    scene.add(servicesWarmRim);

    const projectsAccentLight = new THREE.PointLight(0x38bdf8, 4.4, 28, 1.4);
    projectsAccentLight.position.set(-6.8, 2.4, -20.2);
    scene.add(projectsAccentLight);

    const contactPortalLight = new THREE.PointLight(0xfb923c, 5.4, 34, 1.45);
    contactPortalLight.position.set(0, 1.2, -32.8);
    scene.add(contactPortalLight);

    // Resource trackers for strict disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // =========================================================================
    // 1. COSMIC STARFIELD (Sharp pinpoint stars, fog disabled)
    // =========================================================================
    const starCount = isMobile ? 320 : 520;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starPalette = [0x93c5fd, 0xc4b5fd, 0xfdba74, 0xf8fafc];

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (((i * 73) % 1000) / 1000 - 0.5) * 72;
      starPositions[i * 3 + 1] = (((i * 41) % 1000) / 1000 - 0.4) * 36;
      starPositions[i * 3 + 2] = -(((i * 97) % 1000) / 1000) * 62 + 10;
      _color.setHex(starPalette[i % starPalette.length]);
      starColors[i * 3] = _color.r;
      starColors[i * 3 + 1] = _color.g;
      starColors[i * 3 + 2] = _color.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
      fog: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    geometries.push(starGeo);
    materials.push(starMat);

    // =========================================================================
    // 2. HIGH-DPI LUMINOUS DIGITAL PLANET + FRESNEL ATMOSPHERIC LIMB
    // =========================================================================
    const planetGroup = new THREE.Group();
    planetGroup.position.set(0.6, 2.3, -16.8);

    const planetTex = createPlanetTexture(maxAnisotropy);
    textures.push(planetTex);

    const planetGeo = new THREE.SphereGeometry(5.1, 64, 48);
    const planetMat = new THREE.MeshStandardMaterial({
      map: planetTex,
      roughness: 0.48,
      metalness: 0.16,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.28,
      fog: false,
    });
    const planetMesh = new THREE.Mesh(planetGeo, planetMat);
    planetGroup.add(planetMesh);

    // Crisp Fresnel atmospheric glow limb (does not wash out planet interior!)
    const atmosGeo = new THREE.SphereGeometry(5.32, 48, 36);
    const atmosMat = createFresnelRimMaterial({
      primaryColor: 0x38bdf8,
      secondaryColor: 0x8b5cf6,
      power: 3.4,
      intensity: 1.15,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    planetGroup.add(atmosMesh);

    const planetRingGeo = new THREE.TorusGeometry(6.75, 0.04, 20, 144);
    const planetRingMat = new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.1,
      metalness: 0.85,
      roughness: 0.2,
      fog: false,
    });
    const planetRing = new THREE.Mesh(planetRingGeo, planetRingMat);
    planetRing.rotation.set(Math.PI * 0.42, 0.22, 0);
    planetGroup.add(planetRing);

    scene.add(planetGroup);
    geometries.push(planetGeo, atmosGeo, planetRingGeo);
    materials.push(planetMat, atmosMat, planetRingMat);

    // =========================================================================
    // 3. FUTURISTIC DIGITAL CITY SKYLINE (High-DPI Crisp Window Facades)
    // =========================================================================
    const cityTex = createCityWindowTexture(maxAnisotropy);
    textures.push(cityTex);

    const towerCount = isMobile ? 58 : 88;
    const towerGeo = new THREE.BoxGeometry(1, 1, 1);
    const towerMat = new THREE.MeshStandardMaterial({
      color: 0x0f142a,
      map: cityTex,
      emissiveMap: cityTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.92,
      roughness: 0.34,
      metalness: 0.72,
    });
    const cityInstanced = new THREE.InstancedMesh(towerGeo, towerMat, towerCount);

    for (let i = 0; i < towerCount; i++) {
      const t = i / (towerCount - 1);
      const angle = (t - 0.5) * Math.PI * 1.18;
      const radius = 14.5 + ((i * 19) % 10) * 1.45;
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * radius - 3.5;
      const h = 1.6 + ((i * 37) % 100) * 0.068;
      const w = 0.42 + ((i * 13) % 5) * 0.14;
      const d = 0.42 + ((i * 17) % 5) * 0.14;

      _dummy.position.set(x, -4.55 + h / 2, z);
      _dummy.rotation.set(0, -angle, 0);
      _dummy.scale.set(w, h, d);
      _dummy.updateMatrix();
      cityInstanced.setMatrixAt(i, _dummy.matrix);
    }
    cityInstanced.instanceMatrix.needsUpdate = true;
    cityInstanced.computeBoundingSphere();
    scene.add(cityInstanced);
    geometries.push(towerGeo);
    materials.push(towerMat);

    // =========================================================================
    // 4. SCENE 01 – INTRODUCTION COCKPIT (Sharp Portrait, Chrome Deck, Optical Glass Screens & Orb)
    // =========================================================================
    const introGroup = new THREE.Group();
    scene.add(introGroup);

    const deckRingGeo = new THREE.TorusGeometry(4.45, 0.1, 24, 144);
    const deckRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.9,
      envMapIntensity: 1.75,
    });
    const deckRing = new THREE.Mesh(deckRingGeo, deckRingMat);
    deckRing.rotation.x = Math.PI / 2;
    deckRing.position.set(0.8, -2.5, 0.1);
    deckRing.receiveShadow = !isSoftwareGl && !isMobile;
    introGroup.add(deckRing);

    const orangeTrimGeo = new THREE.TorusGeometry(4.28, 0.042, 20, 144);
    const orangeTrimMat = new THREE.MeshStandardMaterial({
      color: 0xffedd5,
      emissive: 0xf97316,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      fog: false,
    });
    const orangeTrim = new THREE.Mesh(orangeTrimGeo, orangeTrimMat);
    orangeTrim.rotation.x = Math.PI / 2;
    orangeTrim.position.set(0.8, -2.44, 0.1);
    introGroup.add(orangeTrim);

    geometries.push(deckRingGeo, orangeTrimGeo);
    materials.push(deckRingMat, orangeTrimMat);

    // Sharp Native-Aspect Developer Portrait Plane (toneMapped: false & fog: false for crisp clarity!)
    const portraitGeo = new THREE.PlaneGeometry(1, 1);
    const portraitMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
      fog: false,
    });
    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.position.set(isMobile ? 0 : 1.15, isMobile ? 1.85 : -0.22, 0.3);
    portraitMesh.scale.set(6.9, 4.65, 1);
    portraitMesh.renderOrder = 3;
    introGroup.add(portraitMesh);
    geometries.push(portraitGeo);
    materials.push(portraitMat);

    const cancelPortraitLoad = loadSharpPortraitTexture(
      HERO_CONCEPT_IMAGE.src,
      maxAnisotropy,
      ({ texture, aspect }) => {
        textures.push(texture);
        const targetHeight = aspect > 1 ? 4.75 : 5.45;
        portraitMesh.scale.set(targetHeight * aspect, targetHeight, 1);
        portraitMat.map = texture;
        portraitMat.opacity = 1;
        portraitMat.needsUpdate = true;
      }
    );

    // Optical-Glass Holographic Code & UI Screens behind the developer (1024px sharp + glazed edge)
    const holoCodeTex = createHoloCodeTexture('code', maxAnisotropy);
    const holoUiTex = createHoloCodeTexture('ui', maxAnisotropy);
    textures.push(holoCodeTex, holoUiTex);

    const holoScreenGeo = new THREE.PlaneGeometry(2.65, 1.656); // Exact 16:10 aspect matching 1024x640
    const holoEdgesGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.69, 1.7, 0.06));
    const panelGlazeMat = createPanelGlazeMaterial(isSoftwareGl);
    const holoEdgeMat = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.85,
      fog: false,
    });

    const holoCodeMat = new THREE.MeshBasicMaterial({
      map: holoCodeTex,
      transparent: true,
      opacity: 0.98,
      toneMapped: false,
      fog: false,
      side: THREE.DoubleSide,
    });
    const holoUiMat = new THREE.MeshBasicMaterial({
      map: holoUiTex,
      transparent: true,
      opacity: 0.98,
      toneMapped: false,
      fog: false,
      side: THREE.DoubleSide,
    });

    const buildHoloScreenAssembly = (faceMat: THREE.Material) => {
      const grp = new THREE.Group();
      const face = new THREE.Mesh(holoScreenGeo, faceMat);
      grp.add(face);
      const glaze = new THREE.Mesh(holoScreenGeo, panelGlazeMat);
      glaze.position.z = 0.032;
      glaze.renderOrder = 5;
      grp.add(glaze);
      const edgeHighlight = new THREE.LineSegments(holoEdgesGeo, holoEdgeMat);
      grp.add(edgeHighlight);
      return grp;
    };

    const holoLeft = buildHoloScreenAssembly(holoCodeMat);
    holoLeft.position.set(-1.05, 0.98, -2.05);
    holoLeft.rotation.set(0.05, 0.34, 0.05);
    introGroup.add(holoLeft);

    const holoRight = buildHoloScreenAssembly(holoUiMat);
    holoRight.position.set(4.2, 1.65, -1.65);
    holoRight.rotation.set(0.04, -0.32, -0.04);
    introGroup.add(holoRight);

    geometries.push(holoScreenGeo, holoEdgesGeo);
    materials.push(panelGlazeMat, holoEdgeMat, holoCodeMat, holoUiMat);

    // Glowing Fresnel Glass "W" Orb Pedestal (bottom-left hero foreground)
    const heroOrb = buildGlowingWOrb(isSoftwareGl, geometries, materials);
    heroOrb.group.position.set(-4.25, -1.62, 1.85);
    heroOrb.group.scale.setScalar(0.95);
    introGroup.add(heroOrb.group);

    // =========================================================================
    // 5. SCENE 02 – FLOATING 3D OPTICAL-GLASS SERVICE PANELS (1024x512 Crisp)
    // =========================================================================
    const servicesGroup = new THREE.Group();
    servicesGroup.position.set(8.8, 0.15, -12.6);
    servicesGroup.scale.setScalar(isMobile ? 0.62 : 1);
    scene.add(servicesGroup);

    const servicePanelSpecs = [
      {
        idx: '01',
        title: 'Web & MERN Stack',
        sub: 'Fast full-stack websites & APIs',
        accent: '#60A5FA',
        edgeHex: 0x60a5fa,
        pos: [-2.6, 1.25, 1.15],
        rotY: 0.26,
      },
      {
        idx: '02',
        title: 'E-Commerce Stores',
        sub: 'High-converting online storefronts',
        accent: '#FB923C',
        edgeHex: 0xfb923c,
        pos: [1.55, 1.15, -0.15],
        rotY: -0.22,
      },
      {
        idx: '03',
        title: 'Social Media Growth',
        sub: 'Content, campaigns & SEO reach',
        accent: '#A855F7',
        edgeHex: 0xa855f7,
        pos: [-2.05, -0.95, 0.2],
        rotY: 0.22,
      },
      {
        idx: '04',
        title: 'Branding & UI/UX',
        sub: 'Visual identity & product systems',
        accent: '#38BDF8',
        edgeHex: 0x38bdf8,
        pos: [2.05, -0.95, 1.05],
        rotY: -0.3,
      },
    ];

    const panelFrameGeo = new THREE.BoxGeometry(3.4, 1.7, 0.11); // Exact 2:1 matching 1024x512
    const panelFaceGeo = new THREE.PlaneGeometry(3.32, 1.66);
    const panelEdgesGeo = new THREE.EdgesGeometry(panelFrameGeo);
    const panelFrameMat = new THREE.MeshPhysicalMaterial({
      color: 0x11152b,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.8,
    });
    geometries.push(panelFrameGeo, panelFaceGeo, panelEdgesGeo);
    materials.push(panelFrameMat);

    const floatingServiceMeshes: {
      group: THREE.Group;
      baseY: number;
      baseRotY: number;
      phase: number;
    }[] = [];

    servicePanelSpecs.forEach((spec, idx) => {
      const pGroup = new THREE.Group();

      const frame = new THREE.Mesh(panelFrameGeo, panelFrameMat);
      frame.castShadow = !isSoftwareGl && !isMobile;
      pGroup.add(frame);

      // Luminous Fresnel glass edge rim wireframe
      const edgeLineMat = new THREE.LineBasicMaterial({
        color: spec.edgeHex,
        transparent: true,
        opacity: 0.9,
        fog: false,
      });
      materials.push(edgeLineMat);
      const edgeHighlight = new THREE.LineSegments(panelEdgesGeo, edgeLineMat);
      edgeHighlight.scale.set(1.006, 1.01, 1.06);
      pGroup.add(edgeHighlight);

      // High-DPI crisp readable content face (toneMapped: false & fog: false)
      const faceTex = createServicePanelTexture(
        spec.idx,
        spec.title,
        spec.sub,
        spec.accent,
        maxAnisotropy
      );
      textures.push(faceTex);

      const faceMat = new THREE.MeshBasicMaterial({
        map: faceTex,
        transparent: true,
        opacity: 1.0,
        toneMapped: false,
        fog: false,
      });
      materials.push(faceMat);

      const frontFace = new THREE.Mesh(panelFaceGeo, faceMat);
      frontFace.position.z = 0.06;
      pGroup.add(frontFace);

      // Front clearcoat optical glass reflection pane
      const frontGlaze = new THREE.Mesh(panelFaceGeo, panelGlazeMat);
      frontGlaze.position.z = 0.068;
      frontGlaze.renderOrder = 5;
      pGroup.add(frontGlaze);

      pGroup.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      pGroup.rotation.y = spec.rotY;
      servicesGroup.add(pGroup);

      floatingServiceMeshes.push({
        group: pGroup,
        baseY: spec.pos[1],
        baseRotY: spec.rotY,
        phase: idx * 1.45,
      });
    });

    // =========================================================================
    // 6. SCENE 03 – 3D HOLOGRAPHIC WEBSITE MOCKUP SCREENS (Exact 4:3 Ratio, Crisp Textures)
    // =========================================================================
    const projectsGroup = new THREE.Group();
    projectsGroup.position.set(-7.4, 0.35, -23.4);
    scene.add(projectsGroup);

    // Exact 4:3 display plane (3.60 / 2.70 = 1.3333) so generated 4:3 images NEVER distort!
    const screenBezelGeo = new THREE.BoxGeometry(3.8, 2.88, 0.11);
    const screenDisplayGeo = new THREE.PlaneGeometry(3.6, 2.7);
    const screenEdgesGeo = new THREE.EdgesGeometry(screenBezelGeo);
    const screenBezelMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e1326,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      envMapIntensity: 1.8,
    });
    const screenGlowBarGeo = new THREE.BoxGeometry(3.6, 0.045, 0.12);
    const screenGlowBarMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x3b82f6,
      emissiveIntensity: 2.0,
      fog: false,
    });
    const screenEdgeMat = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.85,
      fog: false,
    });
    geometries.push(
      screenBezelGeo,
      screenDisplayGeo,
      screenEdgesGeo,
      screenGlowBarGeo
    );
    materials.push(screenBezelMat, screenGlowBarMat, screenEdgeMat);

    const textureLoader = new THREE.TextureLoader();
    const deferredProjectTextures: {
      url: string;
      material: THREE.MeshBasicMaterial;
    }[] = [];
    const projectScreenGroups: {
      group: THREE.Group;
      baseY: number;
      baseRotY: number;
      phase: number;
    }[] = [];

    const projectOffsets =
      SAMPLE_PROJECTS.length <= 2
        ? [
            { x: -2.25, y: 0.25, z: 0.55, rotY: 0.22 },
            { x: 2.25, y: 0.25, z: 0.55, rotY: -0.22 },
          ]
        : [
            { x: -3.25, y: 1.05, z: 1.35, rotY: 0.32 },
            { x: 1.25, y: 1.15, z: -0.45, rotY: -0.14 },
            { x: -1.35, y: -1.25, z: -0.55, rotY: 0.16 },
            { x: 3.15, y: -1.05, z: 1.2, rotY: -0.32 },
          ];

    SAMPLE_PROJECTS.slice(0, 4).forEach((proj, idx) => {
      const sGroup = new THREE.Group();
      const bezel = new THREE.Mesh(screenBezelGeo, screenBezelMat);
      sGroup.add(bezel);

      const edgeFrame = new THREE.LineSegments(screenEdgesGeo, screenEdgeMat);
      edgeFrame.scale.set(1.005, 1.006, 1.06);
      sGroup.add(edgeFrame);

      const topBar = new THREE.Mesh(screenGlowBarGeo, screenGlowBarMat);
      topBar.position.y = 1.44;
      sGroup.add(topBar);

      // toneMapped: false & fog: false keeps website mockup screenshots 100% sharp & true-contrast!
      const screenMat = new THREE.MeshBasicMaterial({
        color: 0x101428,
        toneMapped: false,
        fog: false,
      });
      materials.push(screenMat);

      deferredProjectTextures.push({ url: proj.image, material: screenMat });

      const display = new THREE.Mesh(screenDisplayGeo, screenMat);
      display.position.z = 0.06;
      sGroup.add(display);

      // Subtle glossy clearcoat glass reflection sheet over the mockup screen
      const glassCover = new THREE.Mesh(screenDisplayGeo, panelGlazeMat);
      glassCover.position.z = 0.068;
      glassCover.renderOrder = 5;
      sGroup.add(glassCover);

      const off = projectOffsets[idx % projectOffsets.length];
      sGroup.position.set(off.x, off.y, off.z);
      sGroup.rotation.y = off.rotY;
      projectsGroup.add(sGroup);

      projectScreenGroups.push({
        group: sGroup,
        baseY: off.y,
        baseRotY: off.rotY,
        phase: idx * 1.25,
      });
    });

    // =========================================================================
    // 7. SCENE 04 – CONVERGENCE PORTAL (Contact Climax)
    // =========================================================================
    const contactGroup = new THREE.Group();
    contactGroup.position.set(0, 0.15, -34.2);
    scene.add(contactGroup);

    const portalOrb = buildGlowingWOrb(isSoftwareGl, geometries, materials);
    portalOrb.group.scale.setScalar(1.38);
    contactGroup.add(portalOrb.group);

    const ringOuterGeo = new THREE.TorusGeometry(3.85, 0.055, 20, 144);
    const ringMidGeo = new THREE.TorusGeometry(2.92, 0.042, 20, 128);
    const ringInnerGeo = new THREE.TorusGeometry(2.15, 0.032, 20, 112);

    const ringPurpleMat = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.5,
      metalness: 0.82,
      roughness: 0.2,
      fog: false,
    });
    const ringBlueMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x2563eb,
      emissiveIntensity: 1.5,
      metalness: 0.88,
      roughness: 0.16,
      fog: false,
    });

    const portalRing1 = new THREE.Mesh(ringOuterGeo, deckRingMat);
    const portalRing2 = new THREE.Mesh(ringMidGeo, ringPurpleMat);
    const portalRing3 = new THREE.Mesh(ringInnerGeo, ringBlueMat);
    portalRing1.rotation.set(0.55, 0.2, 0);
    portalRing2.rotation.set(-0.6, 0.4, 0.2);
    portalRing3.rotation.set(0.3, -0.5, 0.4);
    contactGroup.add(portalRing1, portalRing2, portalRing3);

    geometries.push(ringOuterGeo, ringMidGeo, ringInnerGeo);
    materials.push(ringPurpleMat, ringBlueMat);

    // Floating crystalline octahedron shards converging harmoniously in Scene 04
    const shardCount = isMobile ? 28 : 44;
    const shardGeo = new THREE.OctahedronGeometry(0.16, 0);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.82,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.9,
      fog: false,
    });
    const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    shardMesh.frustumCulled = false;

    const shardPalette = [0x60a5fa, 0xa855f7, 0xfb923c, 0x38bdf8];
    const shardData = Array.from({ length: shardCount }, (_, i) => {
      _color.setHex(shardPalette[i % shardPalette.length]);
      shardMesh.setColorAt(i, _color);
      return {
        angle: (i / shardCount) * Math.PI * 2,
        spreadRadius: 5.8 + ((i * 23) % 10) * 0.55,
        convergeRadius: 2.35 + ((i * 11) % 7) * 0.28,
        yOffset: (((i * 31) % 100) / 100 - 0.5) * 4.4,
        speed: 0.22 + ((i * 7) % 5) * 0.06,
        scale: 0.55 + ((i * 13) % 8) * 0.1,
      };
    });
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    contactGroup.add(shardMesh);
    geometries.push(shardGeo);
    materials.push(shardMat);

    // =========================================================================
    // 8. CINEMATIC VOLUMETRIC 3D SMOKE (Electric Blue & Warm Amber Plumes)
    // =========================================================================
    const smokeSystem = createCinematicSmokeSystem({ isSoftwareGl, isMobile });
    scene.add(smokeSystem.group);

    // Defer Scene 03 project mockup textures & off-screen shader compile so Scene 01 hero paints immediately
    let deferredTimer = 0;
    const startDeferredAssets = () => {
      if (disposed) return;
      deferredProjectTextures.forEach(({ url, material }) => {
        const tex = textureLoader.load(url, (loadedTex) => {
          if (disposed) {
            loadedTex.dispose();
            return;
          }
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
          loadedTex.magFilter = THREE.LinearFilter;
          loadedTex.generateMipmaps = true;
          loadedTex.anisotropy = Math.max(4, maxAnisotropy);
          loadedTex.needsUpdate = true;
          material.color.setHex(0xffffff);
          material.map = loadedTex;
          material.needsUpdate = true;
        });
        textures.push(tex);
      });
      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }
    };
    deferredTimer = window.setTimeout(startDeferredAssets, 180);

    // Pointer parallax tracking
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      baseFov = computeBaseFov(nextW, nextH);
      servicesGroup.scale.setScalar(nextW < 768 ? 0.62 : 1);
      camera.aspect = nextW / nextH;
      camera.fov = baseFov;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(computePixelRatio());
      renderer.setSize(nextW, nextH);
    };
    window.addEventListener('resize', handleResize);

    // Software WebGL GPU-sync frame pacing (obeys threejs skill)
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const evaluateCurve = (
      rawTrack: number,
      outPos: THREE.Vector3,
      outLook: THREE.Vector3
    ) => {
      const clamped = THREE.MathUtils.clamp(
        rawTrack,
        0,
        CAMERA_KEYFRAMES.length - 1
      );
      const curveT = clamped / (CAMERA_KEYFRAMES.length - 1);
      CAMERA_POS_CURVE.getPoint(curveT, outPos);
      CAMERA_LOOK_CURVE.getPoint(curveT, outLook);
    };

    // Snap camera immediately on mount to match current scroll position (prevents fly-in from 0,0,0)
    evaluateCurve(scrollStateRef.current.cameraTrack, _camPos, _camLook);
    camera.position.copy(_camPos);
    camera.lookAt(_camLook);

    let lastTime = performance.now();
    let elapsed = 0;
    let smoothDelta = 1 / 60;
    let smoothedTrack = THREE.MathUtils.clamp(
      scrollStateRef.current.cameraTrack,
      0,
      CAMERA_KEYFRAMES.length - 1
    );
    let prevCamX = _camPos.x;
    let currentRoll = 0;
    let currentFov = 42;
    let smoothVel = 0;

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const rawDelta = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      smoothDelta = THREE.MathUtils.lerp(smoothDelta, rawDelta, 0.25);
      const delta = smoothDelta;

      if (!reducedMotion) {
        elapsed += delta;
      }

      pointerCurrent.x = THREE.MathUtils.damp(
        pointerCurrent.x,
        pointerTarget.x,
        5.0,
        delta
      );
      pointerCurrent.y = THREE.MathUtils.damp(
        pointerCurrent.y,
        pointerTarget.y,
        9.0,
        delta
      );

      // Damp along the spline parameter FIRST so jumps glide fast along the curved 3D rail (zero corner-cutting)
      const targetTrack = THREE.MathUtils.clamp(
        scrollStateRef.current.cameraTrack,
        0,
        CAMERA_KEYFRAMES.length - 1
      );
      const trackDamp = reducedMotion ? 28 : 13.0;
      smoothedTrack = THREE.MathUtils.damp(
        smoothedTrack,
        targetTrack,
        trackDamp,
        delta
      );
      evaluateCurve(smoothedTrack, _desiredPos, _desiredLook);

      // Subtle pointer parallax depth without destabilizing crisp text legibility
      _desiredPos.x += pointerCurrent.x * 0.44;
      _desiredPos.y += pointerCurrent.y * 0.24;

      const posDamp = reducedMotion ? 28 : 18.0;
      _camPos.x = THREE.MathUtils.damp(_camPos.x, _desiredPos.x, posDamp, delta);
      _camPos.y = THREE.MathUtils.damp(_camPos.y, _desiredPos.y, posDamp, delta);
      _camPos.z = THREE.MathUtils.damp(_camPos.z, _desiredPos.z, posDamp, delta);

      _camLook.x = THREE.MathUtils.damp(_camLook.x, _desiredLook.x, posDamp, delta);
      _camLook.y = THREE.MathUtils.damp(_camLook.y, _desiredLook.y, posDamp, delta);
      _camLook.z = THREE.MathUtils.damp(_camLook.z, _desiredLook.z, posDamp, delta);

      // Velocity-reactive cinematic banking roll & subtle FOV breathing during scene sweeps
      const lateralVel = (_camPos.x - prevCamX) / delta;
      prevCamX = _camPos.x;
      const targetRoll = reducedMotion
        ? 0
        : THREE.MathUtils.clamp(-lateralVel * 0.0045, -0.028, 0.028);
      currentRoll = THREE.MathUtils.damp(currentRoll, targetRoll, 9.0, delta);

      const rawScrollVel = Math.abs(scrollStateRef.current.scrollVelocity ?? 0);
      smoothVel = THREE.MathUtils.damp(
        smoothVel,
        Math.min(rawScrollVel, 3200),
        8.5,
        delta
      );
      const targetFov = reducedMotion ? baseFov : baseFov + (smoothVel / 3200) * 2.8;
      if (Math.abs(targetFov - currentFov) > 0.01) {
        currentFov = THREE.MathUtils.damp(currentFov, targetFov, 8.5, delta);
        camera.fov = currentFov;
        camera.updateProjectionMatrix();
      }

      camera.position.copy(_camPos);
      camera.lookAt(_camLook);
      if (Math.abs(currentRoll) > 0.0001) {
        camera.rotateZ(currentRoll);
      }

      // Independent 3D object animations across every scene (lively, responsive pacing)
      planetMesh.rotation.y = elapsed * 0.075;
      planetRing.rotation.z = elapsed * 0.14;
      stars.rotation.y = elapsed * 0.012;

      // Scene 01 independent motion
      heroOrb.wMesh.rotation.y = elapsed * 1.15;
      heroOrb.group.position.y = -1.62 + Math.sin(elapsed * 1.85) * 0.07;
      holoLeft.position.y = 0.98 + Math.sin(elapsed * 1.55) * 0.09;
      holoLeft.rotation.y = 0.34 + Math.sin(elapsed * 0.95) * 0.05;
      holoRight.position.y = 1.65 + Math.cos(elapsed * 1.45) * 0.09;
      holoRight.rotation.y = -0.32 + Math.cos(elapsed * 0.9) * 0.05;
      portraitMesh.rotation.y = pointerCurrent.x * 0.055;
      portraitMesh.rotation.x = -pointerCurrent.y * 0.028;

      // Scene 02 floating optical-glass service panels independent float & specular banking
      for (let i = 0; i < floatingServiceMeshes.length; i++) {
        const item = floatingServiceMeshes[i];
        item.group.position.y =
          item.baseY + Math.sin(elapsed * 1.75 + item.phase) * 0.13;
        item.group.rotation.y =
          item.baseRotY + Math.sin(elapsed * 1.15 + item.phase) * 0.06;
        item.group.rotation.x = Math.cos(elapsed * 0.95 + item.phase) * 0.03;
      }

      // Scene 03 3D website mockup screens independent depth sway
      for (let i = 0; i < projectScreenGroups.length; i++) {
        const item = projectScreenGroups[i];
        item.group.position.y =
          item.baseY + Math.cos(elapsed * 1.55 + item.phase) * 0.12;
        item.group.rotation.y =
          item.baseRotY + Math.cos(elapsed * 0.95 + item.phase) * 0.05;
      }

      // Scene 04 convergence animation tied smoothly to smoothedTrack [2.1..3.0]
      const convergeT = THREE.MathUtils.smoothstep(smoothedTrack, 2.05, 2.98);
      portalOrb.wMesh.rotation.y = -elapsed * 1.35;
      portalRing1.rotation.z = elapsed * 0.45;
      portalRing2.rotation.z = -elapsed * 0.58;
      portalRing3.rotation.y = elapsed * 0.72;
      const ringScale = 1.38 - convergeT * 0.38;
      portalRing1.scale.setScalar(ringScale);
      portalRing2.scale.setScalar(ringScale);

      for (let i = 0; i < shardCount; i++) {
        const s = shardData[i];
        const r = THREE.MathUtils.lerp(
          s.spreadRadius,
          s.convergeRadius,
          convergeT
        );
        const a = s.angle + elapsed * s.speed;
        const y =
          s.yOffset * (1 - convergeT * 0.52) + Math.sin(elapsed + i) * 0.14;
        _dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        _dummy.rotation.set(elapsed * 0.7 + i, elapsed * 0.5 + i, 0);
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        shardMesh.setMatrixAt(i, _dummy.matrix);
      }
      shardMesh.instanceMatrix.needsUpdate = true;

      // Update swirling volumetric 3D smoke plumes & pointer parallax
      smokeSystem.update(elapsed, pointerCurrent.x, pointerCurrent.y);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelPortraitLoad();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      clearTimeout(deferredTimer);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      smokeSystem.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollStateRef]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default UniverseCanvas3D;
