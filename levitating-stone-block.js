// Asset: levitating_stone_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'levitating_stone_block',
  name: 'Levitating Stone Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'magical_puzzle_prop', 'light_source_night', 'customizable_colorway'],
  sceneTags: ['dungeon', 'stone', 'block', 'levitating', 'rune', 'magic', 'puzzle', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top capstone of the levitating stone block for relics, crystals, or puzzle weights',
    vfx_origin: 'Center of the grounded rune well beneath the floating block for upward levitation VFX',
    slot_1: 'Front rune emblem socket for arcane seals or trigger indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_slate',
      options: ['ancient_slate', 'obsidian_void', 'sandstone_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasOrbitingShards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hoverHeight: {
      type: 'number',
      group: 'state',
      default: 0.42,
      min: 0.22,
      max: 0.72,
      step: 0.05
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
      label: 'Ancient Slate Monolith',
      values: { colorway: 'ancient_slate', accentColor: '', blockSize: 0.78, hasOrbitingShards: true, hoverHeight: 0.42, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Sandstone Cube',
      values: { colorway: 'sandstone_relic', accentColor: '', blockSize: 0.58, hasOrbitingShards: false, hoverHeight: 0.24, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Obelisk Block',
      values: { colorway: 'obsidian_void', accentColor: '', blockSize: 1.04, hasOrbitingShards: true, hoverHeight: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Arcane Block',
      values: { colorway: 'obsidian_void', accentColor: '#00E5FF', blockSize: 0.84, hasOrbitingShards: true, hoverHeight: 0.52, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solar Sandstone Altar Cube',
      values: { colorway: 'sandstone_relic', accentColor: '#FF9E2C', blockSize: 0.94, hasOrbitingShards: false, hoverHeight: 0.34, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_pedestal',
    'floating_crystal_pylon',
    'dungeon_pressure_plate',
    'ancient_stone_doorway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_slate', 'obsidian_void', 'sandstone_relic'], 'ancient_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.58, 1.04, 0.78);
  const hasOrbitingShards = options.hasOrbitingShards !== undefined ? Boolean(options.hasOrbitingShards) : true;
  const hoverHeight = clamp(options.hoverHeight, 0.22, 0.72, 0.42);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, hasOrbitingShards, hoverHeight, nightMode, scale: scaleVal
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
    ancient_slate:   { stone: '#76808E', stoneDark: '#4D5562', bronze: '#C89B4B', iron: '#3A414C', rune: '#00E5FF', moss: '#4E8C57' },
    obsidian_void:   { stone: '#3F4452', stoneDark: '#262A34', bronze: '#9DA8B8', iron: '#2A2E38', rune: '#FF3B6B', moss: '#5B4B8A' },
    sandstone_relic: { stone: '#C8A97E', stoneDark: '#94744F', bronze: '#D4A24C', iron: '#5C4A38', rune: '#FF9E2C', moss: '#6B8E4E' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_slate;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const blockW = blockSize * S;
  const blockH = blockSize * 0.96 * S;
  const blockD = blockSize * S;
  const plinthW = Math.max(0.96 * S, blockW * 1.24);
  const plinthH1 = 0.11 * S;
  const plinthH2 = 0.095 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const wellSize = plinthW * 0.56;
  const wellH = 0.055 * S;
  const hoverGap = hoverHeight * S;
  const capH = 0.042 * S;
  const blockCenterY = plinthTopY + hoverGap + blockH * 0.5;
  const rOrbit = Math.hypot(blockW * 0.5, blockD * 0.5) + 0.16 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const L = strictLayout({
    S, blockW, blockH, blockD, plinthW, plinthH1, plinthH2, plinthTopY,
    wellSize, wellH, hoverGap, capH, blockCenterY, rOrbit, smoothVal
  });

  const matStone = makeMat('mat_block_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_block_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_block_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_block_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matMoss = makeMat('mat_block_moss', 'organic_skin', {
    color: pal.moss,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matRuneCore = makeMat('mat_block_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matRuneCore, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.25] });

  const vfxRingTex = makeVfxAlphaGradient('rune_ring', {
    size: 256,
    colorRamp: ['#FFFFFF', runeHex, pal.bronze, '#101824']
  });
  const matVfxRing = makeMat('mat_levitation_vfx_ring', 'emissive_core', {
    color: runeHex,
    map: vfxRingTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.16,
    metalness: 0.08,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matVfxRing, { pulseHz: 1.1, pulseAmpRange: [0.70, 1.30] });

  const matRuneDecal = makeCanvasDecal('mat_block_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w - 42, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.lineTo(42, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.15, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    roughness: 0.22,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.40 : 0.26,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matWellDecal = makeCanvasDecal('mat_plinth_well_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.25, h * 0.5 + Math.sin(a) * h * 0.25);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
      ctx2d.stroke();
    }
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_slate;
    const eHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
    if (matByName.mat_block_stone_dark) matByName.mat_block_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_block_bronze) matByName.mat_block_bronze.color.set(p.bronze);
    if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
    if (matByName.mat_block_moss) matByName.mat_block_moss.color.set(p.moss);
    if (matByName.mat_block_rune_core) {
      matByName.mat_block_rune_core.color.set(eHex);
      setDayEmissive(matByName.mat_block_rune_core, eHex, 0.28);
      setNightEmissive(matByName.mat_block_rune_core, eHex, 1.45);
    }
    if (matByName.mat_levitation_vfx_ring) {
      matByName.mat_levitation_vfx_ring.color.set(eHex);
      setDayEmissive(matByName.mat_levitation_vfx_ring, eHex, 0.30);
      setNightEmissive(matByName.mat_levitation_vfx_ring, eHex, 1.35);
    }
    if (matByName.mat_block_rune_decal) {
      setDayEmissive(matByName.mat_block_rune_decal, eHex, 0.26);
      setNightEmissive(matByName.mat_block_rune_decal, eHex, 1.40);
    }
    if (matByName.mat_plinth_well_decal) {
      setDayEmissive(matByName.mat_plinth_well_decal, eHex, 0.24);
      setNightEmissive(matByName.mat_plinth_well_decal, eHex, 1.30);
    }
  });

  // ---- 1. Grounded Ancient Rune Pedestal ----
  const plinthGroup = makeGroup('plinth_assembly');
  animGroup.add(plinthGroup);

  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthW, 0.022 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const step1Mesh = markNamedPart(makeMesh('plinth_step_lower', step1Geo, matStoneDark));
  step1Mesh.position.set(0, L.plinthH1 * 0.5, 0);
  plinthGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2W = L.plinthW * 0.84;
  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(step2W, L.plinthH2 + 0.015 * S, step2W, 0.020 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.95
  }));
  const step2Mesh = markNamedPart(makeMesh('plinth_step_upper', step2Geo, matStone));
  step2Mesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.0075 * S, 0);
  plinthGroup.add(step2Mesh);
  step2Geo.dispose();

  const wellGeo = makeRecessedPanel(L.wellSize, L.wellH, L.wellSize, 0.055 * S, L.wellH * 0.60, 0.012 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('plinth_rune_well', wellGeo, matStoneDark));
  wellMesh.position.set(0, L.plinthTopY + L.wellH * 0.35, 0);
  plinthGroup.add(wellMesh);
  wellGeo.dispose();

  const wellDecal = mountSurfaceDecal('plinth_well_sigil', wellMesh, matWellDecal, [L.wellSize * 0.68, L.wellSize * 0.68], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: L.wellH * 0.56,
    surfaceOffset: 0.004 * S,
    parent: plinthGroup
  });
  if (wellDecal) wellDecal.receiveShadow = false;

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH1 * 0.92, 0.11 * S, 0.014 * S, 2, 2.5));
  const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0], [0.042 * S, 0], [0.026 * S, 0.17 * S], [-0.026 * S, 0.17 * S]],
    0.052 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const emitterGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));

  let pIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      pIdx++;
      const bx = sx * (L.plinthW * 0.44);
      const bz = sz * (L.plinthW * 0.44);
      const brk = makeMesh(`plinth_corner_bracket_${pIdx}`, bracketGeo, matIron);
      brk.position.set(bx, L.plinthH1 * 0.48, bz);
      plinthGroup.add(brk);

      const px = sx * (step2W * 0.39);
      const pz = sz * (step2W * 0.39);
      const pylon = markNamedPart(makeMesh(`plinth_pylon_${pIdx}`, pylonGeo, matBronze));
      pylon.position.set(px, L.plinthTopY - 0.018 * S, pz);
      pylon.rotation.y = Math.atan2(-sx, -sz);
      pylon.rotation.x = 0.26;
      plinthGroup.add(pylon);

      const emGem = makeMesh(`plinth_emitter_gem_${pIdx}`, emitterGemGeo, matRuneCore, false);
      emGem.position.set(px * 0.90, L.plinthTopY + 0.145 * S, pz * 0.90);
      emGem.rotation.set(0.3, pIdx * 0.8, 0.2);
      plinthGroup.add(emGem);
    }
  }
  bracketGeo.dispose();
  pylonGeo.dispose();
  emitterGemGeo.dispose();

  // ---- 2. Levitation Energy Ring VFX ----
  const vfxRingGeo = new THREE.RingGeometry(L.wellSize * 0.24, L.wellSize * 0.52, 28, 1);
  vfxRingGeo.rotateX(-Math.PI / 2);
  const vfxRingMesh = markNamedPart(makeMesh('vfx_levitation_ring', vfxRingGeo, matVfxRing, false));
  vfxRingMesh.position.set(0, L.plinthTopY + L.hoverGap * 0.44, 0);
  vfxRingMesh.userData.allowFloat = true;
  animGroup.add(vfxRingMesh);
  vfxRingGeo.dispose();

  // ---- 3. Levitating Stone Block (core_pivot + Zeroed Rest Pose) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.blockCenterY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'YXZ',
    axes: ['y'],
    limitsMeters: { y: [-0.08 * S, 0.12 * S] },
    idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.65, spinRpm: 4, spinAxis: 'y' }
  }));

  const hoverTilt = 0.055;
  const blockOffset = makeOffsetGroup(corePivot, 'block_hover_offset', {
    rot: [hoverTilt, 0.12, -hoverTilt * 0.65],
    pos: [0, 0, 0]
  });

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.048 * S, {
    segments: 3, smoothness: L.smoothVal, taper: 0.96
  }));
  const slabMesh = markNamedPart(makeMesh('monolith_slab', slabGeo, matStone));
  slabMesh.userData.allowFloat = true;
  blockOffset.add(slabMesh);
  slabGeo.dispose();

  const capW = L.blockW * 0.72;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, L.capH, capW, 0.012 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.90
  }));
  const capTop = markNamedPart(makeMesh('monolith_cap_top', capGeo, matStoneDark));
  capTop.position.set(0, L.blockH * 0.5 + L.capH * 0.34, 0);
  capTop.userData.allowFloat = true;
  blockOffset.add(capTop);

  const capBot = makeMesh('monolith_cap_bot', capGeo, matStoneDark);
  capBot.position.set(0, -L.blockH * 0.5 - L.capH * 0.34, 0);
  capBot.rotation.x = Math.PI;
  capBot.userData.allowFloat = true;
  blockOffset.add(capBot);
  capGeo.dispose();

  const topBezelGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.11 * S, 0.13 * S, 0.032 * S, 8));
  const topBezel = makeMesh('monolith_top_bezel', topBezelGeo, matBronze);
  topBezel.position.set(0, L.blockH * 0.5 + L.capH * 0.82, 0);
  topBezel.userData.allowFloat = true;
  blockOffset.add(topBezel);

  const botBezel = makeMesh('monolith_bot_bezel', topBezelGeo, matBronze);
  botBezel.position.set(0, -L.blockH * 0.5 - L.capH * 0.82, 0);
  botBezel.rotation.x = Math.PI;
  botBezel.userData.allowFloat = true;
  blockOffset.add(botBezel);
  topBezelGeo.dispose();

  const topGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const topGem = markNamedPart(makeMesh('monolith_top_gem', topGemGeo, matRuneCore, false));
  topGem.position.set(0, L.blockH * 0.5 + L.capH * 1.15, 0);
  topGem.scale.set(1.0, 0.65, 1.0);
  topGem.userData.allowFloat = true;
  blockOffset.add(topGem);
  topGemGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('monolith_core_crystal', coreCrystalGeo, matRuneCore, false));
  coreCrystal.position.set(0, -L.blockH * 0.5 - L.capH * 1.18, 0);
  coreCrystal.scale.set(0.85, 1.35, 0.85);
  coreCrystal.userData.allowFloat = true;
  blockOffset.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Recessed rune frames on all 4 vertical faces (proud of slab, zero Z-fighting)
  const frameW = L.blockW * 0.58;
  const frameH = L.blockH * 0.58;
  const frameDepth = 0.036 * S;
  const faceDefs = [
    { tag: 'front', face: '+z', pos: [0, 0, L.blockD * 0.5 + frameDepth * 0.22], dims: [frameW, frameH, frameDepth] },
    { tag: 'back',  face: '-z', pos: [0, 0, -(L.blockD * 0.5 + frameDepth * 0.22)], dims: [frameW, frameH, frameDepth] },
    { tag: 'left',  face: '+x', pos: [L.blockW * 0.5 + frameDepth * 0.22, 0, 0], dims: [frameDepth, frameH, frameW] },
    { tag: 'right', face: '-x', pos: [-(L.blockW * 0.5 + frameDepth * 0.22), 0, 0], dims: [frameDepth, frameH, frameW] }
  ];

  for (const fd of faceDefs) {
    const fGeo = makeRecessedPanel(fd.dims[0], fd.dims[1], fd.dims[2], 0.044 * S, frameDepth * 0.52, 0.008 * S, { upAxis: fd.face });
    const fMesh = makeMesh(`monolith_rune_frame_${fd.tag}`, fGeo, matStoneDark);
    fMesh.position.set(fd.pos[0], fd.pos[1], fd.pos[2]);
    fMesh.userData.allowFloat = true;
    blockOffset.add(fMesh);
    fGeo.dispose();

    const decalMesh = mountSurfaceDecal(`monolith_rune_sigil_${fd.tag}`, fMesh, matRuneDecal, [frameW * 0.72, frameH * 0.72], {
      face: fd.face,
      insideRecess: true,
      recessDepth: frameDepth * 0.48,
      surfaceOffset: 0.004 * S,
      parent: blockOffset
    });
    if (decalMesh) decalMesh.userData.allowFloat = true;
  }

  // 8 Chunky Corner Bronze Clasps + Domed Rivets
  const claspSize = 0.105 * S;
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(claspSize, claspSize, claspSize, 0.016 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  let cIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        cIdx++;
        const cx = sx * (L.blockW * 0.5 - claspSize * 0.28);
        const cy = sy * (L.blockH * 0.5 - claspSize * 0.28);
        const cz = sz * (L.blockD * 0.5 - claspSize * 0.28);
        const clasp = makeMesh(`monolith_clasp_${cIdx}`, claspGeo, matBronze);
        clasp.position.set(cx, cy, cz);
        clasp.userData.allowFloat = true;
        blockOffset.add(clasp);

        const rivet = makeMesh(`monolith_rivet_${cIdx}`, rivetGeo, matIron);
        rivet.position.set(
          sx * (L.blockW * 0.5 + 0.014 * S),
          sy * (L.blockH * 0.5 - claspSize * 0.22),
          sz * (L.blockD * 0.5 - claspSize * 0.22)
        );
        rivet.userData.allowFloat = true;
        blockOffset.add(rivet);
      }
    }
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  // Hero Asymmetry: Mossy Crystal Cluster on Upper-Right Rear Corner
  const mossClusterGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 19
  });
  const mossPatch = makeMesh('monolith_moss_accent', mossClusterGeo, matMoss);
  mossPatch.position.set(-L.blockW * 0.34, L.blockH * 0.48, -L.blockD * 0.30);
  mossPatch.rotation.set(0.12, 0.45, -0.18);
  mossPatch.userData.allowFloat = true;
  blockOffset.add(mossPatch);
  mossClusterGeo.dispose();

  const crystalShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032 * S, 0.115 * S, 6)));
  const crystalOutcrop = makeMesh('monolith_crystal_outcrop', crystalShardGeo, matRuneCore, false);
  crystalOutcrop.position.set(-L.blockW * 0.35, L.blockH * 0.53, -L.blockD * 0.28);
  crystalOutcrop.rotation.set(-0.22, 0.35, 0.34);
  crystalOutcrop.userData.allowFloat = true;
  blockOffset.add(crystalOutcrop);
  crystalShardGeo.dispose();

  // ---- 4. Optional Orbiting Arcane Ring & Floating Stone Shards ----
  if (hasOrbitingShards) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', corePivot, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const ringTiltOffset = makeOffsetGroup(ringPivot, 'orbit_ring_offset', { rot: [0.22, 0, -0.16] });

    const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 32));
    haloGeo.rotateX(Math.PI / 2);
    const haloMesh = markNamedPart(makeMesh('orbit_ring_frame', haloGeo, matBronze));
    haloMesh.userData.allowFloat = true;
    ringTiltOffset.add(haloMesh);
    haloGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2;
      const nMesh = makeMesh(`orbit_ring_node_${i + 1}`, nodeGeo, matRuneCore, false);
      nMesh.position.set(Math.cos(ang) * L.rOrbit, 0, Math.sin(ang) * L.rOrbit);
      nMesh.rotation.set(0.3, ang, 0.2);
      nMesh.userData.allowFloat = true;
      ringTiltOffset.add(nMesh);
    }
    nodeGeo.dispose();

    for (let sIdx = 0; sIdx < 6; sIdx++) {
      const ang = (sIdx / 6) * Math.PI * 2 + 0.35;
      const rShardDist = L.rOrbit + (0.06 + (sIdx % 2) * 0.05) * S;
      const yOff = ((sIdx % 3) - 1) * 0.14 * S;
      const rShard = (0.042 + (sIdx % 3) * 0.012) * S;
      const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rShard, {
        wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.6,
        scaleX: 1.15, scaleY: 0.78, scaleZ: 0.92, seed: 31 + sIdx * 7
      })));
      const shardMesh = makeMesh(`orbit_stone_shard_${sIdx + 1}`, shardGeo, sIdx % 2 === 0 ? matStone : matStoneDark);
      shardMesh.position.set(Math.cos(ang) * rShardDist, yOff, Math.sin(ang) * rShardDist);
      shardMesh.rotation.set((rand() - 0.5) * 0.8, ang, (rand() - 0.5) * 0.8);
      shardMesh.userData.allowFloat = true;
      ringTiltOffset.add(shardMesh);
      shardGeo.dispose();
    }
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('top_stack', blockOffset, [0, L.blockH * 0.5 + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_origin', animGroup, [0, L.plinthTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', blockOffset, [0, 0, L.blockD * 0.5 + frameDepth * 0.8], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_plinth_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(blockOffset, {
    name: 'col_levitating_block',
    type: 'box',
    parentNode: blockOffset,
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