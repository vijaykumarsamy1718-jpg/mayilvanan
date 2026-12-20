import * as THREE from 'three';

/**
 * Creates a physically accurate optical crystal glass material with clearcoat reflections,
 * IOR refraction (transmission on GPU devices with calibrated translucent fallback on software GL),
 * and subtle cool-violet attenuation.
 */
export function createOpticalGlassMaterial(
  isSoftwareGl: boolean,
  options?: {
    tintHex?: number;
    attenuationHex?: number;
    thickness?: number;
    ior?: number;
    softwareOpacity?: number;
  }
): THREE.MeshPhysicalMaterial {
  const tintHex = options?.tintHex ?? 0xe0e7ff;
  const attenuationHex = options?.attenuationHex ?? 0x8b5cf6;

  return new THREE.MeshPhysicalMaterial({
    color: tintHex,
    metalness: 0.04,
    roughness: 0.04,
    ior: options?.ior ?? 1.52,
    reflectivity: 1.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 2.35,
    transmission: isSoftwareGl ? 0 : 0.86,
    thickness: options?.thickness ?? 1.35,
    attenuationColor: new THREE.Color(attenuationHex),
    attenuationDistance: 2.6,
    transparent: true,
    opacity: isSoftwareGl ? (options?.softwareOpacity ?? 0.34) : 1.0,
    depthWrite: false,
  });
}

/**
 * Custom GLSL Fresnel rim highlight shell for realistic glass edges, planet atmosphere,
 * and glowing optical reflections along grazing viewing angles (Purple + Electric Blue + Orange).
 */
export function createFresnelRimMaterial(options: {
  primaryColor: number;
  secondaryColor: number;
  power?: number;
  intensity?: number;
  side?: THREE.Side;
}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColorA: { value: new THREE.Color(options.primaryColor) },
      uColorB: { value: new THREE.Color(options.secondaryColor) },
      uPower: { value: options.power ?? 3.1 },
      uIntensity: { value: options.intensity ?? 1.15 },
    },
    vertexShader: `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      void main() {
        vLocalPos = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uPower;
      uniform float uIntensity;

      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      void main() {
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), uPower);
        float blend = clamp(vLocalPos.y * 0.55 + 0.5, 0.0, 1.0);
        vec3 rimColor = mix(uColorB, uColorA, blend);
        float alpha = clamp(fresnel * uIntensity, 0.0, 0.92);
        gl_FragColor = vec4(rimColor * (1.0 + fresnel * 0.5), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: options.side ?? THREE.FrontSide,
    fog: false,
  });
}

/**
 * Creates an anti-reflective optical glass glazing shader for 3D service panels and
 * website mockup displays: crystal-clear straight-on (zero milky haze over text/images)
 * with realistic Fresnel grazing reflections and subtle diagonal specular edge sheen.
 */
export function createPanelGlazeMaterial(
  isSoftwareGl: boolean
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSheenIntensity: { value: isSoftwareGl ? 0.16 : 0.24 },
      uRimColorA: { value: new THREE.Color(0x93c5fd) },
      uRimColorB: { value: new THREE.Color(0xfb923c) },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform float uSheenIntensity;
      uniform vec3 uRimColorA;
      uniform vec3 uRimColorB;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), 2.6);

        // Crisp specular diagonal light streak near the top-left corner only
        float diag = smoothstep(0.62, 1.0, (1.0 - vUv.x) * 0.55 + vUv.y * 0.55);
        float edgeX = smoothstep(0.45, 0.5, abs(vUv.x - 0.5));
        float edgeY = smoothstep(0.44, 0.5, abs(vUv.y - 0.5));
        float bevelEdge = max(edgeX, edgeY);

        vec3 tint = mix(uRimColorB, uRimColorA, vUv.y);
        float alpha = clamp((fresnel * 0.55 + diag * 0.22 + bevelEdge * 0.65) * uSheenIntensity, 0.0, 0.45);
        vec3 col = mix(vec3(0.95, 0.98, 1.0), tint, 0.45);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
}
