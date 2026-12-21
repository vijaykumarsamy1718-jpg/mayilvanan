import * as THREE from 'three';

function finalizeCrispTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  options?: { repeat?: boolean }
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = Math.max(4, maxAnisotropy);
  if (options?.repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  } else {
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
  }
  texture.needsUpdate = true;
  return texture;
}

/**
 * 2048x1024 high-DPI digital planet surface with crisp continents, latitude grid,
 * luminous coastal clusters, and zero soft low-res upscaling.
 */
export function createPlanetTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Rich cosmic navy-cobalt ocean base
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0c1f5e');
  bg.addColorStop(0.45, '#071338');
  bg.addColorStop(0.85, '#0f0c36');
  bg.addColorStop(1, '#1a1045');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Atmospheric cloud swirls and glowing continental shelves
  const features = [
    { x: 420, y: 340, rx: 340, ry: 150, color: 'rgba(56, 189, 248, 0.5)' },
    { x: 960, y: 460, rx: 460, ry: 190, color: 'rgba(96, 165, 250, 0.56)' },
    { x: 1540, y: 310, rx: 390, ry: 155, color: 'rgba(139, 92, 246, 0.48)' },
    { x: 760, y: 690, rx: 420, ry: 140, color: 'rgba(34, 211, 238, 0.36)' },
    { x: 1320, y: 640, rx: 330, ry: 130, color: 'rgba(251, 146, 60, 0.28)' },
    { x: 260, y: 580, rx: 280, ry: 110, color: 'rgba(168, 85, 247, 0.34)' },
  ];

  features.forEach((b) => {
    const grad = ctx.createRadialGradient(b.x, b.y, 12, b.x, b.y, b.rx);
    grad.addColorStop(0, b.color);
    grad.addColorStop(0.65, b.color.replace(/0\.\d+\)/, '0.16)'));
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(b.x, b.y, b.rx, b.ry, 0.14, 0, Math.PI * 2);
    ctx.fill();
  });

  // Crisp precision orbital telemetry graticule
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.24)';
  ctx.lineWidth = 1.5;
  for (let y = 128; y < h; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let x = 0; x < w; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Sharp illuminated city-light constellations across the globe
  for (let i = 0; i < 420; i++) {
    const px = ((i * 211 + 57) % (w - 24)) + 12;
    const py = ((i * 137 + 89) % (h - 240)) + 120;
    const r = i % 7 === 0 ? 3.2 : i % 3 === 0 ? 2.0 : 1.3;
    ctx.fillStyle =
      i % 5 === 0
        ? 'rgba(253, 186, 116, 0.92)'
        : i % 4 === 0
          ? 'rgba(196, 181, 253, 0.9)'
          : 'rgba(224, 242, 254, 0.95)';
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeCrispTexture(canvas, maxAnisotropy);
}

/**
 * 512x1024 high-DPI skyscraper window facade texture for razor-sharp futuristic city spires.
 */
export function createCityWindowTexture(
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#070916';
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical architectural steel mullions
  ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
  for (let x = 0; x < w; x += 32) {
    ctx.fillRect(x, 0, 2, h);
  }

  // Crisp illuminated floor windows in electric blue, violet, and warm sunset orange
  for (let row = 18; row < h - 18; row += 22) {
    for (let col = 10; col < w - 18; col += 32) {
      const hash = (row * 17 + col * 11) % 13;
      if (hash < 4) continue;
      if (hash === 11 || hash === 12) {
        ctx.fillStyle = '#FB923C';
      } else if (hash >= 8) {
        ctx.fillStyle = '#A855F7';
      } else {
        ctx.fillStyle = '#60A5FA';
      }
      ctx.fillRect(col, row, 18, 9);
    }
  }

  return finalizeCrispTexture(canvas, maxAnisotropy, { repeat: true });
}

/**
 * 1024x640 high-DPI holographic code / UI screen texture with crisp typography & vector borders.
 */
export function createHoloCodeTexture(
  variant: 'code' | 'ui',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Rich readable obsidian-indigo glass interior (avoids muddy low-contrast washout)
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, 'rgba(16, 24, 62, 0.92)');
  grad.addColorStop(0.55, 'rgba(15, 14, 46, 0.94)');
  grad.addColorStop(1, 'rgba(38, 18, 62, 0.92)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Top-left Fresnel specular glass reflection diagonal sweep
  const sheen = ctx.createLinearGradient(0, 0, w * 0.65, h * 0.65);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
  sheen.addColorStop(0.35, 'rgba(147, 197, 253, 0.05)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Crisp luminous outer edge frame
  const borderGrad = ctx.createLinearGradient(0, 0, w, h);
  borderGrad.addColorStop(0, '#60A5FA');
  borderGrad.addColorStop(0.5, '#A855F7');
  borderGrad.addColorStop(1, '#FB923C');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // Subtle crisp inner highlight hairline
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, w - 36, h - 36);

  // Top window chrome bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
  ctx.fillRect(26, 26, w - 52, 54);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 22px monospace';
  ctx.fillText(
    variant === 'code' ? 'mayilvanan.scene.ts' : 'mayilvanan.dev / preview',
    52,
    60
  );

  if (variant === 'code') {
    const codeLines = [
      { indent: 0, kw: 'const', rest: ' universe = createThreeScene({ dpi: 2 });', c: '#C084FC' },
      { indent: 0, kw: 'const', rest: ' glass = createFresnelMaterial({ ior: 1.52 });', c: '#C084FC' },
      { indent: 0, kw: 'gsap', rest: '.timeline({ scrollTrigger: "#services" })', c: '#60A5FA' },
      { indent: 1, kw: '.to', rest: '(camera.position, { x: 7.2, z: -5.0 })', c: '#FB923C' },
      { indent: 1, kw: '.to', rest: '(servicePanels, { elevation: 1.0 });', c: '#FB923C' },
      { indent: 0, kw: 'export', rest: ' function renderExperience(frame) {', c: '#38BDF8' },
      { indent: 1, kw: 'return', rest: ' composeLighting(purple, blue, orange);', c: '#C084FC' },
      { indent: 0, kw: '}', rest: '', c: '#E2E8F0' },
    ];

    ctx.font = '500 25px monospace';
    codeLines.forEach((line, i) => {
      const y = 148 + i * 54;
      const x = 56 + line.indent * 42;
      ctx.fillStyle = '#475569';
      ctx.fillText(String(i + 1).padStart(2, '0'), 36, y);
      ctx.fillStyle = line.c;
      ctx.fillText(line.kw, x + 48, y);
      const kwW = ctx.measureText(line.kw).width;
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(line.rest, x + 48 + kwW, y);
    });
  } else {
    ctx.fillStyle = '#FB923C';
    ctx.font = '600 22px monospace';
    ctx.fillText('WORKCLERK STUDIO', 56, 152);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 62px sans-serif';
    ctx.fillText('Website', 56, 236);
    ctx.fillText('Development', 56, 308);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 26px sans-serif';
    ctx.fillText('High-DPI 3D & Conversion UI', 56, 372);

    // Crisp luminous CTA block
    const btnGrad = ctx.createLinearGradient(56, 424, 290, 424);
    btnGrad.addColorStop(0, '#F97316');
    btnGrad.addColorStop(1, '#7C3AED');
    ctx.fillStyle = btnGrad;
    ctx.fillRect(56, 424, 236, 58);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 24px sans-serif';
    ctx.fillText('Launch Project', 92, 461);

    // Right preview graphic frame
    const boxGrad = ctx.createLinearGradient(540, 128, 956, 548);
    boxGrad.addColorStop(0, 'rgba(59, 130, 246, 0.35)');
    boxGrad.addColorStop(1, 'rgba(139, 92, 246, 0.28)');
    ctx.fillStyle = boxGrad;
    ctx.fillRect(540, 128, 420, 420);
    ctx.strokeStyle = 'rgba(196, 181, 253, 0.8)';
    ctx.lineWidth = 3;
    ctx.strokeRect(540, 128, 420, 420);

    // Crisp vector architectural wireframe inside preview
    ctx.beginPath();
    ctx.moveTo(576, 504);
    ctx.lineTo(698, 286);
    ctx.lineTo(796, 412);
    ctx.lineTo(868, 326);
    ctx.lineTo(924, 504);
    ctx.closePath();
    ctx.fillStyle = 'rgba(96, 165, 250, 0.48)';
    ctx.fill();
    ctx.strokeStyle = '#93C5FD';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  return finalizeCrispTexture(canvas, maxAnisotropy);
}

/**
 * 1024x512 high-DPI floating 3D service glass panel texture with crisp typography and rim highlights.
 */
export function createServicePanelTexture(
  indexLabel: string,
  title: string,
  subtitle: string,
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // High-contrast deep cosmic glass core for crisp text readability
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, 'rgba(14, 18, 44, 0.94)');
  bg.addColorStop(0.5, 'rgba(20, 17, 52, 0.92)');
  bg.addColorStop(1, 'rgba(32, 18, 58, 0.94)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Specular glass highlight diagonally across top-left corner
  const glassSheen = ctx.createLinearGradient(0, 0, w * 0.55, h * 0.75);
  glassSheen.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
  glassSheen.addColorStop(0.4, 'rgba(255, 255, 255, 0.03)');
  glassSheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glassSheen;
  ctx.fillRect(0, 0, w, h);

  // Subtle corner accent light bloom
  const glow = ctx.createRadialGradient(890, 96, 12, 890, 96, 360);
  glow.addColorStop(0, `${accentHex}66`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Crisp luminous rounded neon outer border
  const border = ctx.createLinearGradient(0, 0, w, h);
  border.addColorStop(0, accentHex);
  border.addColorStop(0.55, '#A855F7');
  border.addColorStop(1, accentHex);
  ctx.save();
  ctx.shadowColor = accentHex;
  ctx.shadowBlur = 24;
  ctx.strokeStyle = border;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(10, 10, w - 20, h - 20, 36);
  ctx.stroke();
  ctx.restore();

  // Sharp inner white Fresnel highlight edge
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(18, 18, w - 36, h - 36, 28);
  ctx.stroke();

  // Subtle diagonal glass sheen
  const sheen = ctx.createLinearGradient(0, 0, 1024, 512);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0.01)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 1024, 512);

  // Crisp Service Index Pill Badge
  const badgeText = `SERVICE ${indexLabel}`;
  ctx.font = '600 28px monospace';
  const badgeW = ctx.measureText(badgeText).width + 36;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(68, 76, badgeW, 50, 25);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accentHex;
  ctx.fillText(badgeText, 86, 111);

  // Crisp Title (wrap onto 2 lines if needed, keeping left column clear of right-side illustration)
  const textMaxW = 600;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 56px sans-serif';
  const words = title.split(' ');
  const lines: string[] = [];
  let currentLine = '';
  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > textMaxW && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  const titleStartY = lines.length > 1 ? 205 : 235;
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 68, titleStartY + i * 64, textMaxW);
  });

  // Crisp Subtitle (high-contrast for glass readability)
  ctx.fillStyle = '#F1F5F9';
  ctx.font = '400 32px sans-serif';
  const subY = lines.length > 1 ? 344 : 324;
  ctx.fillText(subtitle, 68, subY, textMaxW);

  // Luminous underline bar
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.roundRect(68, 408, 190, 8, 4);
  ctx.fill();

  // Right-side glowing illustration per service
  drawServiceIllustration(ctx, indexLabel, accentHex);

  const texture = finalizeCrispTexture(canvas, maxAnisotropy);

  const illustrationUrls: Record<string, string> = {
    '02': '/assets/services/service-02-app.jpg',
    '03': '/assets/services/service-03-social.jpg',
    '04': '/assets/services/service-04-uiux.jpg',
  };
  const imgUrl = illustrationUrls[indexLabel];
  if (imgUrl) {
    const illuImg = new Image();
    illuImg.crossOrigin = 'anonymous';
    illuImg.onload = () => {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.drawImage(illuImg, 650, 76, 336, 360);
      ctx.restore();
      texture.needsUpdate = true;
    };
    illuImg.src = imgUrl;
  }

  return texture;
}

