// Asset: neon_cocktail_glass_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'neon_cocktail_glass_sign',
  name: 'Neon Cocktail Glass Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'emissive_signage', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['neon', 'cocktail', 'sign', 'bar', 'lounge', 'signage', 'lighting', 'cyberpunk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting plane center (+Z outward, +Y up)',
    top_stack: 'Top transformer housing deck for small props or status markers',
    vfx_emitter: 'Front neon cocktail focal center for ambient glow or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'miami_vice',
      options: ['miami_vice', 'cyber_lime', 'retro_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasBorderFrame: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGarnishOlive: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Miami Vice Lounge Sign',
      values: { colorway: 'miami_vice', accentColor: '', signWidth: 1.15, hasBorderFrame: true, hasGarnishOlive: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Martini',
      values: { colorway: 'cyber_lime', accentColor: '', signWidth: 0.85, hasBorderFrame: false, hasGarnishOlive: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Speakeasy Marquee',
      values: { colorway: 'retro_amber', accentColor: '', signWidth: 1.50, hasBorderFrame: true, hasGarnishOlive: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'miami_vice', accentColor: '#FF3B6B', signWidth: 1.20, hasBorderFrame: true, hasGarnishOlive: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Frameless Cyber Bar Sign',
      values: { colorway: 'cyber_lime', accentColor: '#00E5FF', signWidth: 1.35, hasBorderFrame: false, hasGarnishOlive: true, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'neon_open_sign',
    'vintage_bar_stool',
    'wall_sconce_lantern',
    'wooden_liquor_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['miami_vice', 'cyber_lime', 'retro_amber'], 'miami_vice');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.85, 1.55, 1.15);
  const hasBorderFrame = options.hasBorderFrame !== undefined ? Boolean(options.hasBorderFrame) : true;
  const hasGarnishOlive = options.hasGarnishOlive !== undefined ? Boolean(options.hasGarnishOlive) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasBorderFrame, hasGarnishOlive, nightMode, scale: scaleVal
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
    miami_vice:  { board: '#1C222E', frame: '#363E4D', brass: '#D4A24C', rubber: '#22262E', primary: '#FF3B8D', secondary: '#00E5FF', garnish: '#6BFF4E', led: '#00E5FF' },
    cyber_lime:  { board: '#182124', frame: '#323E42', brass: '#B8C4D0', rubber: '#1F2528', primary: '#39FF6A', secondary: '#00D9FF', garnish: '#FF5A79', led: '#39FF6A' },
    retro_amber: { board: '#241C19', frame: '#453731', brass: '#E2A84B', rubber: '#26201E', primary: '#FF9E2C', secondary: '#FF4B5C', garnish: '#8AE84A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.miami_vice;
  const primaryHex = resolveHex(accentColor, pal.primary);

  const S = scaleVal;
  const boardW = signWidth * S;
  const boardH = Math.max(0.98 * S, signWidth * 0.92 * S);
  const boardD = 0.088 * S;
  const recessBorder = 0.056 * S;
  const recessDepth = 0.030 * S;
  const boardCy = boardH * 0.5;
  const recessBackZ = boardD * 0.5 - recessDepth;
  const tubeZ = recessBackZ + 0.050 * S;
  const rTubeMain = 0.0155 * S;
  const rTubeAccent = 0.0130 * S;
  const rTubeBorder = 0.0135 * S;
  const transW = Math.min(boardW * 0.44, 0.42 * S);
  const transH = 0.105 * S;
  const transD = 0.082 * S;
  const transCy = boardH + transH * 0.5 - 0.010 * S;
  const transTopY = boardH + transH - 0.010 * S;
  const railD = 0.022 * S;
  const backWallZ = -boardD * 0.5 - railD;
  const glassScale = Math.min(boardW, boardH) * 0.72;
  const glassCy = boardCy + 0.055 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, recessBorder, recessDepth, boardCy,
    recessBackZ, tubeZ, rTubeMain, rTubeAccent, rTubeBorder,
    transW, transH, transD, transCy, transTopY, railD, backWallZ,
    glassScale, glassCy, hasBorderFrame, hasGarnishOlive
  });

  const matBoard = makeMat('mat_sign_backboard', 'primary_surface', {
    color: pal.board, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_sign_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: primaryHex, roughness: 0.10, metalness: 0.05,
    emissive: primaryHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: primaryHex, dayEmissiveIntensity: 0.42,
    nightEmissive: primaryHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: pal.secondary, roughness: 0.10, metalness: 0.05,
    emissive: pal.secondary, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: pal.secondary, dayEmissiveIntensity: 0.38,
    nightEmissive: pal.secondary, nightEmissiveIntensity: 1.55
  });
  const matNeonGarnish = makeMat('mat_neon_garnish', 'emissive_core', {
    color: pal.garnish, roughness: 0.12, metalness: 0.05,
    emissive: pal.garnish, emissiveIntensity: nightMode ? 1.45 : 0.34,
    dayEmissive: pal.garnish, dayEmissiveIntensity: 0.34,
    nightEmissive: pal.garnish, nightEmissiveIntensity: 1.45
  });
  const matLed = makeMat('mat_transformer_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.08,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.40
  });

  registerMaterialEffect(matNeonPrimary, { pulseHz: 0.42, pulseAmpRange: [0.90, 1.10] });
  registerMaterialEffect(matNeonSecondary, { pulseHz: 0.55, pulseAmpRange: [0.92, 1.08] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.miami_vice;
    const pHex = rHex(applied.accentColor, p.primary);
    if (matByName.mat_sign_backboard) matByName.mat_sign_backboard.color.set(p.board);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.brass);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.rubber);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(pHex);
      setDayEmissive(matByName.mat_neon_primary, pHex, 0.42);
      setNightEmissive(matByName.mat_neon_primary, pHex, 1.65);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.secondary);
      setDayEmissive(matByName.mat_neon_secondary, p.secondary, 0.38);
      setNightEmissive(matByName.mat_neon_secondary, p.secondary, 1.55);
    }
    if (matByName.mat_neon_garnish) {
      matByName.mat_neon_garnish.color.set(p.garnish);
      setDayEmissive(matByName.mat_neon_garnish, p.garnish, 0.34);
      setNightEmissive(matByName.mat_neon_garnish, p.garnish, 1.45);
    }
    if (matByName.mat_transformer_led) {
      matByName.mat_transformer_led.color.set(p.led);
      setDayEmissive(matByName.mat_transformer_led, p.led, 0.24);
      setNightEmissive(matByName.mat_transformer_led, p.led, 1.40);
    }
  });

  // 1. Primary Recessed Signboard & Corner Hardware
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.recessBorder, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('sign_backboard', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardCy, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, L.boardD + 0.014 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.boardW * 0.5 - 0.030 * S);
      const cy = L.boardCy + sy * (L.boardH * 0.5 - 0.030 * S);
      const corner = makeMesh(`sign_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(cx, cy, 0);
      animGroup.add(corner);

      const rivet = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matFrame);
      rivet.position.set(cx, cy, L.boardD * 0.5 + 0.009 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 2. Top Transformer Housing, Cooling Fins & Power Conduit (Top-Down + Back-3/4 Polish)
  const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.transW, L.transH, L.transD, 0.014 * S, 2, 2.5));
  const transMesh = markNamedPart(makeMesh('transformer_housing', transGeo, matFrame));
  transMesh.position.set(0, L.transCy, -0.004 * S);
  animGroup.add(transMesh);
  transGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.transH * 0.68, L.transD + 0.012 * S, 0.003 * S, 1, 2.8));
  const finCount = 5;
  for (let i = 0; i < finCount; i++) {
    const fx = ((i / (finCount - 1)) - 0.5) * (L.transW * 0.64);
    const fin = makeMesh(`transformer_fin_${i + 1}`, finGeo, matBoard);
    fin.position.set(fx, L.transCy + 0.010 * S, -0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.012 * S, 10);
  const ledBezel = makeMesh('transformer_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(L.transW * 0.36, L.transCy, L.transD * 0.5 - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const ledLens = markNamedPart(makeMesh('transformer_led_lens', ledLensGeo, matLed, false));
  ledLens.position.set(L.transW * 0.36, L.transCy, L.transD * 0.5 + 0.003 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const eyeboltGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`hang_eyebolt_${sx > 0 ? 'l' : 'r'}`, eyeboltGeo, matBrass);
    eye.position.set(sx * (L.boardW * 0.34), L.boardH + 0.018 * S, 0);
    animGroup.add(eye);
  }
  eyeboltGeo.dispose();

  // Rear Wall-Mount Cleats, Standoff Pads, Service Plate & Conduit (Back-3/4 Polish)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.78, 0.044 * S, L.railD + 0.008 * S, 0.007 * S, 1, 2.8));
  for (const [rIdx, ry] of [[1, L.boardH * 0.24], [2, L.boardH * 0.76]]) {
    const rail = makeMesh(`rear_mount_rail_${rIdx}`, railGeo, matFrame);
    rail.position.set(0, ry, -L.boardD * 0.5 - L.railD * 0.5 + 0.004 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.38, L.boardH * 0.28, 0.014 * S, 0.006 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('rear_service_plate', rearPlateGeo, matFrame));
  rearPlate.position.set(0, L.boardCy, -L.boardD * 0.5 - 0.005 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matCautionDecal = makeCanvasDecal('mat_rear_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NEON 12KV • AC', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('rear_caution_label', rearPlate, matCautionDecal, [L.boardW * 0.30, L.boardH * 0.16], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const conduitPts = [
    [L.transW * 0.28, L.transCy - 0.010 * S, -L.transD * 0.36],
    [L.transW * 0.40, L.boardH - 0.04 * S, -L.boardD * 0.5 - 0.018 * S],
    [L.boardW * 0.14, L.boardCy + 0.14 * S, -L.boardD * 0.5 - 0.016 * S],
    [L.boardW * 0.06, L.boardCy + 0.04 * S, -L.boardD * 0.5 - 0.004 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.011 * S, lodSeg(16, 10), lodSeg(8, 6), { profile: 'round', capEnds: true });
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 3. Bottom Retro Marquee Nameplate + Canvas Decal
  const plateW = L.boardW * 0.66;
  const plateH = 0.105 * S;
  const plateY = L.recessBorder + plateH * 0.5 + 0.042 * S;
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.022 * S, 0.008 * S, 1, 2.8));
  const marqueeMesh = markNamedPart(makeMesh('marquee_banner_plate', marqueeGeo, matFrame));
  marqueeMesh.position.set(0, plateY, L.recessBackZ + 0.010 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COCKTAIL LOUNGE', w * 0.5, h * 0.52, w - 44);
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.14,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('marquee_banner_decal', marqueeMesh, matMarqueeDecal, [plateW * 0.90, plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Hero Neon Cocktail Glass Sculpture (Martini Bowl, Stem, Base, Liquid, Bubbles)
  const gS = L.glassScale;
  const rimY = L.glassCy + gS * 0.30;
  const rimHalfW = gS * 0.34;
  const apexY = L.glassCy - gS * 0.04;
  const baseY = L.glassCy - gS * 0.33;
  const baseHalfW = gS * 0.20;
  const zT = L.tubeZ;

  // Helper to anchor neon tubes physically to backboard with dark ceramic standoffs
  let standoffIdx = 0;
  const addStandoff = (x, y, zFront = zT, radius = 0.0068 * S) => {
    standoffIdx += 1;
    makeStrutBetween(
      `neon_standoff_${standoffIdx}`,
      [x, y, L.recessBackZ - 0.004 * S],
      [x, y, zFront - 0.002 * S],
      [radius * 1.25, radius],
      matRubber,
      { embed: 0.006 * S, radialSeg: 7, parent: animGroup }
    );
  };

  // Martini V-Bowl + Rim closed neon tube
  const bowlPts = [
    [-rimHalfW, rimY, zT],
    [-rimHalfW * 0.48, rimY + 0.006 * S, zT],
    [0, rimY + 0.008 * S, zT],
    [rimHalfW * 0.48, rimY + 0.006 * S, zT],
    [rimHalfW, rimY, zT],
    [rimHalfW * 0.52, (rimY + apexY) * 0.5, zT],
    [0.018 * S, apexY + 0.012 * S, zT],
    [0, apexY, zT],
    [-0.018 * S, apexY + 0.012 * S, zT],
    [-rimHalfW * 0.52, (rimY + apexY) * 0.5, zT]
  ];
  const bowlGeo = makeTaperedTube(bowlPts, L.rTubeMain, lodSeg(44, 24), lodSeg(10, 7), { profile: 'round', closed: true });
  const bowlMesh = markNamedPart(makeMesh('neon_cocktail_bowl', bowlGeo, matNeonPrimary, false));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  addStandoff(-rimHalfW * 0.85, rimY);
  addStandoff(rimHalfW * 0.85, rimY);
  addStandoff(-rimHalfW * 0.45, (rimY + apexY) * 0.5);
  addStandoff(rimHalfW * 0.45, (rimY + apexY) * 0.5);
  addStandoff(0, apexY + 0.006 * S);

  // Martini Stem & Base neon tube
  const stemPts = [
    [0, apexY - 0.012 * S, zT],
    [0, (apexY + baseY) * 0.5, zT],
    [0, baseY + 0.018 * S, zT]
  ];
  const stemGeo = makeTaperedTube(stemPts, L.rTubeMain, lodSeg(14, 8), lodSeg(10, 7), { profile: 'round', capEnds: true });
  const stemMesh = markNamedPart(makeMesh('neon_cocktail_stem', stemGeo, matNeonPrimary, false));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const basePts = [
    [-baseHalfW, baseY, zT],
    [-baseHalfW * 0.5, baseY + 0.016 * S, zT],
    [0, baseY + 0.022 * S, zT],
    [baseHalfW * 0.5, baseY + 0.016 * S, zT],
    [baseHalfW, baseY, zT]
  ];
  const baseTubeGeo = makeTaperedTube(basePts, L.rTubeMain, lodSeg(20, 12), lodSeg(10, 7), { profile: 'round', capEnds: true });
  const baseTubeMesh = markNamedPart(makeMesh('neon_cocktail_base', baseTubeGeo, matNeonPrimary, false));
  animGroup.add(baseTubeMesh);
  baseTubeGeo.dispose();

  addStandoff(0, (apexY + baseY) * 0.5);
  addStandoff(-baseHalfW * 0.82, baseY + 0.006 * S);
  addStandoff(baseHalfW * 0.82, baseY + 0.006 * S);

  // Rubber Electrode Boots at base ends
  const bootGeo = new THREE.CylinderGeometry(L.rTubeMain * 1.28, L.rTubeMain * 1.38, 0.026 * S, 8);
  for (const sx of [-1, 1]) {
    const boot = makeMesh(`electrode_boot_base_${sx > 0 ? 'l' : 'r'}`, bootGeo, matRubber);
    boot.rotation.z = Math.PI / 2;
    boot.position.set(sx * (baseHalfW + 0.006 * S), baseY, zT);
    animGroup.add(boot);
  }
  bootGeo.dispose();

  // Liquid Wave Meniscus inside bowl (Secondary Neon Cyan/Accent)
  const liqY = apexY + (rimY - apexY) * 0.62;
  const liqHalfW = rimHalfW * 0.54;
  const liqPts = [
    [-liqHalfW, liqY, zT + 0.003 * S],
    [-liqHalfW * 0.5, liqY + 0.022 * S, zT + 0.003 * S],
    [0, liqY - 0.014 * S, zT + 0.003 * S],
    [liqHalfW * 0.5, liqY + 0.020 * S, zT + 0.003 * S],
    [liqHalfW, liqY - 0.004 * S, zT + 0.003 * S]
  ];
  const liqGeo = makeTaperedTube(liqPts, L.rTubeAccent, lodSeg(22, 12), lodSeg(9, 6), { profile: 'round', capEnds: true });
  const liqMesh = markNamedPart(makeMesh('neon_liquid_wave', liqGeo, matNeonSecondary, false));
  animGroup.add(liqMesh);
  liqGeo.dispose();
  addStandoff(-liqHalfW * 0.72, liqY + 0.008 * S, zT + 0.003 * S, 0.0055 * S);
  addStandoff(liqHalfW * 0.72, liqY + 0.008 * S, zT + 0.003 * S, 0.0055 * S);

  // Effervescent Neon Bubbles floating above rim
  const bubbleSpecs = [
    { id: 1, x: -rimHalfW * 0.24, y: rimY + 0.075 * S, r: 0.024 * S },
    { id: 2, x: -rimHalfW * 0.04, y: rimY + 0.130 * S, r: 0.018 * S },
    { id: 3, x: -rimHalfW * 0.40, y: rimY + 0.120 * S, r: 0.014 * S }
  ];
  for (const b of bubbleSpecs) {
    const bGeo = new THREE.TorusGeometry(b.r, 0.0085 * S, 8, lodSeg(16, 10));
    const bMesh = makeMesh(`neon_bubble_${b.id}`, bGeo, matNeonSecondary, false);
    bMesh.position.set(b.x, b.y, zT);
    animGroup.add(bMesh);
    bGeo.dispose();
    addStandoff(b.x, b.y - b.r * 0.85, zT, 0.0048 * S);
  }

  // 5. Optional Cocktail Garnish (Olive + Skewer Pick + Citrus Lime Wedge)
  if (L.hasGarnishOlive) {
    const pickA = [rimHalfW * 0.06, liqY - 0.045 * S, zT + 0.012 * S];
    const pickB = [rimHalfW * 0.68, rimY + 0.145 * S, zT + 0.012 * S];
    const pickGeo = makeTaperedTube([pickA, pickB], 0.0095 * S, 10, 8, { profile: 'round', capEnds: true });
    const pickMesh = markNamedPart(makeMesh('neon_cocktail_pick', pickGeo, matNeonSecondary, false));
    animGroup.add(pickMesh);
    pickGeo.dispose();

    const pickTipGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const pickTip = makeMesh('neon_pick_bead', pickTipGeo, matBrass);
    pickTip.position.set(pickB[0], pickB[1], pickB[2]);
    animGroup.add(pickTip);
    pickTipGeo.dispose();
    addStandoff(pickB[0] - 0.04 * S, pickB[1] - 0.03 * S, zT + 0.010 * S, 0.005 * S);

    // Sculpted Neon Olive on the pick
    const oliveCx = (pickA[0] + pickB[0]) * 0.54;
    const oliveCy = (pickA[1] + pickB[1]) * 0.54;
    const olivePairs = [
      [0, -0.046 * S],
      [0.022 * S, -0.038 * S],
      [0.036 * S, -0.015 * S],
      [0.038 * S, 0.012 * S],
      [0.026 * S, 0.036 * S],
      [0, 0.046 * S]
    ];
    const oliveGeo = makeLatheProfile(olivePairs, lodSeg(14, 10), [1, 1, 0.72]);
    const oliveMesh = markNamedPart(makeMesh('neon_garnish_olive', oliveGeo, matNeonGarnish, false));
    oliveMesh.position.set(oliveCx, oliveCy, zT + 0.012 * S);
    oliveMesh.rotation.z = -0.58;
    animGroup.add(oliveMesh);
    oliveGeo.dispose();

    const pimentoGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const pimentoMesh = makeMesh('neon_olive_pimento', pimentoGeo, matNeonPrimary, false);
    pimentoMesh.position.set(oliveCx + 0.016 * S, oliveCy + 0.028 * S, zT + 0.018 * S);
    animGroup.add(pimentoMesh);
    pimentoGeo.dispose();
    addStandoff(oliveCx, oliveCy, zT + 0.004 * S, 0.0055 * S);

    // Citrus Lime Wedge perched on right rim
    const wedgePts = [];
    const rWedge = 0.092 * S;
    wedgePts.push([0, 0]);
    for (let i = 0; i <= 8; i++) {
      const a = -0.25 + (i / 8) * Math.PI * 1.05;
      wedgePts.push([Math.cos(a) * rWedge, Math.sin(a) * rWedge]);
    }
    const wedgeGeo = makeBeveledExtrude(wedgePts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 });
    const wedgeMesh = markNamedPart(makeMesh('neon_lime_wedge', wedgeGeo, matNeonGarnish, false));
    wedgeMesh.position.set(rimHalfW - 0.018 * S, rimY + 0.006 * S, zT - 0.004 * S);
    wedgeMesh.rotation.z = -0.35;
    animGroup.add(wedgeMesh);
    wedgeGeo.dispose();
    addStandoff(rimHalfW + 0.012 * S, rimY + 0.036 * S, zT - 0.004 * S, 0.0052 * S);
  }

  // 6. Optional Outer Neon Border Tubing + Brass Retainer Clamps
  if (L.hasBorderFrame) {
    const bw = L.boardW * 0.5 - L.recessBorder - 0.038 * S;
    const bh = L.boardH * 0.5 - L.recessBorder - 0.038 * S;
    const ch = 0.055 * S;
    const borderZ = L.recessBackZ + 0.036 * S;

    for (const sx of [-1, 1]) {
      const bPts = [
        [sx * 0.05 * S, L.boardCy + bh, borderZ],
        [sx * (bw - ch), L.boardCy + bh, borderZ],
        [sx * bw, L.boardCy + bh - ch, borderZ],
        [sx * bw, L.boardCy - bh + ch, borderZ],
        [sx * (bw - ch), L.boardCy - bh, borderZ],
        [sx * 0.05 * S, L.boardCy - bh, borderZ]
      ];
      const bGeo = makeTaperedTube(bPts, L.rTubeBorder, lodSeg(28, 16), lodSeg(8, 6), { profile: 'round', capEnds: true });
      const bMesh = markNamedPart(makeMesh(`neon_border_tube_${sx > 0 ? 'l' : 'r'}`, bGeo, matNeonSecondary, false));
      animGroup.add(bMesh);
      bGeo.dispose();

      // Brass border retainer clamps + standoffs
      for (const sy of [-1, 0, 1]) {
        const cy = L.boardCy + sy * (bh * 0.62);
        addStandoff(sx * bw, cy, borderZ, 0.006 * S);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.034 * S, 0.004 * S, 1, 2.6));
        const clampMesh = makeMesh(`border_clamp_${sx > 0 ? 'l' : 'r'}_${sy + 2}`, clampGeo, matBrass);
        clampMesh.position.set(sx * bw, cy, borderZ - 0.004 * S);
        animGroup.add(clampMesh);
        clampGeo.dispose();
      }
    }
  }

  // 7. Sockets & Colliders
  addSocket('wall_mount', animGroup, [0, L.boardCy, L.backWallZ], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.transTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0, L.glassCy, L.tubeZ + 0.022 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(boardMesh, {
    name: 'col_sign_board',
    type: 'box',
    parentNode: animGroup,
    pad: 0.015 * S,
    layer: 'prop'
  });
  addAutoCollider(transMesh, {
    name: 'col_sign_transformer',
    type: 'box',
    parentNode: animGroup,
    pad: 0.008 * S,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}