// Asset: gothic_candle_stand | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Gothic floor-standing candelabra with sculpted tripod scrolls, fluted baluster column, optional lancet filigree cage, and day/night flickering wax candles.

export const meta = {
  id: 'gothic_candle_stand',
  name: 'Gothic Candle Stand',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'candle', 'candelabra', 'lamp', 'dungeon', 'medieval', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Central crown flame tip anchor for dynamic fire VFX or point light attachment',
    top_stack: 'Central gothic chalice seat for swapping candles, skulls, or arcane orbs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wrought_iron',
      options: ['wrought_iron', 'gilded_cathedral', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.10,
      max: 2.15,
      step: 0.05
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasGothicArchCage: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wrought Iron 3-Arm Stand',
      values: { colorway: 'wrought_iron', accentColor: '', standHeight: 1.55, armCount: 3, hasGothicArchCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Pillar',
      values: { colorway: 'obsidian_crypt', accentColor: '', standHeight: 1.15, armCount: 1, hasGothicArchCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cathedral 5-Arm',
      values: { colorway: 'gilded_cathedral', accentColor: '', standHeight: 2.05, armCount: 5, hasGothicArchCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Candelabra',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', standHeight: 1.65, armCount: 4, hasGothicArchCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Branch Sanctuary Stand',
      values: { colorway: 'gilded_cathedral', accentColor: '#FF9E2C', standHeight: 1.40, armCount: 2, hasGothicArchCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'cathedral_hanging_chandelier',
    'carved_stone_altar',
    'iron_dungeon_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wrought_iron', 'gilded_cathedral', 'obsidian_crypt'], 'wrought_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.10, 2.15, 1.55);
  const armCount = clampInt(options.armCount, 1, 5, 3);
  const hasGothicArchCage = options.hasGothicArchCage !== undefined ? Boolean(options.hasGothicArchCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, armCount, hasGothicArchCage, nightMode, scale: scaleVal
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
    wrought_iron:     { metal: '#343A42', trim: '#C89B4B', stone: '#68707A', wax: '#F2E7CF', flame: '#FF9E2C', halo: '#FF6B1A' },
    gilded_cathedral: { metal: '#4A3828', trim: '#E0B24C', stone: '#8B867D', wax: '#FFF6E5', flame: '#FFB347', halo: '#FF7F24' },
    obsidian_crypt:   { metal: '#232730', trim: '#8E99A8', stone: '#4E5460', wax: '#D8D4CC', flame: '#FF8438', halo: '#E84A27' }
  };
  const pal = PALETTES[colorway] || PALETTES.wrought_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = scaleVal;
  const totalH = standHeight * S;
  const footPadH = 0.032 * S;
  const baseBellY = 0.055 * S;
  const baseBellH = 0.165 * S;
  const rBaseFoot = 0.285 * S;
  const rBaseBell = 0.125 * S;
  const rStem = 0.034 * S;
  const stemStartY = baseBellY + baseBellH - 0.014 * S;
  const crownHubY = totalH - 0.30 * S;
  const crownCupY = totalH - 0.21 * S;
  const armSpan = (armCount >= 4 ? 0.255 : 0.235) * S;
  const armCupY = crownHubY + 0.045 * S;
  const rHeroCandle = (armCount === 1 ? 0.044 : 0.036) * S;
  const heroCandleH = (armCount === 1 ? 0.20 : 0.165) * S;
  const rSideCandle = 0.025 * S;
  const sideCandleH = 0.135 * S;
  const rFlameHero = 0.017 * S;
  const flameHeroH = 0.058 * S;
  const rFlameSide = 0.013 * S;
  const flameSideH = 0.046 * S;
  const cageMidY = stemStartY + (crownHubY - stemStartY) * 0.62;
  const cageH = Math.min(0.24 * S, (crownHubY - stemStartY) * 0.34);

  const L = strictLayout({
    S, totalH, footPadH, baseBellY, baseBellH, rBaseFoot, rBaseBell, rStem,
    stemStartY, crownHubY, crownCupY, armSpan, armCupY,
    rHeroCandle, heroCandleH, rSideCandle, sideCandleH,
    rFlameHero, flameHeroH, rFlameSide, flameSideH, cageMidY, cageH
  });

  const matMetal = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.metal, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_gothic_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matWick = makeMat('mat_wick_char', 'cloth_accent', {
    color: '#221E1C', roughness: 0.90, metalness: 0.0
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: haloHex, roughness: 0.16, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.42 : 0.22, depthWrite: false,
    renderOrder: 2,
    emissive: haloHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.28,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wrought_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.metal);
    if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_flame_core, fHex, 0.45);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(hHex);
      matByName.mat_flame_halo.opacity = applied.nightMode ? 0.42 : 0.22;
      setDayEmissive(matByName.mat_flame_halo, hHex, 0.28);
      setNightEmissive(matByName.mat_flame_halo, hHex, 1.45);
    }
  });

  const baseColliderNodes = [];
  const upperColliderNodes = [];

  // 1. Sculpted Central Base Bell, Stepped Stone Plinth & Brass Collar
  const baseBellGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBell * 0.96, 0],
    [L.rBaseBell * 1.04, L.baseBellH * 0.16],
    [L.rBaseBell * 0.88, L.baseBellH * 0.42],
    [L.rBaseBell * 0.68, L.baseBellH * 0.70],
    [L.rStem * 1.65, L.baseBellH * 0.88],
    [L.rStem * 1.35, L.baseBellH],
    [0, L.baseBellH]
  ], 16);
  const baseBellMesh = markNamedPart(makeMesh('stand_base_bell', baseBellGeo, matMetal));
  baseBellMesh.position.set(0, L.baseBellY, 0);
  animGroup.add(baseBellMesh);
  baseColliderNodes.push(baseBellMesh);
  baseBellGeo.dispose();

  const stonePlinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBell * 1.18, 0],
    [L.rBaseBell * 1.12, 0.042 * S],
    [L.rBaseBell * 0.92, 0.068 * S],
    [0, 0.068 * S]
  ], 8);
  const stonePlinthMesh = markNamedPart(makeMesh('stand_stone_plinth', bakeConvexEdgeHighlight(stonePlinthGeo), matStone));
  stonePlinthMesh.position.set(0, 0.008 * S, 0);
  animGroup.add(stonePlinthMesh);
  baseColliderNodes.push(stonePlinthMesh);
  stonePlinthGeo.dispose();

  const baseCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rStem * 1.85, 0],
    [L.rStem * 2.02, 0.016 * S],
    [L.rStem * 1.72, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const baseCollarMesh = makeMesh('stand_base_collar', bakeConvexEdgeHighlight(baseCollarGeo), matTrim);
  baseCollarMesh.position.set(0, L.baseBellY + L.baseBellH - 0.016 * S, 0);
  animGroup.add(baseCollarMesh);
  baseCollarGeo.dispose();

  // 2. Three Forged S-Scroll Tripod Legs, Clawed Feet & Buttress Braces
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footPadH, 0.088 * S, 0.012 * S, 2, 2.35, 0.88));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);

    const legPts = [
      [sx * (L.rBaseBell * 0.58), L.baseBellY + L.baseBellH * 0.78, sz * (L.rBaseBell * 0.58)],
      [sx * (L.rBaseFoot * 0.56), L.baseBellY + L.baseBellH * 0.96, sz * (L.rBaseFoot * 0.56)],
      [sx * (L.rBaseFoot * 0.92), L.baseBellY + L.baseBellH * 0.36, sz * (L.rBaseFoot * 0.92)],
      [sx * (L.rBaseFoot * 0.96), L.footPadH * 0.72, sz * (L.rBaseFoot * 0.96)]
    ];
    const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.022 * S, 0.019 * S, 0.016 * S], 14, 8, {
      profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`stand_tripod_leg_${i + 1}`, legGeo, matMetal));
    animGroup.add(legMesh);
    baseColliderNodes.push(legMesh);
    legGeo.dispose();

    const bracePts = [
      [sx * (L.rBaseBell * 0.72), L.baseBellY + L.baseBellH * 0.22, sz * (L.rBaseBell * 0.72)],
      [sx * (L.rBaseFoot * 0.62), L.baseBellY + L.baseBellH * 0.42, sz * (L.rBaseFoot * 0.62)],
      [sx * (L.rBaseFoot * 0.80), L.baseBellY + L.baseBellH * 0.62, sz * (L.rBaseFoot * 0.80)]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.011 * S, 0.010 * S, 0.011 * S], 10, 6, { capEnds: true });
    const braceMesh = makeMesh(`stand_leg_scroll_${i + 1}`, braceGeo, matTrim);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const footPad = makeMesh(`stand_foot_pad_${i + 1}`, footPadGeo, matTrim);
    footPad.position.set(sx * L.rBaseFoot, L.footPadH * 0.5, sz * L.rBaseFoot);
    footPad.rotation.y = ang;
    animGroup.add(footPad);
    baseColliderNodes.push(footPad);

    const kneeRivet = makeMesh(`stand_leg_rivet_${i + 1}`, rivetGeo, matTrim);
    kneeRivet.position.set(sx * (L.rBaseFoot * 0.84), L.baseBellY + L.baseBellH * 0.66, sz * (L.rBaseFoot * 0.84));
    animGroup.add(kneeRivet);
  }
  footPadGeo.dispose();

  // Front Gothic Shield Escutcheon + Circular Rose Window Medallion Decal
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.048 * S], [0.044 * S, 0.048 * S], [0.040 * S, -0.014 * S], [0, -0.056 * S], [-0.040 * S, -0.014 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const shieldMesh = markNamedPart(makeMesh('stand_front_escutcheon', shieldGeo, matTrim));
  shieldMesh.position.set(0, L.baseBellY + L.baseBellH * 0.44, L.rBaseBell * 0.90);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const matRoseDecal = makeCanvasDecal('mat_gothic_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#252830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C76E';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.58, cy + Math.sin(a) * rad * 0.58, rad * 0.14, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.30, clipCircle: true });

  mountSurfaceDecal('stand_rose_medallion', shieldMesh, matRoseDecal, [0.064 * S, 0.064 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Turned Baluster Central Column & 4 Vertical Fluted Ribs
  const stemSpan = L.crownCupY - L.stemStartY;
  const stemGeo = makeLatheProfile([
    [0, 0],
    [L.rStem * 1.40, 0],
    [L.rStem * 1.10, stemSpan * 0.06],
    [L.rStem * 0.86, stemSpan * 0.24],
    [L.rStem * 1.48, stemSpan * 0.32],
    [L.rStem * 1.72, stemSpan * 0.37],
    [L.rStem * 1.42, stemSpan * 0.42],
    [L.rStem * 0.82, stemSpan * 0.50],
    [L.rStem * 0.80, stemSpan * 0.74],
    [L.rStem * 1.56, stemSpan * 0.83],
    [L.rStem * 1.88, stemSpan * 0.90],
    [L.rStem * 1.45, stemSpan * 0.96],
    [L.rStem * 1.15, stemSpan],
    [0, stemSpan]
  ], 16);
  const stemMesh = markNamedPart(makeMesh('stand_central_column', stemGeo, matMetal));
  stemMesh.position.set(0, L.stemStartY, 0);
  animGroup.add(stemMesh);
  upperColliderNodes.push(stemMesh);
  stemGeo.dispose();

  const knopRingGeo = makeLatheProfile([
    [0, 0],
    [L.rStem * 1.92, 0],
    [L.rStem * 2.08, 0.015 * S],
    [L.rStem * 1.86, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const midKnopRing = makeMesh('stand_mid_knop_ring', bakeConvexEdgeHighlight(knopRingGeo), matTrim);
  midKnopRing.position.set(0, L.stemStartY + stemSpan * 0.355, 0);
  animGroup.add(midKnopRing);

  const hubKnopRing = makeMesh('stand_hub_knop_ring', bakeConvexEdgeHighlight(knopRingGeo), matTrim);
  hubKnopRing.position.set(0, L.stemStartY + stemSpan * 0.885, 0);
  animGroup.add(hubKnopRing);
  knopRingGeo.dispose();

  for (let rIdx = 0; rIdx < 4; rIdx++) {
    const rAng = (rIdx * Math.PI) / 2 + Math.PI / 4;
    const rx = Math.sin(rAng);
    const rz = Math.cos(rAng);
    const ribPts = [
      [rx * (L.rStem * 1.05), L.stemStartY + stemSpan * 0.08, rz * (L.rStem * 1.05)],
      [rx * (L.rStem * 0.94), L.stemStartY + stemSpan * 0.24, rz * (L.rStem * 0.94)],
      [rx * (L.rStem * 1.32), L.stemStartY + stemSpan * 0.37, rz * (L.rStem * 1.32)],
      [rx * (L.rStem * 0.92), L.stemStartY + stemSpan * 0.56, rz * (L.rStem * 0.92)],
      [rx * (L.rStem * 1.08), L.stemStartY + stemSpan * 0.82, rz * (L.rStem * 1.08)]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.008 * S, 12, 6, { capEnds: true });
    const ribMesh = makeMesh(`stand_column_rib_${rIdx + 1}`, ribGeo, matTrim);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 4. Optional Gothic Pointed-Arch Filigree Cage Around Upper-Mid Stem
  if (hasGothicArchCage) {
    const cageBotY = L.cageMidY - L.cageH * 0.5;
    const cageTopY = L.cageMidY + L.cageH * 0.5;
    const rCage = L.rStem * 2.45;

    const cageRingGeo = new THREE.TorusGeometry(rCage * 0.92, 0.009 * S, 8, 18);
    const cageRingBot = markNamedPart(makeMesh('gothic_cage_ring_bot', cageRingGeo, matTrim));
    cageRingBot.rotation.x = Math.PI / 2;
    cageRingBot.position.set(0, cageBotY + 0.025 * S, 0);
    animGroup.add(cageRingBot);

    const cageRingTop = markNamedPart(makeMesh('gothic_cage_ring_top', cageRingGeo, matTrim));
    cageRingTop.rotation.x = Math.PI / 2;
    cageRingTop.position.set(0, cageTopY - 0.025 * S, 0);
    animGroup.add(cageRingTop);
    cageRingGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.014 * S, 0.014 * S],
      [0.006 * S, 0.042 * S],
      [0, 0.062 * S]
    ], 8);

    for (let cIdx = 0; cIdx < 4; cIdx++) {
      const cAng = (cIdx * Math.PI) / 2;
      const cx = Math.sin(cAng);
      const cz = Math.cos(cAng);
      const archPts = [
        [cx * (L.rStem * 0.72), cageBotY, cz * (L.rStem * 0.72)],
        [cx * rCage, cageBotY + L.cageH * 0.24, cz * rCage],
        [cx * (rCage * 1.06), L.cageMidY, cz * (rCage * 1.06)],
        [cx * (rCage * 0.92), cageTopY - L.cageH * 0.16, cz * (rCage * 0.92)],
        [cx * (L.rStem * 0.72), cageTopY, cz * (L.rStem * 0.72)]
      ];
      const archGeo = makeTaperedTube(archPts, [0.009 * S, 0.011 * S, 0.011 * S, 0.010 * S, 0.009 * S], 12, 6, { capEnds: true });
      const archMesh = makeMesh(`gothic_cage_rib_${cIdx + 1}`, archGeo, matMetal);
      animGroup.add(archMesh);
      archGeo.dispose();

      const finial = makeMesh(`gothic_cage_finial_${cIdx + 1}`, finialGeo, matTrim);
      finial.position.set(cx * (rCage * 0.92), cageTopY - 0.022 * S, cz * (rCage * 0.92));
      animGroup.add(finial);
    }
    finialGeo.dispose();
  }

  // Reusable Builder Helpers Inside buildAsset Scope (Drip Pan + Candle + Wax Drips + Flame)
  const buildCandleAssembly = (prefix, posX, posY, posZ, rPan, rCan, canH, rFlm, flmH, isHero) => {
    const panH = (isHero ? 0.056 : 0.044) * S;
    const panGeo = makeLatheProfile([
      [0, 0],
      [rPan * 0.34, 0],
      [rPan * 0.44, panH * 0.28],
      [rPan * 0.96, panH * 0.72],
      [rPan * 1.06, panH * 0.92],
      [rPan * 0.96, panH],
      [rCan * 1.08, panH * 0.62],
      [0, panH * 0.58]
    ], 16);
    const panMesh = markNamedPart(makeMesh(`${prefix}_drip_pan`, panGeo, matMetal));
    panMesh.position.set(posX, posY, posZ);
    animGroup.add(panMesh);
    upperColliderNodes.push(panMesh);
    panGeo.dispose();

    const panLipGeo = new THREE.TorusGeometry(rPan * 1.01, 0.006 * S, 8, 16);
    const panLip = makeMesh(`${prefix}_pan_rim`, panLipGeo, matTrim);
    panLip.rotation.x = Math.PI / 2;
    panLip.position.set(posX, posY + panH * 0.93, posZ);
    animGroup.add(panLip);
    panLipGeo.dispose();

    const waxBaseY = posY + panH * 0.52;
    const candleGeo = makeLatheProfile([
      [0, 0],
      [rCan * 1.04, 0],
      [rCan * 1.00, canH * 0.25],
      [rCan * 0.96, canH * 0.78],
      [rCan * 1.02, canH * 0.96],
      [rCan * 0.82, canH],
      [rCan * 0.45, canH * 0.94],
      [0, canH * 0.92]
    ], 14);
    const candleMesh = markNamedPart(makeMesh(`${prefix}_candle`, candleGeo, matWax));
    candleMesh.position.set(posX, waxBaseY, posZ);
    candleMesh.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(candleMesh);
    upperColliderNodes.push(candleMesh);
    candleGeo.dispose();

    const dripCount = isHero ? 3 : 2;
    for (let d = 0; d < dripCount; d++) {
      const dAng = (d * Math.PI * 2) / dripCount + rand() * 0.9;
      const dx = Math.sin(dAng);
      const dz = Math.cos(dAng);
      const dripLen = canH * (0.34 + rand() * 0.36);
      const dripPts = [
        [posX + dx * (rCan * 0.88), waxBaseY + canH * 0.96, posZ + dz * (rCan * 0.88)],
        [posX + dx * (rCan * 1.04), waxBaseY + canH * 0.92 - dripLen * 0.45, posZ + dz * (rCan * 1.04)],
        [posX + dx * (rCan * 1.03), waxBaseY + canH * 0.92 - dripLen, posZ + dz * (rCan * 1.03)]
      ];
      const dripGeo = makeTaperedTube(dripPts, [0.005 * S, 0.0045 * S, 0.0065 * S], 8, 6, { capEnds: true });
      const dripMesh = makeMesh(`${prefix}_wax_drip_${d + 1}`, dripGeo, matWax);
      animGroup.add(dripMesh);
      dripGeo.dispose();
    }

    const wickBaseY = waxBaseY + canH * 0.91;
    const wickH = 0.022 * S;
    const wickGeo = makeTaperedTube([
      [posX, wickBaseY, posZ],
      [posX + 0.002 * S, wickBaseY + wickH * 0.6, posZ],
      [posX + 0.004 * S, wickBaseY + wickH, posZ]
    ], [0.0028 * S, 0.0024 * S, 0.0018 * S], 6, 5, { capEnds: true });
    const wickMesh = makeMesh(`${prefix}_wick`, wickGeo, matWick, false);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flameBaseY = wickBaseY + wickH * 0.72;
    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [rFlm * 0.65, flmH * 0.14],
      [rFlm, flmH * 0.34],
      [rFlm * 0.72, flmH * 0.64],
      [rFlm * 0.28, flmH * 0.86],
      [0, flmH]
    ], 10);
    const flameCore = markNamedPart(makeMesh(`${prefix}_flame`, flameCoreGeo, matFlameCore, false));
    flameCore.position.set(posX + 0.003 * S, flameBaseY, posZ);
    animGroup.add(flameCore);
    flameCoreGeo.dispose();

    const flameHaloGeo = makeLatheProfile([
      [0, -0.004 * S],
      [rFlm * 1.35, flmH * 0.22],
      [rFlm * 1.48, flmH * 0.42],
      [rFlm * 0.95, flmH * 0.74],
      [0, flmH * 1.16]
    ], 10);
    const flameHalo = makeMesh(`${prefix}_flame_halo`, flameHaloGeo, matFlameHalo, false);
    flameHalo.position.set(posX + 0.003 * S, flameBaseY, posZ);
    animGroup.add(flameHalo);
    flameHaloGeo.dispose();

    return { panTopY: posY + panH, flameTipY: flameBaseY + flmH };
  };

  // 5. Central Gothic Crown Chalice, Pointed Crown Petals & Hero Pillar Candle
  const rHeroPan = (armCount === 1 ? 0.105 : 0.088) * S;
  const heroMetrics = buildCandleAssembly(
    'crown_center', 0, L.crownCupY, 0, rHeroPan, L.rHeroCandle, L.heroCandleH, L.rFlameHero, L.flameHeroH, true
  );

  const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.014 * S, 0.032 * S], [0, 0.056 * S], [-0.014 * S, 0.032 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (let pIdx = 0; pIdx < 4; pIdx++) {
    const pAng = (pIdx * Math.PI) / 2;
    const petal = makeMesh(`crown_petal_${pIdx + 1}`, petalGeo, matTrim);
    petal.position.set(Math.sin(pAng) * (rHeroPan * 0.92), L.crownCupY + 0.032 * S, Math.cos(pAng) * (rHeroPan * 0.92));
    petal.rotation.y = pAng;
    petal.rotation.x = 0.24;
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // 6. Radial S-Scroll Candelabra Arms (or Mini Flying Buttress Scrolls for 1-Arm Pillar)
  if (armCount === 1) {
    for (let bIdx = 0; bIdx < 4; bIdx++) {
      const bAng = (bIdx * Math.PI) / 2 + Math.PI / 4;
      const bx = Math.sin(bAng);
      const bz = Math.cos(bAng);
      const miniPts = [
        [bx * (L.rStem * 0.85), L.crownHubY - 0.04 * S, bz * (L.rStem * 0.85)],
        [bx * (rHeroPan * 1.12), L.crownHubY + 0.01 * S, bz * (rHeroPan * 1.12)],
        [bx * (rHeroPan * 0.82), L.crownCupY + 0.024 * S, bz * (rHeroPan * 0.82)]
      ];
      const miniGeo = makeTaperedTube(miniPts, [0.012 * S, 0.010 * S, 0.011 * S], 10, 6, { capEnds: true });
      const miniMesh = markNamedPart(makeMesh(`crown_buttress_${bIdx + 1}`, miniGeo, matTrim));
      animGroup.add(miniMesh);
      miniGeo.dispose();
    }
  } else {
    const pendantGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 12);
    for (let aIdx = 0; aIdx < armCount; aIdx++) {
      const aAng = armCount === 2
        ? (aIdx === 0 ? Math.PI / 2 : -Math.PI / 2)
        : (aIdx * Math.PI * 2) / armCount + (armCount === 4 ? Math.PI / 4 : 0);
      const ax = Math.sin(aAng);
      const az = Math.cos(aAng);

      const armPts = [
        [ax * (L.rStem * 0.82), L.crownHubY, az * (L.rStem * 0.82)],
        [ax * (L.armSpan * 0.44), L.crownHubY - 0.065 * S, az * (L.armSpan * 0.44)],
        [ax * (L.armSpan * 0.88), L.crownHubY - 0.032 * S, az * (L.armSpan * 0.88)],
        [ax * L.armSpan, L.armCupY + 0.008 * S, az * L.armSpan]
      ];
      const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S], 14, 7, {
        profile: 'rect', aspect: 1.18, normalHint: [0, 1, 0], capEnds: true
      });
      const armMesh = markNamedPart(makeMesh(`candelabra_arm_${aIdx + 1}`, armGeo, matMetal));
      animGroup.add(armMesh);
      upperColliderNodes.push(armMesh);
      armGeo.dispose();

      const volutePts = [
        [ax * (L.rStem * 0.90), L.crownHubY - 0.095 * S, az * (L.rStem * 0.90)],
        [ax * (L.armSpan * 0.42), L.crownHubY - 0.115 * S, az * (L.armSpan * 0.42)],
        [ax * (L.armSpan * 0.62), L.crownHubY - 0.055 * S, az * (L.armSpan * 0.62)]
      ];
      const voluteGeo = makeTaperedTube(volutePts, 0.0085 * S, 10, 6, { capEnds: true });
      const voluteMesh = makeMesh(`candelabra_volute_${aIdx + 1}`, voluteGeo, matTrim);
      animGroup.add(voluteMesh);
      voluteGeo.dispose();

      buildCandleAssembly(
        `arm_${aIdx + 1}`, ax * L.armSpan, L.armCupY, az * L.armSpan,
        0.064 * S, L.rSideCandle, L.sideCandleH, L.rFlameSide, L.flameSideH, false
      );

      if (hasGothicArchCage) {
        const pendant = makeMesh(`arm_pendant_ring_${aIdx + 1}`, pendantGeo, matTrim);
        pendant.position.set(ax * (L.armSpan * 0.92), L.armCupY - 0.024 * S, az * (L.armSpan * 0.92));
        pendant.rotation.y = aAng;
        animGroup.add(pendant);
      }

      const armRivet = makeMesh(`arm_hub_rivet_${aIdx + 1}`, rivetGeo, matTrim);
      armRivet.position.set(ax * (L.rStem * 1.85), L.crownHubY, az * (L.rStem * 1.85));
      animGroup.add(armRivet);
    }
    pendantGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, heroMetrics.flameTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, heroMetrics.panTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseColliderNodes, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperColliderNodes, {
    name: 'col_stand_crown',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}