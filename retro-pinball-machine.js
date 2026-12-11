// Asset: retro_pinball_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_pinball_machine',
  name: 'Retro Arcade Pinball Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_arcade', 'openable_service_door', 'customizable_colorway'],
  sceneTags: ['arcade', 'pinball', 'retro', 'game', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of playfield deck for bonus tokens or VFX status indicators',
    top_stack: 'Top center of backbox crown for trophies, plushies, or small props',
    slot_1: 'Front-left cabinet corner for arcade token cup or small drink prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyber',
      options: ['neon_cyber', 'classic_flame', 'cosmic_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.58,
      max: 0.78,
      step: 0.04
    },
    hasTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plungerPull: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Cyber Pinball',
      values: { colorway: 'neon_cyber', accentColor: '', cabinetWidth: 0.66, hasTopper: true, plungerPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classic Cabinet',
      values: { colorway: 'classic_flame', accentColor: '', cabinetWidth: 0.58, hasTopper: false, plungerPull: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Widebody Cosmic Deluxe',
      values: { colorway: 'cosmic_teal', accentColor: '', cabinetWidth: 0.78, hasTopper: true, plungerPull: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Arcade Glow',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', cabinetWidth: 0.66, hasTopper: true, plungerPull: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Widebody Retro Streamline',
      values: { colorway: 'classic_flame', accentColor: '#FF9E2C', cabinetWidth: 0.74, hasTopper: false, plungerPull: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'arcade_token_dispenser',
    'neon_arcade_stool',
    'retro_claw_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyber', 'classic_flame', 'cosmic_teal'], 'neon_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.78, 0.66);
  const hasTopper = options.hasTopper !== undefined ? Boolean(options.hasTopper) : true;
  const plungerPull = clamp(options.plungerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopper, plungerPull, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    neon_cyber:    { body: '#252B48', dark: '#1B1E2E', trim: '#C4CED9', brass: '#E2AE46', rubber: '#FF3B6B', glowA: '#00E5FF', glowB: '#FF3B6B' },
    classic_flame: { body: '#B8333A', dark: '#242228', trim: '#D0D8E2', brass: '#E8B64C', rubber: '#F2C14E', glowA: '#FF9E2C', glowB: '#FF4E50' },
    cosmic_teal:   { body: '#1E5B6B', dark: '#192630', trim: '#C8D6E0', brass: '#D9A74A', rubber: '#FF8A5B', glowA: '#38F2C0', glowB: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyber;
  const glowAHex = resolveHex(accentColor, pal.glowA);
  const glowBHex = pal.glowB;

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabL = 1.20 * S;
  const cabH = 0.36 * S;
  const footH = 0.032 * S;
  const legH = 0.68 * S;
  const cabBotY = legH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const wallT = 0.042 * S;
  const recessD = cabH * 0.56;
  const cavityFloorY = cabTopY - recessD;
  const slopeRad = 0.075;
  const bbW = cabW + 0.06 * S;
  const bbH = 0.70 * S;
  const bbD = 0.28 * S;
  const bbZ = -cabL * 0.5 + bbD * 0.44;
  const bbBotY = cabTopY - 0.012 * S;
  const bbCenterY = bbBotY + bbH * 0.5;
  const bbTopY = bbBotY + bbH;
  const topperH = hasTopper ? 0.22 * S : 0;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, cabW, cabL, cabH, footH, legH, cabBotY, cabCenterY, cabTopY,
    wallT, recessD, cavityFloorY, slopeRad,
    bbW, bbH, bbD, bbZ, bbBotY, bbCenterY, bbTopY, topperH,
    hasTopper, plungerPull, smoothVal
  });

  const matBody = makeMat('mat_pinball_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_pinball_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_pinball_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pinball_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_pinball_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pinball_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlowA = makeMat('mat_pinball_glow_a', 'emissive_core', {
    color: glowAHex, roughness: 0.16, metalness: 0.10,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matGlowB = makeMat('mat_pinball_glow_b', 'emissive_core', {
    color: glowBHex, roughness: 0.18, metalness: 0.10,
    emissive: glowBHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: glowBHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowBHex, nightEmissiveIntensity: 1.25
  });

  const matPlayfieldDecal = makeCanvasDecal('mat_pinball_playfield_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#141B36');
    grad.addColorStop(0.5, '#251D4A');
    grad.addColorStop(1, '#121526');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = 'rgba(255, 59, 107, 0.75)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.46, h * 0.34, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 3; i++) {
      const yPos = h * 0.56 + i * 38;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.46, yPos - 14);
      ctx2d.lineTo(w * 0.46 + 22, yPos + 12);
      ctx2d.lineTo(w * 0.46 - 22, yPos + 12);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('2X BONUS', w * 0.46, h * 0.51, w * 0.65);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MULTIBALL', w * 0.46, h * 0.80, w * 0.62);

    ctx2d.strokeStyle = '#E2AE46';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.86, h * 0.16);
    ctx2d.lineTo(w * 0.86, h * 0.94);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, roughness: 0.36, metalness: 0.08,
    transparent: false,
    dayEmissive: '#141B36', dayEmissiveIntensity: 0.06,
    nightEmissive: glowAHex, nightEmissiveIntensity: 0.24
  });

  const matBackglassDecal = makeCanvasDecal('mat_pinball_backglass_decal', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1B1038');
    bg.addColorStop(0.55, '#4A1858');
    bg.addColorStop(1, '#FF3B6B');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    for (let y = h * 0.62; y < h; y += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYPER', w * 0.5, h * 0.30, w - 56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('PINBALL', w * 0.5, h * 0.48, w - 56);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.08,
    transparent: false,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.65
  });

  const matDmdDecal = makeCanvasDecal('mat_pinball_dmd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#140B06';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2B14';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PLAYER 1   BALL 2', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 44px monospace';
    ctx2d.fillText('0984,500', w * 0.5, h * 0.80, w - 32);
  }, {
    width: 384, height: 128, roughness: 0.20, metalness: 0.05,
    transparent: false,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
  });

  const matSideArtDecal = makeCanvasDecal('mat_pinball_side_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2440';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.lineTo(w * 0.72, h * 0.18);
    ctx2d.lineTo(w, h * 0.18);
    ctx2d.lineTo(w * 0.28, h * 0.86);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.88);
    ctx2d.lineTo(w * 0.84, h * 0.28);
    ctx2d.lineTo(w, h * 0.44);
    ctx2d.lineTo(w * 0.36, h);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TURBO', w * 0.5, h * 0.62, w - 48);
  }, { width: 512, height: 192, roughness: 0.46, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
    const gA = rHex(applied.accentColor, p.glowA);
    if (matByName.mat_pinball_body) matByName.mat_pinball_body.color.set(p.body);
    if (matByName.mat_pinball_dark) matByName.mat_pinball_dark.color.set(p.dark);
    if (matByName.mat_pinball_chrome) matByName.mat_pinball_chrome.color.set(p.trim);
    if (matByName.mat_pinball_brass) matByName.mat_pinball_brass.color.set(p.brass);
    if (matByName.mat_pinball_rubber) matByName.mat_pinball_rubber.color.set(p.rubber);
    if (matByName.mat_pinball_glow_a) {
      matByName.mat_pinball_glow_a.color.set(gA);
      setDayEmissive(matByName.mat_pinball_glow_a, gA, 0.22);
      setNightEmissive(matByName.mat_pinball_glow_a, gA, 1.40);
    }
    if (matByName.mat_pinball_glow_b) {
      matByName.mat_pinball_glow_b.color.set(p.glowB);
      setDayEmissive(matByName.mat_pinball_glow_b, p.glowB, 0.18);
      setNightEmissive(matByName.mat_pinball_glow_b, p.glowB, 1.25);
    }
    if (matByName.mat_pinball_backglass_decal) {
      setDayEmissive(matByName.mat_pinball_backglass_decal, '#FFF6E5', 0.14);
      setNightEmissive(matByName.mat_pinball_backglass_decal, '#FFF6E5', 0.65);
    }
    if (matByName.mat_pinball_dmd_decal) {
      setDayEmissive(matByName.mat_pinball_dmd_decal, '#FF9E2C', 0.32);
      setNightEmissive(matByName.mat_pinball_dmd_decal, '#FF9E2C', 1.15);
    }
  });

  // 1. Primary Cabinet Shell & 4 Legs
  const cabGroup = makeGroup('pinball_cabinet_group');
  animGroup.add(cabGroup);

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabL, L.wallT, L.recessD, 0.015 * S, { upAxis: '+y' });
  const cabMesh = markNamedPart(makeMesh('pinball_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  cabGroup.add(cabMesh);
  cabGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.014 * S], [0.022 * S, L.footH], [0, L.footH]
  ], 12);
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.legH + 0.14 * S, 0.056 * S, 0.010 * S, 1, L.smoothVal, 1.12));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * (L.cabW * 0.5 - 0.012 * S);
      const lz = sz * (L.cabL * 0.5 - 0.045 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const foot = makeMesh(`pinball_foot_${tag}`, footGeo, matDark);
      foot.position.set(lx, 0, lz);
      cabGroup.add(foot);

      const leg = markNamedPart(makeMesh(`pinball_leg_${tag}`, legGeo, matChrome));
      leg.position.set(lx, L.footH + (L.legH + 0.14 * S) * 0.5 - 0.010 * S, lz);
      cabGroup.add(leg);

      for (const by of [0.045 * S, 0.105 * S]) {
        const bolt = makeMesh(`pinball_leg_bolt_${tag}_${by > 0.07 * S ? 'u' : 'l'}`, boltGeo, matBrass);
        bolt.position.set(lx + sx * 0.028 * S, L.cabBotY + by, lz);
        cabGroup.add(bolt);
      }
    }
  }
  footGeo.dispose();
  legGeo.dispose();
  boltGeo.dispose();

  // Side Chrome Rails, Flipper Buttons & Side Cabinet Art
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, L.cabL - 0.04 * S, 0.008 * S, 1, 2.8));
  const btnBezelGeo = new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.014 * S, 12);
  const btnCapGeo = new THREE.CylinderGeometry(0.019 * S, 0.020 * S, 0.016 * S, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`pinball_side_rail_${tag}`, railGeo, matChrome);
    rail.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabTopY + 0.004 * S, 0);
    cabGroup.add(rail);

    const bezel = makeMesh(`pinball_flipper_btn_bezel_${tag}`, btnBezelGeo, matChrome);
    bezel.rotation.z = Math.PI * 0.5;
    bezel.position.set(sx * (L.cabW * 0.5 + 0.005 * S), L.cabTopY - 0.085 * S, L.cabL * 0.5 - 0.13 * S);
    cabGroup.add(bezel);

    const cap = makeMesh(`pinball_flipper_btn_${tag}`, btnCapGeo, matGlowA, false);
    cap.rotation.z = Math.PI * 0.5;
    cap.position.set(sx * (L.cabW * 0.5 + 0.012 * S), L.cabTopY - 0.085 * S, L.cabL * 0.5 - 0.13 * S);
    cabGroup.add(cap);

    mountSurfaceDecal(`pinball_side_art_${tag}`, cabMesh, matSideArtDecal, [L.cabL * 0.72, L.cabH * 0.62], {
      face: sx > 0 ? '+x' : '-x',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: cabGroup
    });
  }
  railGeo.dispose();
  btnBezelGeo.dispose();
  btnCapGeo.dispose();

  // Front Lockdown Bar & Under-Cabinet Neon Strip
  const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, 0.048 * S, 0.078 * S, 0.016 * S, 2, 2.4));
  const lockBar = markNamedPart(makeMesh('pinball_lockdown_bar', lockBarGeo, matChrome));
  lockBar.position.set(0, L.cabTopY + 0.004 * S, L.cabL * 0.5 + 0.012 * S);
  cabGroup.add(lockBar);
  lockBarGeo.dispose();

  const underStripGeo = makeRoundedBox(L.cabW * 0.76, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const underStrip = makeMesh('pinball_under_neon', underStripGeo, matGlowA, false);
  underStrip.position.set(0, L.cabBotY - 0.004 * S, L.cabL * 0.5 - 0.08 * S);
  cabGroup.add(underStrip);
  underStripGeo.dispose();

  // 2. Recessed Coin Service Bay & Articulated Coin Door (door_l_pivot)
  const bayW = 0.26 * S;
  const bayH = 0.22 * S;
  const bayD = 0.056 * S;
  const bayX = -0.055 * S;
  const bayY = L.cabBotY + L.cabH * 0.44;
  const bayZ = L.cabL * 0.5 + 0.012 * S;

  const coinBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.022 * S, 0.036 * S, 0.008 * S, { face: '+z' });
  const coinBay = markNamedPart(makeMesh('pinball_coin_bay', coinBayGeo, matDark));
  coinBay.position.set(bayX, bayY, bayZ);
  cabGroup.add(coinBay);
  coinBayGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [bayX - bayW * 0.44, bayY, bayZ + bayD * 0.5 + 0.002 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: 0
  }));

  const doorPanelW = bayW * 0.88;
  const doorPanelH = bayH * 0.88;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorPanelW, doorPanelH, 0.016 * S, 0.005 * S, 1, 2.6));
  const doorMesh = markNamedPart(makeMesh('pinball_coin_door', doorGeo, matDark));
  doorMesh.position.set(doorPanelW * 0.5, 0, 0.008 * S);
  doorPivot.add(doorMesh);
  doorGeo.dispose();

  const slotGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  for (const [si, sx] of [[1, 0.32], [2, 0.68]]) {
    const slot = makeMesh(`pinball_coin_slot_${si}`, slotGeo, matGlowB, false);
    slot.position.set(doorPanelW * sx, 0.024 * S, 0.017 * S);
    doorPivot.add(slot);
  }
  slotGeo.dispose();

  const coinReturnGeo = makeRoundedBox(0.088 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const coinReturn = makeMesh('pinball_coin_return', coinReturnGeo, matChrome);
  coinReturn.position.set(doorPanelW * 0.5, -0.048 * S, 0.016 * S);
  doorPivot.add(coinReturn);
  coinReturnGeo.dispose();

  // 3. Spring-Loaded Shooter Plunger (prismatic_slide)
  const plungerX = L.cabW * 0.5 - 0.095 * S;
  const plungerY = L.cabBotY + L.cabH * 0.52;
  const plungerBaseZ = L.cabL * 0.5 + 0.008 * S;

  const plungerCollarGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, 0.018 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const plungerCollar = makeMesh('pinball_plunger_collar', plungerCollarGeo, matBrass);
  plungerCollar.rotation.x = Math.PI * 0.5;
  plungerCollar.position.set(plungerX, plungerY, plungerBaseZ - 0.008 * S);
  cabGroup.add(plungerCollar);
  plungerCollarGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [plungerX, plungerY, plungerBaseZ + 0.018 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.11 * S] },
    defaultOpenRatio: L.plungerPull
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_pull_offset', [0, 0, 0], [0, 0, L.plungerPull * 0.095 * S]);

  const rodGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.12 * S, 8);
  const rodMesh = makeMesh('pinball_plunger_rod', rodGeo, matChrome);
  rodMesh.rotation.x = Math.PI * 0.5;
  rodMesh.position.set(0, 0, 0.025 * S);
  plungerOffset.add(rodMesh);
  rodGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
  const knobMesh = markNamedPart(makeMesh('pinball_plunger_knob', knobGeo, matRubber));
  knobMesh.position.set(0, 0, 0.090 * S);
  plungerOffset.add(knobMesh);
  knobGeo.dispose();

  // 4. Sloped Playfield Interior (Decal, Bumpers, Slingshots, Flippers, Wireform Ramp, Ball)
  const playfieldGroup = makeGroup('pinball_playfield_group');
  playfieldGroup.position.set(0, L.cavityFloorY + 0.036 * S, 0);
  playfieldGroup.rotation.x = L.slopeRad;
  animGroup.add(playfieldGroup);

  const pfW = L.cabW - L.wallT * 2.08;
  const pfL = L.cabL - L.wallT * 2.08;
  const pfBoardGeo = makeRoundedBox(pfW, 0.024 * S, pfL, 0.006 * S, 1, 2.4);
  const pfBoard = markNamedPart(makeMesh('pinball_playfield_board', pfBoardGeo, matDark));
  playfieldGroup.add(pfBoard);
  pfBoardGeo.dispose();

  mountSurfaceDecal('pinball_playfield_art', pfBoard, matPlayfieldDecal, [pfW * 0.96, pfL * 0.96], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: playfieldGroup
  });

  // Shooter Lane Divider Wall
  const laneX = pfW * 0.5 - 0.068 * S;
  const laneWallGeo = makeRoundedBox(0.014 * S, 0.042 * S, pfL * 0.72, 0.004 * S, 1, 2.5);
  const laneWall = makeMesh('pinball_shooter_divider', laneWallGeo, matChrome);
  laneWall.position.set(laneX, 0.030 * S, pfL * 0.12);
  playfieldGroup.add(laneWall);
  laneWallGeo.dispose();

  // Chrome Pinball in Shooter Lane
  const rBall = 0.018 * S;
  const ballGeo = new THREE.SphereGeometry(rBall, 12, 10);
  const ballMesh = markNamedPart(makeMesh('pinball_steel_ball', ballGeo, matChrome));
  ballMesh.position.set(laneX + 0.034 * S, 0.012 * S + rBall, pfL * 0.34);
  playfieldGroup.add(ballMesh);
  ballGeo.dispose();

  // 3 Pop Bumpers (Lathe Mushroom Caps + Glowing Collars)
  const bumperCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.052 * S, 0.012 * S], [0.054 * S, 0.028 * S],
    [0.034 * S, 0.042 * S], [0, 0.046 * S]
  ], 14);
  const bumperBaseGeo = new THREE.CylinderGeometry(0.038 * S, 0.044 * S, 0.022 * S, 12);
  const bumperPositions = [
    [-pfW * 0.19, -pfL * 0.24, matGlowA],
    [pfW * 0.11, -pfL * 0.24, matGlowB],
    [-pfW * 0.04, -pfL * 0.09, matGlowA]
  ];
  for (const [bi, [bx, bz, bMat]] of bumperPositions.entries()) {
    const bBase = makeMesh(`pinball_bumper_base_${bi + 1}`, bumperBaseGeo, bMat, false);
    bBase.position.set(bx, 0.022 * S, bz);
    playfieldGroup.add(bBase);

    const bCap = markNamedPart(makeMesh(`pinball_bumper_cap_${bi + 1}`, bumperCapGeo, matRubber));
    bCap.position.set(bx, 0.030 * S, bz);
    playfieldGroup.add(bCap);
  }
  bumperCapGeo.dispose();
  bumperBaseGeo.dispose();

  // 2 Slingshot Bumpers
  const slingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, -0.075 * S], [0.036 * S, 0.068 * S], [-0.042 * S, 0.042 * S]],
    0.036 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const sling = makeMesh(`pinball_slingshot_${sx > 0 ? 'l' : 'r'}`, slingGeo, matGlowB, false);
    sling.position.set(sx * (pfW * 0.30) - 0.025 * S, 0.030 * S, pfL * 0.16);
    if (sx > 0) sling.rotation.y = Math.PI;
    playfieldGroup.add(sling);
  }
  slingGeo.dispose();

  // 2 Articulated Flippers (flipper_l_pivot / flipper_r_pivot)
  const flipperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.018 * S], [0.115 * S, -0.010 * S], [0.122 * S, 0], [0.115 * S, 0.010 * S], [0, 0.018 * S], [-0.014 * S, 0]],
    0.030 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const flipCenterX = -0.025 * S;
  const flipSpanX = pfW * 0.28;
  const flipZ = pfL * 0.31;

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const flipPivot = markNamedPart(mountPivotAtLocal(`flipper_${tag}_pivot`, playfieldGroup, [flipCenterX + sx * flipSpanX, 0.028 * S, flipZ], {
      role: 'flipper_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-32, 32] }
    }));
    const restYaw = sx < 0 ? -0.44 : Math.PI + 0.44;
    const flipOffset = makeOffsetGroup(flipPivot, `flipper_${tag}_offset`, { rot: [0, restYaw, 0] });
    const flipMesh = makeMesh(`pinball_flipper_${tag}`, flipperGeo, matRubber);
    flipOffset.add(flipMesh);
  }
  flipperGeo.dispose();

  // Upper Chrome Wireform Return Ramp
  const rampPts = [
    [-pfW * 0.36, 0.028 * S, pfL * 0.02],
    [-pfW * 0.36, 0.068 * S, -pfL * 0.32],
    [0, 0.072 * S, -pfL * 0.42],
    [pfW * 0.34, 0.056 * S, -pfL * 0.34],
    [pfW * 0.34, 0.028 * S, -pfL * 0.08]
  ];
  const rampGeo = makeTaperedTube(rampPts, 0.009 * S, 24, 8, { profile: 'round' });
  const rampMesh = markNamedPart(makeMesh('pinball_wireform_ramp', rampGeo, matChrome));
  playfieldGroup.add(rampMesh);
  rampGeo.dispose();

  // Playfield Cover Glass
  const pfGlassGeo = makeRoundedBox(pfW + 0.012 * S, 0.010 * S, pfL + 0.012 * S, 0.003 * S, 1, 2.2);
  const pfGlass = markNamedPart(makeMesh('pinball_playfield_glass', pfGlassGeo, matGlass, false));
  pfGlass.position.set(0, L.cabTopY - 0.014 * S, 0);
  cabGroup.add(pfGlass);
  pfGlassGeo.dispose();

  // 5. Rear Backbox Head Unit, Marquee Art, DMD & Speakers
  const backboxGroup = makeGroup('pinball_backbox_group');
  animGroup.add(backboxGroup);

  const bbGeo = makeRecessedPanel(L.bbW, L.bbH, L.bbD, 0.044 * S, 0.058 * S, 0.016 * S, { face: '+z' });
  const bbMesh = markNamedPart(makeMesh('pinball_backbox_body', bbGeo, matBody));
  bbMesh.position.set(0, L.bbCenterY, L.bbZ);
  backboxGroup.add(bbMesh);
  bbGeo.dispose();

  // Backbox-to-Cabinet Rear Structural Hinge Brackets
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pinball_backbox_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.42), L.cabTopY - 0.08 * S, -L.cabL * 0.5 + 0.02 * S],
      [sx * (L.cabW * 0.42), L.bbBotY + 0.14 * S, L.bbZ - L.bbD * 0.42],
      0.018 * S, matChrome, { embed: 0.022 * S, parent: backboxGroup }
    );
  }

  // Backglass Marquee Panel & Clear Glass Cover
  const marqueeW = L.bbW - 0.095 * S;
  const marqueeH = L.bbH * 0.62;
  const marqueeY = L.bbCenterY + L.bbH * 0.11;
  const marqueeZ = L.bbZ + L.bbD * 0.5 - 0.046 * S;

  const marqueeBackingGeo = makeRoundedBox(marqueeW, marqueeH, 0.016 * S, 0.004 * S, 1, 2.2);
  const marqueeBacking = markNamedPart(makeMesh('pinball_marquee_board', marqueeBackingGeo, matDark));
  marqueeBacking.position.set(0, marqueeY, marqueeZ);
  backboxGroup.add(marqueeBacking);
  marqueeBackingGeo.dispose();

  mountSurfaceDecal('pinball_backglass_art', marqueeBacking, matBackglassDecal, [marqueeW * 0.98, marqueeH * 0.98], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: backboxGroup
  });

  const bbGlassGeo = makeRoundedBox(marqueeW + 0.012 * S, marqueeH + 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const bbGlass = makeMesh('pinball_backbox_glass', bbGlassGeo, matGlass, false);
  bbGlass.position.set(0, marqueeY, L.bbZ + L.bbD * 0.5 - 0.014 * S);
  backboxGroup.add(bbGlass);
  bbGlassGeo.dispose();

  // Lower Speaker Panel & Dot-Matrix Score Display (DMD)
  const spkPanelH = L.bbH * 0.22;
  const spkPanelY = L.bbBotY + 0.044 * S + spkPanelH * 0.5;
  const spkPanelGeo = makeRoundedBox(marqueeW, spkPanelH, 0.022 * S, 0.006 * S, 1, 2.4);
  const spkPanel = markNamedPart(makeMesh('pinball_speaker_panel', spkPanelGeo, matDark));
  spkPanel.position.set(0, spkPanelY, L.bbZ + L.bbD * 0.5 - 0.028 * S);
  backboxGroup.add(spkPanel);
  spkPanelGeo.dispose();

  const dmdW = marqueeW * 0.48;
  const dmdH = spkPanelH * 0.72;
  mountSurfaceDecal('pinball_dmd_screen', spkPanel, matDmdDecal, [dmdW, dmdH], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: backboxGroup
  });

  const rSpeaker = spkPanelH * 0.36;
  const spkRingGeo = new THREE.TorusGeometry(rSpeaker, 0.008 * S, 8, 16);
  const spkConeGeo = new THREE.CylinderGeometry(rSpeaker * 0.86, rSpeaker * 0.86, 0.010 * S, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const spkX = sx * (marqueeW * 0.37);
    const ring = makeMesh(`pinball_speaker_ring_${tag}`, spkRingGeo, matChrome);
    ring.position.set(spkX, spkPanelY, L.bbZ + L.bbD * 0.5 - 0.014 * S);
    backboxGroup.add(ring);

    const cone = makeMesh(`pinball_speaker_grille_${tag}`, spkConeGeo, matBrass);
    cone.rotation.x = Math.PI * 0.5;
    cone.position.set(spkX, spkPanelY, L.bbZ + L.bbD * 0.5 - 0.018 * S);
    backboxGroup.add(cone);
  }
  spkRingGeo.dispose();
  spkConeGeo.dispose();

  // Rear Back-3/4 Polish: Ventilation Louver Bay & Service Access Panel
  const ventGeo = makeRecessedPanel(L.bbW * 0.58, L.bbH * 0.36, 0.032 * S, 0.024 * S, 0.018 * S, 0.006 * S, { face: '-z' });
  const ventPanel = markNamedPart(makeMesh('pinball_rear_vent_bay', ventGeo, matDark));
  ventPanel.position.set(0, L.bbCenterY + 0.04 * S, L.bbZ - L.bbD * 0.5 - 0.004 * S);
  backboxGroup.add(ventPanel);
  ventGeo.dispose();

  const powerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const powerBox = makeMesh('pinball_rear_power_box', powerBoxGeo, matChrome);
  powerBox.position.set(0, L.cabCenterY, -L.cabL * 0.5 - 0.012 * S);
  cabGroup.add(powerBox);
  powerBoxGeo.dispose();

  // 6. Optional Sculpted Arcade Topper (hasTopper structure knob)
  if (L.hasTopper) {
    const topperBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bbW * 0.68, 0.046 * S, 0.11 * S, 0.012 * S, 1, 2.6));
    const topperBase = markNamedPart(makeMesh('pinball_topper_base', topperBaseGeo, matChrome));
    topperBase.position.set(0, L.bbTopY + 0.018 * S, L.bbZ + 0.02 * S);
    backboxGroup.add(topperBase);
    topperBaseGeo.dispose();

    const topperArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.bbW * 0.30, 0], [-L.bbW * 0.24, 0.14 * S], [0, 0.19 * S],
        [L.bbW * 0.24, 0.14 * S], [L.bbW * 0.30, 0]
      ],
      0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
    ));
    const topperArch = markNamedPart(makeMesh('pinball_topper_arch', topperArchGeo, matBody));
    topperArch.position.set(0, L.bbTopY + 0.032 * S, L.bbZ + 0.02 * S);
    backboxGroup.add(topperArch);
    topperArchGeo.dispose();

    const topperStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    const topperStar = makeMesh('pinball_topper_emblem', topperStarGeo, matGlowA, false);
    topperStar.scale.set(1.1, 1.1, 0.52);
    topperStar.position.set(0, L.bbTopY + 0.125 * S, L.bbZ + 0.055 * S);
    backboxGroup.add(topperStar);
    topperStarGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.11 * S, 0.05 * S], [0.05 * S, 0.09 * S], [0.14 * S, 0.15 * S], [0.01 * S, 0.12 * S]],
      0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`pinball_topper_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matGlowB, false);
      fin.position.set(sx * (L.bbW * 0.26), L.bbTopY + 0.035 * S, L.bbZ + 0.02 * S);
      if (sx < 0) fin.rotation.y = Math.PI;
      backboxGroup.add(fin);
    }
    finGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bbTopY + L.topperH, L.bbZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.36, L.cabTopY + 0.028 * S, L.cabL * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cabGroup, {
    name: 'col_pinball_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(backboxGroup, {
    name: 'col_pinball_backbox',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}