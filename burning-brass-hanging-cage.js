// Asset: burning_brass_hanging_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Burning Brass Hanging Cage — interactive dungeon brazier cage with swinging chain & hinged front hatch
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'burning_brass_hanging_cage',
  name: 'Burning Brass Hanging Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hanging_luminaire', 'openable_hatch', 'fire_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'brazier', 'brass', 'fire', 'hanging', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the brass cage above the hearth bowl for relics, embers, or status VFX',
    top_stack: 'Top center of the ceiling anchor rosette for structural beam mounting',
    slot_1: 'Front hatch latch clasp for hanging padlocks, talismans, or chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'verdigris_crypt', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasFireBrazier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Burnished Brass Brazier',
      values: { colorway: 'burnished_brass', accentColor: '', cageRadius: 0.44, ribCount: 8, hasFireBrazier: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Cage',
      values: { colorway: 'verdigris_crypt', accentColor: '', cageRadius: 0.34, ribCount: 6, hasFireBrazier: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Forge Chandelier',
      values: { colorway: 'obsidian_forge', accentColor: '', cageRadius: 0.56, ribCount: 10, hasFireBrazier: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Inferno Soulfire Cage',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', cageRadius: 0.46, ribCount: 8, hasFireBrazier: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Verdigris Reliquary',
      values: { colorway: 'verdigris_crypt', accentColor: '#FF3B6B', cageRadius: 0.50, ribCount: 6, hasFireBrazier: true, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_iron_torch_sconce',
    'dungeon_iron_chain_hoist',
    'brass_standing_fire_brazier',
    'ironbound_dungeon_padlock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeErodedVortexGeo, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_brass', 'verdigris_crypt', 'obsidian_forge'], 'burnished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageRadius = clamp(options.cageRadius, 0.34, 0.56, 0.44);
  const ribCount = clampInt(options.ribCount, 6, 10, 8);
  const hasFireBrazier = options.hasFireBrazier !== undefined ? Boolean(options.hasFireBrazier) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cageRadius, ribCount, hasFireBrazier, openAmount, nightMode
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
    burnished_brass: {
      brass: '#D4A24C',
      brassDark: '#9A6D2A',
      iron: '#3A414A',
      stone: '#3D3937',
      wood: '#4E3424',
      ember: '#FF6B1A',
      flame: '#FFD166',
      gem: '#FF3B6B'
    },
    verdigris_crypt: {
      brass: '#7EA28C',
      brassDark: '#4D6B5A',
      iron: '#2E363E',
      stone: '#363C40',
      wood: '#44352B',
      ember: '#32D9A0',
      flame: '#98FFE0',
      gem: '#00E5FF'
    },
    obsidian_forge: {
      brass: '#B87B3E',
      brassDark: '#6E4622',
      iron: '#252932',
      stone: '#2E2B2D',
      wood: '#3A2820',
      ember: '#FF4E1A',
      flame: '#FFAE38',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_brass;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = cageRadius / 0.44;
  const rCage = cageRadius;
  const rBowlOuter = rCage * 1.04;
  const rCrown = rCage * 0.72;
  const rFinial = 0.085 * S;
  const rBar = 0.017 * S;
  const finialH = 0.24 * S;
  const bowlBotY = finialH - 0.02 * S;
  const bowlRimY = bowlBotY + 0.24 * S;
  const bowlInnerY = bowlBotY + 0.14 * S;
  const cageH = 0.96 * S;
  const crownBaseY = bowlRimY + cageH;
  const crownTopY = crownBaseY + 0.30 * S;
  const shackleY = crownTopY + 0.06 * S;
  const chainLen = 0.46 * S;
  const topAnchorY = shackleY + chainLen;
  const rosetteBotY = topAnchorY + 0.03 * S;
  const rosetteTopY = rosetteBotY + 0.095 * S;
  const doorHalfAng = 0.46;
  const doorHalfW = rCage * Math.sin(doorHalfAng);
  const doorW = doorHalfW * 2.0;
  const doorZ = rCage * Math.cos(doorHalfAng);
  const doorBotY = bowlRimY + 0.06 * S;
  const doorTopY = crownBaseY - 0.08 * S;
  const doorH = doorTopY - doorBotY;
  const doorMidY = (doorBotY + doorTopY) * 0.5;

  const L = strictLayout({
    S, rCage, rBowlOuter, rCrown, rFinial, rBar,
    finialH, bowlBotY, bowlRimY, bowlInnerY, cageH,
    crownBaseY, crownTopY, shackleY, chainLen, topAnchorY,
    rosetteBotY, rosetteTopY, doorHalfAng, doorHalfW, doorW,
    doorZ, doorBotY, doorTopY, doorH, doorMidY
  });

  const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset || 'subtle',
    microTexture: true,
    microKind: 'metal'
  });
  const matBrassDark = makeMat('mat_cage_brass_dark', 'secondary_trim', {
    color: pal.brassDark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_cage_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matStone = makeMat('mat_ash_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_charred_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.24,
    metalness: 0.06,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.65,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_flame_inner', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.02,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const flameTex = makeVfxAlphaGradient('stylized_flame', {
    size: 128,
    wrap: 'repeat',
    steps: 4,
    colorRamp: ['#FFF4C2', flameHex, emberHex, '#5E160A']
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: flameHex,
    map: flameTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.18,
    metalness: 0.0,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.50 : 0.60,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.60,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matLockGem = makeMat('mat_lock_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameInner, { pulseHz: 2.2, pulseAmpRange: [0.86, 1.24] });
  registerMaterialEffect(matFlameOuter, { scrollUV: [0, -0.45], pulseHz: 1.8, pulseAmpRange: [0.80, 1.22] });
  registerMaterialEffect(matEmber, { pulseHz: 1.1, pulseAmpRange: [0.88, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
    if (matByName.mat_cage_brass_dark) matByName.mat_cage_brass_dark.color.set(p.brassDark);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_ash_stone) matByName.mat_ash_stone.color.set(p.stone);
    if (matByName.mat_charred_wood) matByName.mat_charred_wood.color.set(p.wood);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.65);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
    }
    if (matByName.mat_flame_inner) {
      matByName.mat_flame_inner.color.set(fHex);
      setDayEmissive(matByName.mat_flame_inner, fHex, 0.85);
      setNightEmissive(matByName.mat_flame_inner, fHex, 1.85);
    }
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, eHex, 0.60);
      setNightEmissive(matByName.mat_flame_outer, eHex, 1.50);
    }
    if (matByName.mat_lock_gem) {
      matByName.mat_lock_gem.color.set(gHex);
      setDayEmissive(matByName.mat_lock_gem, gHex, 0.25);
      setNightEmissive(matByName.mat_lock_gem, gHex, 1.45);
    }
  });

  // Ceiling Rosette & Stationary Anchor Ring (mounted directly on animGroup)
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.rosetteBotY],
    [0.105 * S, L.rosetteBotY],
    [0.145 * S, L.rosetteBotY + 0.032 * S],
    [0.165 * S, L.rosetteBotY + 0.055 * S],
    [0.185 * S, L.rosetteTopY - 0.014 * S],
    [0.175 * S, L.rosetteTopY],
    [0, L.rosetteTopY]
  ], 16));
  const rosetteMesh = markNamedPart(makeMesh('ceiling_rosette', rosetteGeo, matIron));
  animGroup.add(rosetteMesh);
  rosetteGeo.dispose();

  const anchorRingGeo = new THREE.TorusGeometry(0.044 * S, 0.013 * S, 8, 16);
  const anchorRing = markNamedPart(makeMesh('ceiling_anchor_ring', anchorRingGeo, matBrass));
  anchorRing.position.set(0, L.rosetteBotY - 0.024 * S, 0);
  animGroup.add(anchorRing);
  anchorRingGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`rosette_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(a) * 0.132 * S, L.rosetteBotY + 0.018 * S, Math.sin(a) * 0.132 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Swinging Cage Root Pivot at Ceiling Hook
  const cageSwingPivot = markNamedPart(mountPivotAtLocal('cage_swing_pivot', animGroup, [0, L.topAnchorY, 0], {
    role: 'hanging_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.2, swayHz: 0.42 }
  }));

  const toSwingY = (worldY) => worldY - L.topAnchorY;

  // Forged Iron Suspension Chain Links (interlocking from topAnchorY down to shackleY)
  const linkCount = 6;
  const linkStep = L.chainLen / linkCount;
  const linkPts = [];
  const rLinkW = 0.028 * S;
  const rLinkH = linkStep * 0.66;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    linkPts.push([Math.cos(a) * rLinkW, Math.sin(a) * rLinkH, 0]);
  }
  const chainLinkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, 0.011 * S, 16, 8, { closed: true }));
  for (let i = 0; i < linkCount; i++) {
    const linkY = toSwingY(L.topAnchorY - (i + 0.42) * linkStep);
    const link = makeMesh(`chain_link_${i + 1}`, chainLinkGeo, i % 2 === 0 ? matIron : matBrassDark);
    link.position.set(0, linkY, 0);
    if (i % 2 === 1) link.rotation.y = Math.PI / 2;
    cageSwingPivot.add(link);
  }
  chainLinkGeo.dispose();

  // Swivel Shackle & Domed Brass Crown Cupola
  const shackleGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 16);
  const shackle = markNamedPart(makeMesh('crown_swivel_shackle', shackleGeo, matBrass));
  shackle.position.set(0, toSwingY(L.shackleY), 0);
  cageSwingPivot.add(shackle);
  shackleGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, toSwingY(L.crownBaseY + 0.02 * S)],
    [L.rCage * 0.96, toSwingY(L.crownBaseY - 0.01 * S)],
    [L.rCage * 1.04, toSwingY(L.crownBaseY + 0.03 * S)],
    [L.rCage * 0.94, toSwingY(L.crownBaseY + 0.09 * S)],
    [L.rCrown * 0.92, toSwingY(L.crownBaseY + 0.17 * S)],
    [L.rCrown * 0.52, toSwingY(L.crownBaseY + 0.23 * S)],
    [0.10 * S, toSwingY(L.crownTopY - 0.04 * S)],
    [0.125 * S, toSwingY(L.crownTopY - 0.01 * S)],
    [0.055 * S, toSwingY(L.crownTopY + 0.025 * S)],
    [0, toSwingY(L.crownTopY + 0.035 * S)]
  ], 18));
  const crownMesh = markNamedPart(makeMesh('cage_crown_cupola', crownGeo, matBrass));
  cageSwingPivot.add(crownMesh);
  crownGeo.dispose();

  // 4 Ornate Gothic Crown Buttress Scroll Fins (strong 360-degree & top-down silhouette)
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.02 * S, 0],
    [0.16 * S, 0.01 * S],
    [0.13 * S, 0.11 * S],
    [0.06 * S, 0.21 * S],
    [0.0, 0.25 * S],
    [-0.015 * S, 0.12 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const fin = makeMesh(`crown_scroll_fin_${i + 1}`, finGeo, matBrassDark);
    fin.position.set(Math.cos(a) * (L.rCrown * 0.62), toSwingY(L.crownBaseY + 0.03 * S), Math.sin(a) * (L.rCrown * 0.62));
    fin.rotation.y = -a;
    cageSwingPivot.add(fin);
  }
  finGeo.dispose();

  // Bottom Plumb-Bob Brass Finial
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, toSwingY(0)],
    [0.024 * S, toSwingY(0.035 * S)],
    [0.042 * S, toSwingY(0.085 * S)],
    [0.022 * S, toSwingY(0.125 * S)],
    [L.rFinial * 0.92, toSwingY(0.165 * S)],
    [L.rFinial * 1.18, toSwingY(0.205 * S)],
    [L.rFinial * 0.85, toSwingY(L.finialH + 0.015 * S)],
    [0, toSwingY(L.finialH + 0.02 * S)]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('cage_bottom_finial', finialGeo, matBrass));
  cageSwingPivot.add(finialMesh);
  finialGeo.dispose();

  // Hollow Sculpted Brass Fire Bowl / Hearth Pan
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, toSwingY(L.bowlBotY)],
    [L.rBowlOuter * 0.42, toSwingY(L.bowlBotY + 0.015 * S)],
    [L.rBowlOuter * 0.84, toSwingY(L.bowlBotY + 0.085 * S)],
    [L.rBowlOuter * 1.02, toSwingY(L.bowlRimY - 0.035 * S)],
    [L.rBowlOuter * 1.07, toSwingY(L.bowlRimY + 0.015 * S)],
    [L.rBowlOuter * 0.95, toSwingY(L.bowlRimY + 0.022 * S)],
    [L.rBowlOuter * 0.86, toSwingY(L.bowlInnerY + 0.02 * S)],
    [L.rBowlOuter * 0.52, toSwingY(L.bowlInnerY - 0.025 * S)],
    [0, toSwingY(L.bowlInnerY - 0.03 * S)]
  ], 20));
  const bowlMesh = markNamedPart(makeMesh('cage_fire_bowl', bowlGeo, matBrass));
  cageSwingPivot.add(bowlMesh);
  bowlGeo.dispose();

  // Forged Iron Reinforcing Belly Band around Fire Bowl
  const bellyBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBowlOuter * 0.97, 0.024 * S, 8, 24));
  const bellyBand = markNamedPart(makeMesh('bowl_iron_band', bellyBandGeo, matIron));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, toSwingY(L.bowlRimY - 0.055 * S), 0);
  cageSwingPivot.add(bellyBand);
  bellyBandGeo.dispose();

  // Lower, Mid, and Upper Equatorial Brass Rings
  const ringSpecs = [
    ['cage_ring_lower', L.rCage * 1.02, L.bowlRimY + 0.04 * S, 0.020 * S],
    ['cage_ring_mid', L.rCage * 1.08, L.bowlRimY + L.cageH * 0.50, 0.018 * S],
    ['cage_ring_upper', L.rCage * 1.01, L.crownBaseY - 0.02 * S, 0.022 * S]
  ];
  for (const [rName, rVal, rY, rTube] of ringSpecs) {
    const rPts = [];
    const segs = 28;
    const isMid = rName === 'cage_ring_mid';
    const startA = isMid ? L.doorHalfAng : 0;
    const endA = isMid ? Math.PI * 2 - L.doorHalfAng : Math.PI * 2;
    const count = isMid ? 22 : segs;
    for (let i = 0; i <= count; i++) {
      const a = startA + (i / count) * (endA - startA);
      rPts.push([Math.sin(a) * rVal, toSwingY(rY), Math.cos(a) * rVal]);
    }
    const rGeo = bakeConvexEdgeHighlight(makeTaperedTube(rPts, rTube, count, 8, { closed: !isMid, profile: 'd_trim' }));
    const rMesh = markNamedPart(makeMesh(rName, rGeo, isMid ? matIron : matBrass));
    cageSwingPivot.add(rMesh);
    rGeo.dispose();
  }

  // Twin Doorjamb Posts flanking Front +Z Hatch Opening
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [jIdx, sgn] of [[1, -1], [2, 1]]) {
    const ang = sgn * L.doorHalfAng;
    const jPts = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const swell = 1.0 + 0.08 * Math.sin(t * Math.PI);
      const rad = L.rCage * swell;
      const yy = L.bowlRimY + t * L.cageH;
      jPts.push([Math.sin(ang) * rad, toSwingY(yy), Math.cos(ang) * rad]);
    }
    const jambGeo = bakeConvexEdgeHighlight(makeTaperedTube(jPts, L.rBar * 1.32, 10, 8));
    const jambMesh = markNamedPart(makeMesh(`cage_doorjamb_${sgn < 0 ? 'l' : 'r'}`, jambGeo, matIron));
    cageSwingPivot.add(jambMesh);
    jambGeo.dispose();

    for (const ry of [L.bowlRimY + 0.04 * S, L.crownBaseY - 0.02 * S]) {
      const rv = makeMesh(`jamb_rivet_${jIdx}_${ry > L.doorMidY ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * (L.rCage * 1.035), toSwingY(ry), Math.cos(ang) * (L.rCage * 1.035));
      cageSwingPivot.add(rv);
    }
  }

  // Parametric Arched Brass Cage Ribs + Bowl Cradle Brackets + Rivets
  const spanAvail = Math.PI * 2 - L.doorHalfAng * 2 - 0.34;
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.14 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < ribCount; i++) {
    const frac = ribCount > 1 ? i / (ribCount - 1) : 0.5;
    const ang = L.doorHalfAng + 0.17 + frac * spanAvail;
    const ribPts = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const swell = 1.0 + 0.095 * Math.sin(t * Math.PI);
      const rad = L.rCage * swell;
      const yy = L.bowlRimY - 0.02 * S + t * (L.cageH + 0.04 * S);
      ribPts.push([Math.sin(ang) * rad, toSwingY(yy), Math.cos(ang) * rad]);
    }
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [L.rBar * 1.15, L.rBar, L.rBar * 1.1], 12, 8));
    const ribMesh = makeMesh(`cage_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matBrass : matBrassDark);
    cageSwingPivot.add(ribMesh);
    ribGeo.dispose();

    const cradle = makeMesh(`bowl_cradle_${i + 1}`, cradleGeo, matIron);
    cradle.position.set(Math.sin(ang) * (L.rBowlOuter * 0.94), toSwingY(L.bowlRimY - 0.075 * S), Math.cos(ang) * (L.rBowlOuter * 0.94));
    cradle.rotation.y = ang;
    cageSwingPivot.add(cradle);

    const midRiv = makeMesh(`rib_rivet_${i + 1}`, rivetGeo, matBrass);
    midRiv.position.set(Math.sin(ang) * (L.rCage * 1.105), toSwingY(L.bowlRimY + L.cageH * 0.50), Math.cos(ang) * (L.rCage * 1.105));
    cageSwingPivot.add(midRiv);
  }
  cradleGeo.dispose();
  rivetGeo.dispose();

  // Front Heraldic Brass Plaque + Surface Decal on Fire Bowl Front
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.105 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('cage_front_plaque', plaqueGeo, matBrassDark));
  plaqueMesh.position.set(0, toSwingY(L.bowlRimY - 0.055 * S), L.rBowlOuter * 0.985);
  cageSwingPivot.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_cage_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.55, w * 0.5, h - 16);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.55, w * 0.5, 16);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0B8';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.58, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 64, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('cage_crest_decal', plaqueMesh, matCrestDecal, [0.15 * S, 0.08 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: cageSwingPivot
  });

  // Hinged Front Brass Hatch Door (Zeroed Rest Pose + makeOffsetGroup for openAmount)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', cageSwingPivot, [-L.doorHalfW, toSwingY(L.doorMidY), L.doorZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, 0.038 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const topRail = makeMesh('door_rail_top', railGeo, matBrass);
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - 0.02 * S, 0);
  doorLOffset.add(topRail);

  const botRail = makeMesh('door_rail_bot', railGeo, matBrass);
  botRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + 0.02 * S, 0);
  doorLOffset.add(botRail);

  const midRail = makeMesh('door_rail_mid', railGeo, matBrassDark);
  midRail.position.set(L.doorW * 0.5, 0, 0);
  doorLOffset.add(midRail);
  railGeo.dispose();

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.doorH, 0.032 * S, 0.008 * S, 1, 2.8));
  const hingeStile = markNamedPart(makeMesh('door_stile_hinge', stileGeo, matBrass));
  hingeStile.position.set(0.017 * S, 0, 0);
  doorLOffset.add(hingeStile);

  const latchStile = markNamedPart(makeMesh('door_stile_latch', stileGeo, matBrass));
  latchStile.position.set(L.doorW - 0.017 * S, 0, 0);
  doorLOffset.add(latchStile);
  stileGeo.dispose();

  // 2 Inner Vertical Brass Bars inside Hatch Door
  const doorBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [[0, -L.doorH * 0.48, 0], [0, 0, 0.016 * S], [0, L.doorH * 0.48, 0]],
    L.rBar * 0.88, 8, 8
  ));
  for (const [bIdx, frac] of [[1, 0.34], [2, 0.66]]) {
    const dBar = makeMesh(`door_bar_${bIdx}`, doorBarGeo, matBrassDark);
    dBar.position.set(L.doorW * frac, 0, 0);
    doorLOffset.add(dBar);
  }
  doorBarGeo.dispose();

  // Twin Hinge Knuckles + Sculpted Latch Escutcheon + Glowing Affordance Gem
  const knuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.068 * S, 8);
  for (const [kIdx, ky] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const kn = makeMesh(`door_hinge_knuckle_${kIdx}`, knuckleGeo, matIron);
    kn.position.set(0, ky, 0);
    doorLOffset.add(kn);
  }
  knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.042 * S, 0.055 * S],
    [0.042 * S, 0.055 * S],
    [0.036 * S, -0.055 * S],
    [0, -0.082 * S],
    [-0.036 * S, -0.055 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const latchPlate = markNamedPart(makeMesh('door_latch_plate', latchGeo, matBrass));
  latchPlate.position.set(L.doorW - 0.024 * S, 0, 0.022 * S);
  doorLOffset.add(latchPlate);
  latchGeo.dispose();

  const lockGem = markNamedPart(makeMesh('door_latch_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matLockGem, false));
  lockGem.position.set(L.doorW - 0.024 * S, 0.004 * S, 0.042 * S);
  doorLOffset.add(lockGem);

  // Hearth Ash Bed (always present inside fire bowl)
  const ashGeo = makeSmoothBlob(L.rCage * 0.62, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const ashBed = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matStone));
  ashBed.position.set(0, toSwingY(L.bowlInnerY + 0.035 * S), 0);
  cageSwingPivot.add(ashBed);
  ashGeo.dispose();

  // Burning Fire Brazier Core: Charred Logs, Glowing Coals, Sculpted Flames & Floating Embers
  if (hasFireBrazier) {
    const coalGeo = makeSmoothBlob(L.rCage * 0.48, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 23
    });
    const coalBed = markNamedPart(makeMesh('brazier_ember_bed', coalGeo, matEmber, false));
    coalBed.position.set(0, toSwingY(L.bowlInnerY + 0.075 * S), 0);
    cageSwingPivot.add(coalBed);
    coalGeo.dispose();

    const logGeo = makeTaperedTube(
      [[-0.22 * S, 0, 0], [0, 0.015 * S, 0.01 * S], [0.22 * S, 0, 0]],
      [0.036 * S, 0.042 * S, 0.032 * S], 8, 7
    );
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + 0.35;
      const log = makeMesh(`brazier_charred_log_${i + 1}`, logGeo, matWood);
      log.position.set(Math.cos(a) * 0.055 * S, toSwingY(L.bowlInnerY + 0.105 * S + i * 0.012 * S), Math.sin(a) * 0.055 * S);
      log.rotation.set((rand() - 0.5) * 0.18, a + 0.65, 0.18 + i * 0.05);
      cageSwingPivot.add(log);
    }
    logGeo.dispose();

    const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      const ch = makeMesh(`brazier_ember_chunk_${i + 1}`, chunkGeo, matEmber, false);
      ch.position.set(Math.cos(a) * L.rCage * 0.30, toSwingY(L.bowlInnerY + 0.125 * S), Math.sin(a) * L.rCage * 0.30);
      ch.rotation.set(i * 0.5, i * 0.9, i * 0.3);
      cageSwingPivot.add(ch);
    }
    chunkGeo.dispose();

    const flameSpecs = [
      { id: 'flame_core_main', ox: 0, oz: 0, h: 0.46 * S, r0: 0.105 * S, leanX: 0.035 * S, leanZ: 0.02 * S },
      { id: 'flame_tongue_l', ox: -0.075 * S, oz: 0.035 * S, h: 0.34 * S, r0: 0.068 * S, leanX: -0.045 * S, leanZ: 0.025 * S },
      { id: 'flame_tongue_r', ox: 0.072 * S, oz: -0.04 * S, h: 0.31 * S, r0: 0.062 * S, leanX: 0.042 * S, leanZ: -0.03 * S }
    ];
    for (const fs of flameSpecs) {
      const fPts = [
        [fs.ox, toSwingY(L.bowlInnerY + 0.09 * S), fs.oz],
        [fs.ox + fs.leanX * 0.6, toSwingY(L.bowlInnerY + 0.09 * S + fs.h * 0.42), fs.oz + fs.leanZ * 0.5],
        [fs.ox - fs.leanX * 0.35, toSwingY(L.bowlInnerY + 0.09 * S + fs.h * 0.78), fs.oz + fs.leanZ * 0.8],
        [fs.ox + fs.leanX * 0.2, toSwingY(L.bowlInnerY + 0.09 * S + fs.h), fs.oz]
      ];
      const fGeo = makeTaperedTube(fPts, [fs.r0, fs.r0 * 0.85, fs.r0 * 0.36, 0.004 * S], 10, 8);
      const fMesh = markNamedPart(makeMesh(fs.id, fGeo, matFlameInner, false));
      cageSwingPivot.add(fMesh);
      fGeo.dispose();
    }

    const outerFlameGeo = makeErodedVortexGeo(L.rCage * 0.38, L.rCage * 0.12, 0.52 * S, {
      radialSeg: 14,
      heightSeg: 8,
      twistTurns: 0.55,
      waistPinch: 0.82,
      vfxFadeEnds: true
    });
    const outerFlame = markNamedPart(makeMesh('brazier_flame_mantle', outerFlameGeo, matFlameOuter, false));
    outerFlame.receiveShadow = false;
    outerFlame.position.set(0, toSwingY(L.bowlInnerY + 0.34 * S), 0);
    cageSwingPivot.add(outerFlame);
    outerFlameGeo.dispose();

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const sparkOffsets = [
      [-0.14 * S, 0.56 * S, 0.08 * S],
      [0.12 * S, 0.68 * S, -0.09 * S],
      [0.04 * S, 0.78 * S, 0.11 * S],
      [-0.09 * S, 0.62 * S, -0.12 * S]
    ];
    for (let i = 0; i < sparkOffsets.length; i++) {
      const [sx, sy, sz] = sparkOffsets[i];
      const sp = makeMesh(`brazier_spark_${i + 1}`, sparkGeo, matFlameInner, false);
      sp.position.set(sx, toSwingY(L.bowlInnerY + sy), sz);
      sp.userData.allowFloat = true;
      cageSwingPivot.add(sp);
    }
    sparkGeo.dispose();
  }

  // Standard Sockets & Analytical Colliders
  addSocket('interior_socket', cageSwingPivot, [0, toSwingY(L.bowlInnerY + 0.18 * S), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rosetteTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', doorLOffset, [L.doorW - 0.024 * S, -0.05 * S, 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(cageSwingPivot, {
    name: 'col_cage_body',
    type: 'capsule',
    parentNode: cageSwingPivot,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(rosetteMesh, {
    name: 'col_ceiling_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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