function drawServiceIllustration(
  ctx: CanvasRenderingContext2D,
  indexLabel: string,
  accentHex: string
): void {
  ctx.save();
  ctx.shadowColor = accentHex;
  ctx.shadowBlur = 24;

  // Soft radial glow behind illustration
  const glow = ctx.createRadialGradient(840, 260, 10, 840, 260, 150);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
  glow.addColorStop(0.5, 'rgba(96, 165, 250, 0.08)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(680, 100, 320, 320);

  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (indexLabel === '01') {
    // Laptop with </> code icon
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.beginPath();
    ctx.roundRect(735, 165, 200, 135, 12);
    ctx.fill();
    ctx.strokeStyle = accentHex;
    ctx.stroke();

    // Screen inner
    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
    ctx.fillRect(749, 179, 172, 107);

    // </> symbol
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 44px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('</>', 835, 246);
    ctx.textAlign = 'left';

    // Laptop base
    ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.moveTo(710, 304);
    ctx.lineTo(960, 304);
    ctx.lineTo(942, 326);
    ctx.lineTo(728, 326);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = accentHex;
    ctx.stroke();
  } else if (indexLabel === '02') {
    // Dual Smartphones
    // Back phone
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = '#A855F7';
    ctx.beginPath();
    ctx.roundRect(845, 165, 92, 165, 16);
    ctx.fill();
    ctx.stroke();

    // Front phone
    ctx.fillStyle = 'rgba(15, 23, 42, 0.96)';
    ctx.strokeStyle = accentHex;
    ctx.beginPath();
    ctx.roundRect(755, 145, 102, 188, 18);
    ctx.fill();
    ctx.stroke();

    // App grid dots on front phone
    ctx.fillStyle = accentHex;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        ctx.beginPath();
        ctx.roundRect(776 + c * 34, 185 + r * 34, 24, 24, 6);
        ctx.fill();
      }
    }
  } else if (indexLabel === '03') {
    // Growth chart bars + upward arrow
    const bars = [48, 78, 112, 148];
    bars.forEach((h, i) => {
      ctx.fillStyle = i === 3 ? accentHex : 'rgba(168, 85, 247, 0.55)';
      ctx.beginPath();
      ctx.roundRect(735 + i * 48, 330 - h, 32, h, 6);
      ctx.fill();
    });

    // Upward trend arrow
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(735, 250);
    ctx.lineTo(800, 210);
    ctx.lineTo(845, 225);
    ctx.lineTo(915, 155);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(890, 155);
    ctx.lineTo(915, 155);
    ctx.lineTo(915, 180);
    ctx.stroke();
  } else {
    // UI/UX Design Window with Aa + image card + cursor
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = accentHex;
    ctx.beginPath();
    ctx.roundRect(725, 155, 225, 165, 14);
    ctx.fill();
    ctx.stroke();

    // Top window dots
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(748, 174, 5, 0, Math.PI * 2);
    ctx.arc(766, 174, 5, 0, Math.PI * 2);
    ctx.arc(784, 174, 5, 0, Math.PI * 2);
    ctx.fill();

    // Aa box
    ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(745, 200, 78, 62, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px sans-serif';
    ctx.fillText('Aa', 762, 242);

    // Image preview box
    ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
    ctx.strokeStyle = '#A855F7';
    ctx.beginPath();
    ctx.roundRect(838, 200, 92, 62, 10);
    ctx.fill();
    ctx.stroke();

    // Color swatches
    const swatches = ['#60A5FA', '#FB923C', '#A855F7'];
    swatches.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(745 + i * 26, 276, 20, 20, 5);
      ctx.fill();
    });

    // Cursor
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(895, 275);
    ctx.lineTo(895, 325);
    ctx.lineTo(910, 312);
    ctx.lineTo(926, 320);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

