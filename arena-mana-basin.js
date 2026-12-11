// Asset: arena_mana_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal stone plinth -> waisted fluted pedestal -> watertight concave mana bowl -> radial buttresses & optional levitating crystal core

export const meta = {
  id: 'arena_mana_basin',
  name: 'Arena Mana Basin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mana_restore_shrine', 'glowing_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'mana', 'basin', 'fountain', 'dungeon', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glowing mana pool for arcane ripple VFX or relic pickups',
    top_stack: 'Upper rim center above the basin for floating sigils or status beacons',
    front_entry: 'Front floor approach point facing +Z for player interaction prompts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_azure',
      options: ['arcane_azure', 'sanctuary_jade', 'obsidian_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    buttressCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasArcaneCrystal: {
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
      label: 'Arcane Azure Basin',
      values: { colorway: 'arcane_azure', accentColor: '', basinRadius: 0.48, buttressCount: 4, hasArcaneCrystal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tripod Font',
      values: { colorway: 'sanctuary_jade', accentColor: '', basinRadius: 0.36, buttressCount: 3, hasArcaneCrystal: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Conduit',
      values: { colorway: 'obsidian_crimson', accentColor: '', basinRadius: 0.60, buttressCount: 6, hasArcaneCrystal: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Overcharge',
      values: { colorway: 'arcane_azure', accentColor: '#00E5FF', basinRadius: 0.50, buttressCount: 4, hasArcaneCrystal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Five-Pillar Well',
      values: { colorway: 'sanctuary_jade', accentColor: '#FF9E2C', basinRadius: 0.56, buttressCount: 5, hasArcaneCrystal: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_brazier_stand',
    'arcane_mana_crystal_shard',
    'dungeon_rune_obelisk',
    'stone_arena_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_azure', 'sanctuary_jade', 'obsidian_crimson'], 'arcane_azure');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.36, 0.62, 0.48);
  const buttressCount = clampInt(options.buttressCount, 3, 6, 4);
  const hasArcaneCrystal = options.hasArcaneCrystal !== undefined ? Boolean(options.hasArcaneCrystal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, buttressCount, hasArcaneCrystal, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    arcane_azure:     { stone: '#76808E', darkStone: '#4B5360', brass: '#D4A24C', iron: '#3A414A', mana: '#00E5FF', crystal: '#7CF3FF' },
    sanctuary_jade:   { stone: '#8B877A', darkStone: '#5B594F', brass: '#CFA052', iron: '#3E4642', mana: '#38E89A', crystal: '#9BFFCF' },
    obsidian_crimson: { stone: '#545864', darkStone: '#323640', brass: '#C88E46', iron: '#2A2D35', mana: '#FF3B6B', crystal: '#FF85A6' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_azure;
  const manaHex = resolveHex(accentColor, pal.mana);
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rPlinth = rBasin * 1.12;
  const rPlinthUpper = rBasin * 0.88;
  const rPedestal = rBasin * 0.46;
  const plinthLowerH = 0.11 * S;
  const plinthUpperH = 0.08 * S;
  const pedBotY = plinthLowerH + plinthUpperH - 0.012 * S;
  const pedTopY = 0.62 * S;
  const bowlBotY = 0.56 * S;
  const rimY = 0.96 * S;
  const cavityBotY = 0.73 * S;
  const manaY = 0.885 * S;
  const rMana = rBasin * 0.79;
  const coreY = rimY + 0.23 * S;

  const L = strictLayout({
    S, rBasin, rPlinth, rPlinthUpper, rPedestal,
    plinthLowerH, plinthUpperH, pedBotY, pedTopY,
    bowlBotY, rimY, cavityBotY, manaY, rMana, coreY,
    buttressCount, hasArcaneCrystal
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherVal, aoMode: 'warm'
  });
  const matDarkStone = makeMat('mat_basin_dark_stone', 'secondary_trim', {
    color: pal.darkStone, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: weatherVal, aoMode: 'cool'
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matMana = makeMat('mat_basin_mana', 'emissive_core', {
    color: manaHex, roughness: 0.12, metalness: 0.12,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.42,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_basin_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.10, metalness: 0.18,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.65 : 0.52,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.52,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matMana, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });
  registerMaterialEffect(matCrystal, { pulseHz: 0.9, pulseAmpRange: [0.88, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_azure;
    const mHex = rHex(applied.accentColor, p.mana);
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_dark_stone) matByName.mat_basin_dark_stone.color.set(p.darkStone);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_basin_mana) {
      matByName.mat_basin_mana.color.set(mHex);
      setDayEmissive(matByName.mat_basin_mana, mHex, 0.42);
      setNightEmissive(matByName.mat_basin_mana, mHex, 1.45);
    }
    if (matByName.mat_basin_crystal) {
      matByName.mat_basin_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_basin_crystal, mHex, 0.52);
      setNightEmissive(matByName.mat_basin_crystal, mHex, 1.65);
    }
  });

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthLowerH * 0.72],
    [L.rPlinth * 0.94, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8, null, 28)));
  const plinthLowerMesh = markNamedPart(makeMesh('basin_plinth_lower', plinthLowerGeo, matDarkStone));
  plinthLowerMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthLowerMesh);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthLowerH - 0.008 * S],
    [L.rPlinthUpper, L.plinthLowerH - 0.008 * S],
    [L.rPlinthUpper, L.plinthLowerH + L.plinthUpperH * 0.68],
    [L.rPlinthUpper * 0.91, L.plinthLowerH + L.plinthUpperH],
    [0, L.plinthLowerH + L.plinthUpperH]
  ], 8, null, 28)));
  const plinthUpperMesh = markNamedPart(makeMesh('basin_plinth_upper', plinthUpperGeo, matStone));
  plinthUpperMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpperMesh);
  plinthUpperGeo.dispose();

  const pedSeg = lodSeg(16, 12);
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.pedBotY],
    [L.rPedestal * 1.18, L.pedBotY],
    [L.rPedestal * 1.12, L.pedBotY + 0.055 * S],
    [L.rPedestal * 0.88, L.pedBotY + 0.14 * S],
    [L.rPedestal * 0.78, (L.pedBotY + L.pedTopY) * 0.52],
    [L.rPedestal * 0.86, L.pedTopY - 0.08 * S],
    [L.rPedestal * 1.15, L.pedTopY],
    [0, L.pedTopY]
  ], pedSeg, null, 34));
  const pedestalMesh = markNamedPart(makeMesh('basin_pedestal_column', pedGeo, matStone));
  animGroup.add(pedestalMesh);
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rPedestal * 0.83, 0.022 * S, 8, lodSeg(20, 12)));
  const collarMesh = makeMesh('basin_pedestal_collar', collarGeo, matBrass);
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, (L.pedBotY + L.pedTopY) * 0.52, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bowlSeg = lodSeg(24, 14);
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlBotY],
    [L.rPedestal * 1.05, L.bowlBotY],
    [L.rBasin * 0.68, L.bowlBotY + 0.06 * S],
    [L.rBasin * 0.92, L.bowlBotY + 0.18 * S],
    [L.rBasin * 1.02, L.rimY - 0.07 * S],
    [L.rBasin * 1.04, L.rimY - 0.02 * S],
    [L.rBasin * 0.97, L.rimY],
    [L.rBasin * 0.83, L.rimY],
    [L.rBasin * 0.77, L.rimY - 0.045 * S],
    [L.rBasin * 0.66, L.cavityBotY + 0.045 * S],
    [L.rBasin * 0.36, L.cavityBotY],
    [0, L.cavityBotY]
  ], bowlSeg, null, 32));
  const bowlMesh = markNamedPart(makeMesh('basin_stone_bowl', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBasin * 1.015, 0.018 * S, 8, bowlSeg));
  const rimBandMesh = makeMesh('basin_outer_rim_band', rimBandGeo, matBrass);
  rimBandMesh.rotation.x = Math.PI / 2;
  rimBandMesh.position.set(0, L.rimY - 0.045 * S, 0);
  animGroup.add(rimBandMesh);
  rimBandGeo.dispose();

  const manaPoolGeo = makeLatheProfile([
    [0, L.manaY - 0.03 * S],
    [L.rMana, L.manaY - 0.03 * S],
    [L.rMana, L.manaY - 0.004 * S],
    [L.rMana * 0.72, L.manaY + 0.008 * S],
    [L.rMana * 0.44, L.manaY - 0.002 * S],
    [L.rMana * 0.22, L.manaY + 0.010 * S],
    [0, L.manaY + 0.006 * S]
  ], bowlSeg, null, 45);
  const manaPoolMesh = markNamedPart(makeMesh('basin_mana_pool', manaPoolGeo, matMana, false));
  animGroup.add(manaPoolMesh);
  manaPoolGeo.dispose();

  const matRunePoolDecal = makeCanvasDecal('mat_mana_pool_rune', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.68, cy + Math.sin(a) * rOuter * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.96, cy + Math.sin(a) * rOuter * 0.96);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const px = cx + Math.cos(a) * rOuter * 0.54;
      const py = cy + Math.sin(a) * rOuter * 0.54;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    size: 256, clipCircle: true, roughness: 0.14, metalness: 0.1,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.2 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.2
  });
  mountSurfaceDecal('basin_mana_rune_ring', manaPoolMesh, matRunePoolDecal, [L.rMana * 1.48, L.rMana * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.045 * S, 0],
    [0.065 * S, 0],
    [0.048 * S, 0.24 * S],
    [0.095 * S, 0.48 * S],
    [0.035 * S, 0.58 * S],
    [-0.055 * S, 0.56 * S],
    [-0.045 * S, 0.26 * S]
  ], 0.072 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.135 * S, 0.014 * S, 2, smoothVal));
  const rimGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < L.buttressCount; i++) {
    const ang = (i / L.buttressCount) * Math.PI * 2 + Math.PI / L.buttressCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const bDist = L.rPedestal * 1.04;
    const buttress = makeMesh(`basin_buttress_${i + 1}`, buttressGeo, matDarkStone);
    buttress.position.set(sa * bDist, L.plinthLowerH + L.plinthUpperH * 0.45, ca * bDist);
    buttress.rotation.y = ang;
    animGroup.add(buttress);

    const pA = [sa * (L.rPlinthUpper * 0.84), L.plinthLowerH + L.plinthUpperH * 0.85, ca * (L.rPlinthUpper * 0.84)];
    const pB = [sa * (L.rBasin * 0.90), L.bowlBotY + 0.15 * S, ca * (L.rBasin * 0.90)];
    makeStrutBetween(`basin_brace_strut_${i + 1}`, pA, pB, [0.018 * S, 0.014 * S], matIron, {
      embed: 0.022 * S, radialSeg: 8, parent: animGroup
    });

    const clampDist = L.rBasin * 0.93;
    const rimClamp = makeMesh(`basin_rim_clamp_${i + 1}`, clampGeo, matBrass);
    rimClamp.position.set(sa * clampDist, L.rimY - 0.008 * S, ca * clampDist);
    rimClamp.rotation.y = ang;
    animGroup.add(rimClamp);

    const rimGem = makeMesh(`basin_rim_gem_${i + 1}`, rimGemGeo, matCrystal, false);
    rimGem.position.set(sa * (L.rBasin * 0.95), L.rimY + 0.044 * S, ca * (L.rBasin * 0.95));
    rimGem.rotation.y = ang;
    animGroup.add(rimGem);

    const rivet = makeMesh(`basin_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(sa * (L.rPlinthUpper * 0.92), L.plinthLowerH + L.plinthUpperH * 0.55, ca * (L.rPlinthUpper * 0.92));
    animGroup.add(rivet);
  }
  buttressGeo.dispose();
  clampGeo.dispose();
  rimGemGeo.dispose();
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.24 * S, 0.044 * S, 0.012 * S, 2, smoothVal));
  const frontPlaque = markNamedPart(makeMesh('basin_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, (L.pedBotY + L.pedTopY) * 0.50, L.rPedestal * 0.98);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_plaque_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#7CF3FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.46);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.lineTo(w * 0.28, h * 0.46);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MANA', w * 0.5, h * 0.87, w - 36);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('basin_front_crest_decal', frontPlaque, matCrestDecal, [0.165 * S, 0.195 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.042 * S, 0.010 * S, 2, smoothVal));
  const rearPlate = makeMesh('basin_rear_conduit_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, (L.pedBotY + L.pedTopY) * 0.50, -L.rPedestal * 0.96);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const valveRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.055 * S, 0.011 * S, 8, 14));
  const valveRing = markNamedPart(makeMesh('basin_rear_valve_wheel', valveRingGeo, matBrass));
  valveRing.position.set(0, (L.pedBotY + L.pedTopY) * 0.50, -L.rPedestal * 0.96 - 0.036 * S);
  animGroup.add(valveRing);
  valveRingGeo.dispose();

  makeStrutBetween(
    'basin_rear_valve_stem',
    [0, (L.pedBotY + L.pedTopY) * 0.50, -L.rPedestal * 0.92],
    [0, (L.pedBotY + L.pedTopY) * 0.50, -L.rPedestal * 0.96 - 0.038 * S],
    0.014 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  if (L.hasArcaneCrystal) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.85 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.15 * S],
      [0.068 * S, -0.02 * S],
      [0.078 * S, 0.04 * S],
      [0, 0.19 * S]
    ], 6, null, 20)));
    const crystalMesh = markNamedPart(makeMesh('mana_core_crystal', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.145 * S, 0.011 * S, 8, lodSeg(20, 12)));
    const haloMesh = markNamedPart(makeMesh('mana_core_astrolabe_ring', haloGeo, matBrass, false));
    haloMesh.rotation.set(Math.PI * 0.36, 0.25, 0.18);
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (let s = 0; s < 3; s++) {
      const a = (s / 3) * Math.PI * 2;
      const shard = makeMesh(`mana_orbit_shard_${s + 1}`, shardGeo, matMana, false);
      shard.position.set(Math.cos(a) * 0.165 * S, (s - 1) * 0.032 * S, Math.sin(a) * 0.165 * S);
      shard.scale.set(0.75, 1.55, 0.75);
      shard.rotation.set(0.25 * s, a, 0.18);
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.manaY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rimY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthLowerMesh, plinthUpperMesh, pedestalMesh], {
    name: 'col_basin_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bowlMesh, {
    name: 'col_basin_bowl',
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