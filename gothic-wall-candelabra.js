// Asset: gothic_wall_candelabra | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Wall-mounted gothic wrought-iron candelabra with lancet backplate, S-scroll braces,
// lathe-turned bobeches, beeswax pillars, optional hanging chains, and day/night flame glow.

export const meta = {
  id: 'gothic_wall_candelabra',
  name: 'Gothic Wall Candelabra',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'candelabra', 'sconce', 'candle', 'lamp', 'wall', 'dungeon', 'victorian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor flush at Z=0',
    slot_1: 'Primary candle flame VFX emitter anchor',
    slot_2: 'Secondary candle flame VFX emitter anchor',
    slot_3: 'Tertiary candle flame VFX emitter anchor',
    slot_4: 'Outer-left candle flame VFX emitter anchor',
    slot_5: 'Outer-right candle flame VFX emitter anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wrought_iron',
      options: ['wrought_iron', 'aged_bronze', 'crimson_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.86,
      step: 0.04
    },
    branchCount: {
      type: 'select',
      group: 'structure',
      default: '3',
      options: ['1', '3', '5']
    },
    hasHangingChains: {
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
      label: 'Wrought Iron Tri-Sconce',
      values: { colorway: 'wrought_iron', accentColor: '', armSpan: 0.62, branchCount: '3', hasHangingChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Single Sconce',
      values: { colorway: 'wrought_iron', accentColor: '', armSpan: 0.42, branchCount: '1', hasHangingChains: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Five-Branch',
      values: { colorway: 'aged_bronze', accentColor: '', armSpan: 0.86, branchCount: '5', hasHangingChains: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Crimson Vigil',
      values: { colorway: 'crimson_cathedral', accentColor: '#FF9E2C', armSpan: 0.66, branchCount: '3', hasHangingChains: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Five-Branch Sconce',
      values: { colorway: 'aged_bronze', accentColor: '#00E5FF', armSpan: 0.76, branchCount: '5', hasHangingChains: false, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_iron_chandelier',
    'wall_mounted_torch',
    'ornate_stone_pedestal',
    'stained_glass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wrought_iron', 'aged_bronze', 'crimson_cathedral'], 'wrought_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpanVal = clamp(options.armSpan, 0.42, 0.86, 0.62);
  const branchCountStr = pick(String(options.branchCount ?? '3'), ['1', '3', '5'], '3');
  const numBranches = Number(branchCountStr);
  const hasHangingChains = options.hasHangingChains !== undefined ? Boolean(options.hasHangingChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    armSpan: armSpanVal,
    branchCount: branchCountStr,
    hasHangingChains,
    nightMode,
    scale: scaleVal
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
    wrought_iron:      { iron: '#343A44', trim: '#C89B4B', stone: '#464C58', wax: '#F2E5C9', flame: '#FF9E2C', gem: '#C93B4B' },
    aged_bronze:       { iron: '#4F4234', trim: '#D9AE59', stone: '#5A4D41', wax: '#EFE3CA', flame: '#FFB347', gem: '#3B8C5A' },
    crimson_cathedral: { iron: '#2A262E', trim: '#D6A448', stone: '#5E2430', wax: '#F7ECD6', flame: '#FF8C24', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.wrought_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plateHalfW = 0.125 * S;
  const plateHalfH = 0.285 * S;
  const flangeD = 0.018 * S;
  const shieldD = 0.022 * S;
  const plateFrontZ = flangeD + shieldD;
  const hubY = -0.055 * S;
  const hubLen = 0.055 * S;
  const hubZ = plateFrontZ + hubLen;
  const reachZ = 0.245 * S;
  const knotY = hubY + 0.015 * S;
  const knotZ = plateFrontZ + reachZ;
  const armSpan = armSpanVal * S;
  const rArm = 0.011 * S;
  const rCup = 0.043 * S;
  const rCandle = 0.020 * S;
  const candleH = 0.145 * S;
  const rFlame = 0.012 * S;
  const rRivet = 0.010 * S;

  const L = strictLayout({
    S, numBranches, hasHangingChains,
    plateHalfW, plateHalfH, flangeD, shieldD, plateFrontZ,
    hubY, hubLen, hubZ, reachZ, knotY, knotZ, armSpan,
    rArm, rCup, rCandle, candleH, rFlame, rRivet
  });

  const matIron = makeMat('mat_candelabra_iron', 'primary_surface', {
    color: pal.iron,
    roughness: Math.max(0.38, Math.min(0.48, roleProfile.roughnessLadder.metal + 0.14)),
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_candelabra_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matStone = makeMat('mat_candelabra_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.78,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#231F1E',
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.25 : 0.65,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.25,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_crest_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wrought_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_candelabra_iron) matByName.mat_candelabra_iron.color.set(p.iron);
    if (matByName.mat_candelabra_trim) matByName.mat_candelabra_trim.color.set(p.trim);
    if (matByName.mat_candelabra_stone) matByName.mat_candelabra_stone.color.set(p.stone);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_candle_flame, fHex, 2.25);
    }
    if (matByName.mat_crest_gem) {
      matByName.mat_crest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_crest_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_crest_gem, gHex, 1.45);
    }
  });

  const makeGothicArchPoints = (hw, hh) => [
    [0, -hh],
    [hw * 0.70, -hh * 0.56],
    [hw * 0.94, -hh * 0.10],
    [hw, hh * 0.30],
    [hw * 0.68, hh * 0.68],
    [0, hh],
    [-hw * 0.68, hh * 0.68],
    [-hw, hh * 0.30],
    [-hw * 0.94, -hh * 0.10],
    [-hw * 0.70, -hh * 0.56]
  ];

  // Primary: Stepped Gothic Lancet Backplate (rear face flush at z = 0)
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeGothicArchPoints(L.plateHalfW, L.plateHalfH),
    L.flangeD, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const flangeMesh = markNamedPart(makeMesh('candelabra_backplate_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, 0, L.flangeD * 0.5);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeGothicArchPoints(L.plateHalfW - 0.020 * S, L.plateHalfH - 0.024 * S),
    L.shieldD, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const shieldMesh = markNamedPart(makeMesh('candelabra_backplate_shield', shieldGeo, matStone));
  shieldMesh.position.set(0, 0, L.flangeD + L.shieldD * 0.5);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  // Raised gilded gothic border rib framing the upper lancet arch
  const framePts = [
    [-L.plateHalfW * 0.72, -L.plateHalfH * 0.48, L.plateFrontZ + 0.004 * S],
    [-L.plateHalfW * 0.80, L.plateHalfH * 0.24, L.plateFrontZ + 0.004 * S],
    [-L.plateHalfW * 0.50, L.plateHalfH * 0.60, L.plateFrontZ + 0.004 * S],
    [0, L.plateHalfH * 0.86, L.plateFrontZ + 0.004 * S],
    [L.plateHalfW * 0.50, L.plateHalfH * 0.60, L.plateFrontZ + 0.004 * S],
    [L.plateHalfW * 0.80, L.plateHalfH * 0.24, L.plateFrontZ + 0.004 * S],
    [L.plateHalfW * 0.72, -L.plateHalfH * 0.48, L.plateFrontZ + 0.004 * S]
  ];
  const frameGeo = makeTaperedTube(framePts, 0.0075 * S, 24, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
  const frameMesh = markNamedPart(makeMesh('candelabra_lancet_trim', frameGeo, matTrim));
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Gothic Rose-Window Medallion Decal on unobstructed upper shield
  const matRoseDecal = makeCanvasDecal('mat_gothic_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#2A262E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const px = cx + Math.cos(a) * (rOuter * 0.54);
      const py = cy + Math.sin(a) * (rOuter * 0.54);
      ctx2d.beginPath();
      ctx2d.arc(px, py, rOuter * 0.20, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('candelabra_rose_crest', shieldMesh, matRoseDecal, [0.105 * S, 0.105 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.115 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top & Bottom Lathe-Turned Gothic Spire Finials
  const topFinialGeo = makeLatheProfile([
    [0, -0.015 * S],
    [0.022 * S, -0.010 * S],
    [0.016 * S, 0.015 * S],
    [0.026 * S, 0.036 * S],
    [0.012 * S, 0.062 * S],
    [0.018 * S, 0.088 * S],
    [0.005 * S, 0.128 * S],
    [0, 0.145 * S]
  ], 14);
  const topFinial = markNamedPart(makeMesh('candelabra_top_finial', topFinialGeo, matTrim));
  topFinial.position.set(0, L.plateHalfH - 0.006 * S, L.flangeD + L.shieldD * 0.45);
  animGroup.add(topFinial);
  topFinialGeo.dispose();

  const botFinialGeo = makeLatheProfile([
    [0, -0.115 * S],
    [0.006 * S, -0.095 * S],
    [0.022 * S, -0.056 * S],
    [0.014 * S, -0.028 * S],
    [0.024 * S, -0.008 * S],
    [0.018 * S, 0.016 * S],
    [0, 0.020 * S]
  ], 14);
  const botFinial = markNamedPart(makeMesh('candelabra_bottom_finial', botFinialGeo, matTrim));
  botFinial.position.set(0, -L.plateHalfH + 0.008 * S, L.flangeD + L.shieldD * 0.45);
  animGroup.add(botFinial);
  botFinialGeo.dispose();

  // 4 Chunky Forged Mounting Rivets on Backplate Shoulders
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-L.plateHalfW * 0.68, L.plateHalfH * 0.28],
    [L.plateHalfW * 0.68, L.plateHalfH * 0.28],
    [-L.plateHalfW * 0.58, -L.plateHalfH * 0.42],
    [L.plateHalfW * 0.58, -L.plateHalfH * 0.42]
  ];
  for (const [idx, [rx, ry]] of rivetCoords.entries()) {
    const rv = makeMesh(`candelabra_rivet_${idx + 1}`, rivetGeo, matTrim);
    rv.position.set(rx, ry, L.plateFrontZ + 0.003 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Secondary: Protruding Wall Bracket Collar & Forged S-Scroll Support Braces
  const collarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.044 * S, -0.010 * S],
    [0.038 * S, 0.012 * S],
    [0.026 * S, 0.028 * S],
    [0.032 * S, 0.042 * S],
    [0.022 * S, L.hubLen],
    [0, L.hubLen + 0.006 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('candelabra_bracket_collar', collarGeo, matIron));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.hubY, L.plateFrontZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Main Cantilever Projection Arm
  const mainArmPts = [
    [0, L.hubY, L.plateFrontZ + 0.010 * S],
    [0, L.hubY - 0.012 * S, L.plateFrontZ + L.reachZ * 0.42],
    [0, L.knotY - 0.010 * S, L.plateFrontZ + L.reachZ * 0.76],
    [0, L.knotY, L.knotZ]
  ];
  const mainArmGeo = makeTaperedTube(mainArmPts, [0.016 * S, 0.013 * S, 0.012 * S, 0.014 * S], 18, 10, { profile: 'rect', squareness: 0.45 });
  const mainArmMesh = markNamedPart(makeMesh('candelabra_main_cantilever', mainArmGeo, matIron));
  animGroup.add(mainArmMesh);
  mainArmGeo.dispose();

  // Sweeping Lower Gothic S-Scroll Support Brace (embedded in lower backplate -> underside of cantilever)
  const lowerScrollPts = [
    [0, -L.plateHalfH * 0.74, L.plateFrontZ - 0.008 * S],
    [0, -L.plateHalfH * 0.66, L.plateFrontZ + 0.068 * S],
    [0, -L.plateHalfH * 0.42, L.plateFrontZ + 0.048 * S],
    [0, L.hubY - 0.068 * S, L.plateFrontZ + L.reachZ * 0.58],
    [0, L.knotY - 0.006 * S, L.plateFrontZ + L.reachZ * 0.82]
  ];
  const lowerScrollGeo = makeTaperedTube(lowerScrollPts, [0.010 * S, 0.009 * S, 0.0085 * S, 0.009 * S, 0.008 * S], 22, 8, { profile: 'rect', squareness: 0.4 });
  const lowerScrollMesh = markNamedPart(makeMesh('candelabra_lower_scroll', lowerScrollGeo, matIron));
  animGroup.add(lowerScrollMesh);
  lowerScrollGeo.dispose();

  // Upper Forged C-Scroll Accent Arch above the Bracket Collar
  const upperScrollPts = [
    [0, L.hubY + 0.072 * S, L.plateFrontZ - 0.008 * S],
    [0, L.hubY + 0.064 * S, L.plateFrontZ + 0.056 * S],
    [0, L.hubY + 0.022 * S, L.plateFrontZ + 0.088 * S],
    [0, L.hubY - 0.006 * S, L.plateFrontZ + L.reachZ * 0.52]
  ];
  const upperScrollGeo = makeTaperedTube(upperScrollPts, 0.0075 * S, 16, 8, { profile: 'rect', squareness: 0.4 });
  const upperScrollMesh = makeMesh('candelabra_upper_scroll', upperScrollGeo, matTrim);
  animGroup.add(upperScrollMesh);
  upperScrollGeo.dispose();

  // Central Forged Junction Knot + Focal Gothic Cabochon Gem
  const knotGeo = makeLatheProfile([
    [0, -0.046 * S],
    [0.010 * S, -0.036 * S],
    [0.026 * S, -0.016 * S],
    [0.032 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.016 * S, 0.030 * S],
    [0, 0.034 * S]
  ], 14);
  const knotMesh = markNamedPart(makeMesh('candelabra_central_knot', knotGeo, matTrim));
  knotMesh.position.set(0, L.knotY, L.knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('candelabra_focal_gem', gemGeo, matGem, false));
  gemMesh.position.set(0, L.knotY, L.knotZ + 0.028 * S);
  gemMesh.scale.set(0.85, 1.25, 0.65);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  // Compute branch target tips (guaranteed non-overlapping bobeche spacing)
  const branchTips = [];
  if (L.numBranches === 1) {
    branchTips.push({ x: 0, y: L.knotY + 0.072 * S, z: L.knotZ + 0.012 * S, tilt: 0 });
  } else if (L.numBranches === 3) {
    branchTips.push({ x: 0, y: L.knotY + 0.095 * S, z: L.knotZ + 0.042 * S, tilt: 0 });
    branchTips.push({ x: -L.armSpan * 0.5, y: L.knotY + 0.052 * S, z: L.knotZ + 0.008 * S, tilt: -1 });
    branchTips.push({ x: L.armSpan * 0.5, y: L.knotY + 0.052 * S, z: L.knotZ + 0.008 * S, tilt: 1 });
  } else {
    branchTips.push({ x: 0, y: L.knotY + 0.105 * S, z: L.knotZ + 0.052 * S, tilt: 0 });
    branchTips.push({ x: -L.armSpan * 0.27, y: L.knotY + 0.072 * S, z: L.knotZ + 0.032 * S, tilt: -1 });
    branchTips.push({ x: L.armSpan * 0.27, y: L.knotY + 0.072 * S, z: L.knotZ + 0.032 * S, tilt: 1 });
    branchTips.push({ x: -L.armSpan * 0.50, y: L.knotY + 0.038 * S, z: L.knotZ - 0.014 * S, tilt: -2 });
    branchTips.push({ x: L.armSpan * 0.50, y: L.knotY + 0.038 * S, z: L.knotZ - 0.014 * S, tilt: 2 });
  }

  // Reusable sculpted bobeche cup, brass collar, beeswax candle, and teardrop flame geometries
  const bobecheGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.015 * S, -0.014 * S],
    [0.022 * S, -0.004 * S],
    [L.rCup, 0.008 * S],
    [L.rCup * 1.04, 0.016 * S],
    [L.rCup * 0.90, 0.019 * S],
    [L.rCandle * 1.08, 0.008 * S],
    [0, 0.006 * S]
  ], 18);

  const cupCollarGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rCandle * 1.24, 0.006 * S],
    [L.rCandle * 1.16, 0.024 * S],
    [L.rCandle * 1.02, 0.028 * S],
    [0, 0.026 * S]
  ], 14);

  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 1.02, 0.004 * S],
    [L.rCandle * 0.96, L.candleH * 0.48],
    [L.rCandle * 1.04, L.candleH * 0.94],
    [L.rCandle * 0.88, L.candleH],
    [L.rCandle * 0.42, L.candleH - 0.009 * S],
    [0, L.candleH - 0.011 * S]
  ], 16);

  const wickGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.0024 * S, -0.005 * S],
    [0.0018 * S, 0.014 * S],
    [0, 0.016 * S]
  ], 8);

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.72, 0.006 * S],
    [L.rFlame, 0.018 * S],
    [L.rFlame * 0.68, 0.036 * S],
    [L.rFlame * 0.22, 0.054 * S],
    [0, 0.064 * S]
  ], 12);

  // Build Branches, Bobeches, Candles, Wax Drips, Wicks & Flames
  for (const [bIdx, tip] of branchTips.entries()) {
    const n = bIdx + 1;
    const hFactor = tip.tilt === 0 ? 1.08 : (Math.abs(tip.tilt) === 1 ? 0.96 : 0.86);
    const localCandleH = L.candleH * hFactor;

    if (tip.tilt === 0) {
      const stemPts = [
        [0, L.knotY, L.knotZ],
        [0, L.knotY + (tip.y - L.knotY) * 0.45, L.knotZ + (tip.z - L.knotZ) * 0.75],
        [tip.x, tip.y - 0.008 * S, tip.z]
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.013 * S, 0.010 * S, 0.011 * S], 14, 10, { profile: 'round' });
      const stemMesh = markNamedPart(makeMesh(`candelabra_branch_arm_${n}`, stemGeo, matIron));
      animGroup.add(stemMesh);
      stemGeo.dispose();

      // Twin side volute scrolls for single-branch silhouette richness
      if (L.numBranches === 1) {
        for (const [vIdx, sx] of [-1, 1].entries()) {
          const volPts = [
            [0, L.knotY - 0.004 * S, L.knotZ],
            [sx * 0.068 * S, L.knotY - 0.022 * S, L.knotZ - 0.012 * S],
            [sx * 0.088 * S, L.knotY + 0.032 * S, L.knotZ + 0.006 * S],
            [sx * 0.036 * S, tip.y - 0.012 * S, tip.z]
          ];
          const volGeo = makeTaperedTube(volPts, 0.007 * S, 16, 8, { profile: 'rect', squareness: 0.4 });
          const volMesh = makeMesh(`candelabra_single_volute_${vIdx + 1}`, volGeo, matTrim);
          animGroup.add(volMesh);
          volGeo.dispose();
        }
      }
    } else {
      const sgn = Math.sign(tip.x);
      const dipY = L.knotY - (Math.abs(tip.tilt) === 2 ? 0.058 * S : 0.042 * S);
      const armPts = [
        [0, L.knotY - 0.004 * S, L.knotZ],
        [tip.x * 0.36, dipY, L.knotZ + (tip.z - L.knotZ) * 0.35],
        [tip.x * 0.78, dipY + 0.022 * S, L.knotZ + (tip.z - L.knotZ) * 0.82],
        [tip.x, tip.y - 0.008 * S, tip.z]
      ];
      const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.010 * S], 18, 8, { profile: 'rect', squareness: 0.4 });
      const armMesh = markNamedPart(makeMesh(`candelabra_branch_arm_${n}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      // Decorative scroll volute tucked under the curving arm
      const curlPts = [
        [tip.x * 0.42, dipY + 0.002 * S, L.knotZ + (tip.z - L.knotZ) * 0.42],
        [tip.x * 0.56 + sgn * 0.018 * S, dipY - 0.034 * S, L.knotZ + (tip.z - L.knotZ) * 0.58],
        [tip.x * 0.34, dipY - 0.032 * S, L.knotZ + (tip.z - L.knotZ) * 0.44]
      ];
      const curlGeo = makeTaperedTube(curlPts, 0.006 * S, 12, 6, { profile: 'round' });
      const curlMesh = makeMesh(`candelabra_branch_curl_${n}`, curlGeo, matTrim);
      animGroup.add(curlMesh);
      curlGeo.dispose();
    }

    const cup = markNamedPart(makeMesh(`candelabra_bobeche_${n}`, bobecheGeo, matIron));
    cup.position.set(tip.x, tip.y, tip.z);
    animGroup.add(cup);

    const cupCollar = makeMesh(`candelabra_cup_collar_${n}`, cupCollarGeo, matTrim);
    cupCollar.position.set(tip.x, tip.y, tip.z);
    animGroup.add(cupCollar);

    const candle = markNamedPart(makeMesh(`candelabra_candle_${n}`, candleGeo, matWax));
    candle.position.set(tip.x, tip.y + 0.004 * S, tip.z);
    candle.scale.set(1, hFactor, 1);
    candle.rotation.set((rand() - 0.5) * 0.03, rand() * Math.PI * 2, (rand() - 0.5) * 0.03);
    animGroup.add(candle);

    const candleTopY = tip.y + 0.004 * S + localCandleH;

    // Sculpted melted wax drip hugging the upper candle rim
    const dripGeo = makeSmoothBlob(0.012 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 0.72, scaleY: 1.65, scaleZ: 0.65, seed: 11 + n * 7
    });
    const dripAngle = (n * 1.9) % (Math.PI * 2);
    const dripMesh = makeMesh(`candelabra_wax_drip_${n}`, dripGeo, matWax);
    dripMesh.position.set(
      tip.x + Math.cos(dripAngle) * (L.rCandle * 0.86),
      candleTopY - 0.022 * S,
      tip.z + Math.sin(dripAngle) * (L.rCandle * 0.86)
    );
    animGroup.add(dripMesh);
    dripGeo.dispose();

    const wick = makeMesh(`candelabra_wick_${n}`, wickGeo, matWick, false);
    wick.position.set(tip.x, candleTopY - 0.008 * S, tip.z);
    animGroup.add(wick);

    const flame = markNamedPart(makeMesh(`candelabra_flame_${n}`, flameGeo, matFlame, false));
    flame.position.set(tip.x, candleTopY + 0.002 * S, tip.z);
    flame.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
    animGroup.add(flame);

    addSocket(`slot_${n}`, animGroup, [tip.x, candleTopY + 0.036 * S, tip.z], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  bobecheGeo.dispose();
  cupCollarGeo.dispose();
  candleGeo.dispose();
  wickGeo.dispose();
  flameGeo.dispose();

  // Optional Structural Detail: Hanging Gothic Catenary Chains & Lower Pendant Drop
  if (L.hasHangingChains) {
    const pendantY = L.knotY - 0.105 * S;
    const pendantPts = [
      [0, L.knotY - 0.036 * S, L.knotZ],
      [0, pendantY + 0.012 * S, L.knotZ]
    ];
    const pendantStemGeo = makeTaperedTube(pendantPts, 0.0045 * S, 8, 6, { profile: 'round' });
    const pendantStem = makeMesh('candelabra_pendant_stem', pendantStemGeo, matTrim);
    animGroup.add(pendantStem);
    pendantStemGeo.dispose();

    const pendantDropGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const pendantDrop = markNamedPart(makeMesh('candelabra_pendant_drop', pendantDropGeo, matTrim));
    pendantDrop.position.set(0, pendantY, L.knotZ);
    pendantDrop.scale.set(0.75, 1.35, 0.75);
    animGroup.add(pendantDrop);
    pendantDropGeo.dispose();

    if (L.numBranches >= 3) {
      const outerLeft = branchTips[branchTips.length - 2];
      const outerRight = branchTips[branchTips.length - 1];
      for (const [cIdx, outer] of [outerLeft, outerRight].entries()) {
        const chainPts = [
          [outer.x, outer.y - 0.012 * S, outer.z],
          [outer.x * 0.64, pendantY - 0.028 * S, L.knotZ + (outer.z - L.knotZ) * 0.62],
          [outer.x * 0.28, pendantY - 0.024 * S, L.knotZ + (outer.z - L.knotZ) * 0.28],
          [0, pendantY + 0.006 * S, L.knotZ]
        ];
        const chainGeo = makeTaperedTube(chainPts, 0.0048 * S, 20, 6, { profile: 'round' });
        const chainMesh = markNamedPart(makeMesh(`candelabra_chain_${cIdx + 1}`, chainGeo, matIron));
        animGroup.add(chainMesh);
        chainGeo.dispose();
      }
    } else {
      const swagPts = [
        [0, L.knotY - 0.036 * S, L.knotZ],
        [0, -L.plateHalfH * 0.84, L.plateFrontZ + L.reachZ * 0.56],
        [0, -L.plateHalfH - 0.042 * S, L.flangeD + L.shieldD * 0.45]
      ];
      const swagGeo = makeTaperedTube(swagPts, 0.0048 * S, 18, 6, { profile: 'round' });
      const swagMesh = markNamedPart(makeMesh('candelabra_chain_1', swagGeo, matIron));
      animGroup.add(swagMesh);
      swagGeo.dispose();
    }
  }

  addSocket('wall_mount', animGroup, [0, L.hubY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_candelabra_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}