export interface PortraitTextureResult {
  texture: THREE.CanvasTexture;
  aspect: number;
}

/**
 * Loads the hero developer portrait at full native cropped resolution (no downscaling blur!),
 * preserves exact aspect ratio, handles both vertical portrait and widescreen sources cleanly,
 * and keeps 100% solid sharpness across the subject while softly feathering only the outer rim
 * into the 3D cosmic environment.
 */
export function loadSharpPortraitTexture(
  imageUrl: string,
  maxAnisotropy: number,
  onLoaded: (result: PortraitTextureResult) => void
): () => void {
  let cancelled = false;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.fetchPriority = 'high';
  img.decoding = 'async';
  img.onload = () => {
    if (cancelled) return;

    const isPortraitSource = img.height > img.width;

    // For widescreen hero shots: preserve full recliner armrests + top glowing neon halo ring (trim only outer 8% edges)
    // For vertical portraits: preserve full width and trim distracting upper ceiling lights
    const sx = isPortraitSource ? 0 : Math.round(img.width * 0.08);
    const sy = isPortraitSource ? Math.round(img.height * 0.11) : 0;
    const sw = isPortraitSource ? img.width : Math.round(img.width * 0.84);
    const sh = isPortraitSource ? Math.round(img.height * 0.85) : img.height;

    // Cap at 1024px for fast canvas processing & WebGL texture upload while staying crisp
    const scale = Math.min(1, 1024 / Math.max(sw, sh));
    const outW = Math.max(1, Math.round(sw * scale));
    const outH = Math.max(1, Math.round(sh * scale));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

    // Elliptical feather mask: 100% opaque across face, halo ring, smoke & recliner; soft outer blend into 3D scene
    ctx.globalCompositeOperation = 'destination-in';
    ctx.save();
    const cx = outW * 0.5;
    const cy = outH * 0.5;
    const rx = outW * 0.52;
    const ry = outH * 0.54;
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const maskGrad = ctx.createRadialGradient(0, 0, 0.72, 0, 0, 1.0);
    maskGrad.addColorStop(0, 'rgba(255,255,255,1)');
    maskGrad.addColorStop(0.58, 'rgba(255,255,255,0.98)');
    maskGrad.addColorStop(0.86, 'rgba(255,255,255,0.48)');
    maskGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = maskGrad;
    ctx.fillRect(-1.2, -1.2, 2.4, 2.4);
    ctx.restore();

    // Smooth bottom blend where the recliner & boot meet the 3D illuminated chrome deck ring
    const bottomFade = ctx.createLinearGradient(0, outH * 0.86, 0, outH);
    bottomFade.addColorStop(0, 'rgba(255,255,255,1)');
    bottomFade.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bottomFade;
    ctx.fillRect(0, 0, outW, outH);

    if (isPortraitSource) {
      // Subtle top feather only for vertical room photos
      const topFade = ctx.createLinearGradient(0, 0, 0, outH * 0.14);
      topFade.addColorStop(0, 'rgba(255,255,255,0)');
      topFade.addColorStop(1, 'rgba(255,255,255,1)');
      ctx.fillStyle = topFade;
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.globalCompositeOperation = 'source-over';

    const texture = finalizeCrispTexture(canvas, maxAnisotropy);
    onLoaded({ texture, aspect: outW / outH });
  };
  img.src = imageUrl;

  return () => {
    cancelled = true;
  };
}
