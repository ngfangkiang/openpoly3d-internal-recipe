// Asset: divine_tower_stone_elevator | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Monumental stone pressure-plate elevator with recessed well, telescoping lift column, recall lever & optional twin-pylon arch frame.

export const meta = {
  id: 'divine_tower_stone_elevator',
  name: 'Divine Tower Stone Elevator',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_plate_lift', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'divine', 'tower', 'elevator', 'lift', 'stone', 'rune', 'trigger', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the stone pressure plate moving with the elevator platform',
    interior_socket: 'Recessed circular stone shaft floor beneath the lift platform',
    slot_1: 'Front-left ritual plinth corner for torches, lanterns, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_limestone',
      options: ['ancient_limestone', 'obsidian_basalt', 'gilded_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.80,
      max: 1.15,
      step: 0.05
    },
    hasArchFrame: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    liftElevation: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ancient Limestone Lift',
      values: { colorway: 'ancient_limestone', accentColor: '', platformRadius: 0.95, hasArchFrame: true, liftElevation: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Basalt Well Platform',
      values: { colorway: 'obsidian_basalt', accentColor: '', platformRadius: 0.80, hasArchFrame: false, liftElevation: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gilded Tower Lift',
      values: { colorway: 'gilded_marble', accentColor: '', platformRadius: 1.15, hasArchFrame: true, liftElevation: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Awakened Runic Ascent',
      values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', platformRadius: 1.00, hasArchFrame: true, liftElevation: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Freestanding Marble Dais',
      values: { colorway: 'gilded_marble', accentColor: '#FF9E2C', platformRadius: 1.10, hasArchFrame: false, liftElevation: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'divine_tower_rune_brazier',
    'ancient_stone_switch_pedestal',
    'gilded_sanctuary_archway',
    'tower_counterweight_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_limestone', 'obsidian_basalt', 'gilded_marble'], 'ancient_limestone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformRadius = clamp(options.platformRadius, 0.80, 1.15, 0.95);
  const hasArchFrame = options.hasArchFrame !== undefined ? Boolean(options.hasArchFrame) : true;
  const liftElevation = clamp(options.liftElevation, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformRadius, hasArchFrame, liftElevation, nightMode, scale: S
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
    ancient_limestone: { stone: '#8D867A', stoneDark: '#5A554E', bronze: '#C99A49', iron: '#3A4048', glow: '#FFAE38' },
    obsidian_basalt:   { stone: '#525864', stoneDark: '#2E333C', bronze: '#B5894A', iron: '#2A2F38', glow: '#00E5FF' },
    gilded_marble:     { stone: '#CFC7B8', stoneDark: '#7C756A', bronze: '#DFB04F', iron: '#434A54', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_limestone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPlat = platformRadius * S;
  const rWellOuter = rPlat + 0.34 * S;
  const rWellInner = rPlat + 0.04 * S;
  const baseH = 0.24 * S;
  const wellFloorY = 0.06 * S;
  const platThick = 0.16 * S;
  const platRestY = 0.10 * S;
  const liftTravel = (hasArchFrame ? 0.90 : 0.56) * S;
  const plateDepress = liftElevation > 0.05 ? 0.016 * S : 0;
  const plateH = 0.044 * S - plateDepress;
  const rPlate = rPlat * 0.42;
  const pylonX = rPlat + 0.24 * S;
  const pylonW = 0.30 * S;
  const pylonD = 0.34 * S;
  const pylonH = 2.24 * S;
  const lintelH = 0.42 * S;
  const railX = rPlat + 0.075 * S;
  const pedestalX = rPlat + 0.36 * S;
  const pedestalZ = 0.56 * S;
  const pedestalH = 0.68 * S;
  const brazierX = -(rPlat + 0.32 * S);
  const brazierZ = 0.54 * S;

  const L = strictLayout({
    S, rPlat, rWellOuter, rWellInner, baseH, wellFloorY,
    platThick, platRestY, liftTravel, plateH, rPlate,
    pylonX, pylonW, pylonD, pylonH, lintelH, railX,
    pedestalX, pedestalZ, pedestalH, brazierX, brazierZ,
    hasArchFrame
  });

  const matStone = makeMat('mat_elev_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.87,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_elev_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.04
  });
  const matBronze = makeMat('mat_elev_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_elev_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_elev_rune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.48 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_limestone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_elev_stone) matByName.mat_elev_stone.color.set(p.stone);
    if (matByName.mat_elev_stone_dark) matByName.mat_elev_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_elev_bronze) matByName.mat_elev_bronze.color.set(p.bronze);
    if (matByName.mat_elev_iron) matByName.mat_elev_iron.color.set(p.iron);
    if (matByName.mat_elev_rune_glow) {
      matByName.mat_elev_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_elev_rune_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_elev_rune_glow, gHex, 1.48);
    }
    if (matByName.mat_elev_seal_decal) {
      setDayEmissive(matByName.mat_elev_seal_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_elev_seal_decal, gHex, 1.35);
    }
  });

  // 1. Stepped octagonal masonry foundation & recessed shaft well
  const wellPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rWellOuter + 0.08 * S, 0],
    [L.rWellOuter + 0.06 * S, 0.07 * S],
    [L.rWellOuter, 0.09 * S],
    [L.rWellOuter - 0.02 * S, L.baseH * 0.72],
    [L.rWellInner + 0.04 * S, L.baseH * 0.72],
    [L.rWellInner, L.wellFloorY],
    [0, L.wellFloorY]
  ], 16, null, 28));
  const wellBase = markNamedPart(makeMesh('elev_well_plinth', wellPlinthGeo, matStone));
  animGroup.add(wellBase);
  wellPlinthGeo.dispose();

  const shaftFloorGeo = makeLatheProfile([
    [0, 0.01 * S],
    [L.rWellInner - 0.015 * S, 0.01 * S],
    [L.rWellInner - 0.015 * S, L.wellFloorY + 0.008 * S],
    [0, L.wellFloorY + 0.008 * S]
  ], 18);
  const shaftFloor = makeMesh('elev_shaft_floor', shaftFloorGeo, matStoneDark);
  animGroup.add(shaftFloor);
  shaftFloorGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.095 * S, 0.20 * S, 0.016 * S, 2, 2.5));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    if (Math.sin(ang) > 0.78 && Math.abs(Math.cos(ang)) < 0.45) continue;
    const rCurb = L.rWellInner + 0.14 * S;
    const curb = makeMesh(`elev_well_curb_${i + 1}`, curbGeo, i % 2 === 0 ? matStone : matStoneDark);
    curb.position.set(Math.cos(ang) * rCurb, L.baseH * 0.72 + 0.036 * S, Math.sin(ang) * rCurb);
    curb.rotation.set((rand() - 0.5) * 0.03, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.03);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  // Front entry threshold steps (+Z)
  const stepLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlat * 1.12, 0.09 * S, 0.36 * S, 0.016 * S, 2, 2.5));
  const stepLower = markNamedPart(makeMesh('elev_entry_step_lower', stepLowerGeo, matStone));
  stepLower.position.set(0, 0.045 * S, L.rWellOuter + 0.14 * S);
  animGroup.add(stepLower);
  stepLowerGeo.dispose();

  const stepUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlat * 0.96, 0.095 * S, 0.28 * S, 0.015 * S, 2, 2.5));
  const stepUpper = makeMesh('elev_entry_step_upper', stepUpperGeo, matStoneDark);
  stepUpper.position.set(0, 0.132 * S, L.rWellOuter - 0.04 * S);
  animGroup.add(stepUpper);
  stepUpperGeo.dispose();

  const wellRimGeo = new THREE.TorusGeometry(L.rWellInner + 0.03 * S, 0.022 * S, 8, 28);
  wellRimGeo.rotateX(Math.PI * 0.5);
  const wellRim = makeMesh('elev_well_bronze_rim', wellRimGeo, matBronze);
  wellRim.position.set(0, L.baseH * 0.72 + 0.012 * S, 0);
  animGroup.add(wellRim);
  wellRimGeo.dispose();

  // Central telescoping lift column (always bridges shaft floor to platform underside for zero floating)
  const liftOffsetY = liftElevation * L.liftTravel;
  const colTopY = L.platRestY + liftOffsetY + 0.04 * S;
  const colOuterH = Math.max(0.14 * S, colTopY - L.wellFloorY);
  const rCol = L.rPlat * 0.28;
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rCol * 1.14, 0],
    [rCol * 1.10, 0.05 * S],
    [rCol * 0.96, 0.07 * S],
    [rCol * 0.92, colOuterH - 0.04 * S],
    [rCol * 1.06, colOuterH],
    [0, colOuterH]
  ], 14, null, 30));
  const centerCol = markNamedPart(makeMesh('elev_center_column', colGeo, matStoneDark));
  centerCol.position.set(0, L.wellFloorY, 0);
  animGroup.add(centerCol);
  colGeo.dispose();

  const colBandGeo = new THREE.TorusGeometry(rCol * 0.99, 0.020 * S, 8, 18);
  colBandGeo.rotateX(Math.PI * 0.5);
  const colBand = makeMesh('elev_column_collar', colBandGeo, matBronze);
  colBand.position.set(0, L.wellFloorY + colOuterH * 0.5, 0);
  animGroup.add(colBand);
  colBandGeo.dispose();

  // 2. Articulated Stone Elevator Platform (prismatic_slide on Y)
  const liftPivot = markNamedPart(mountPivotAtLocal('drawer_lift_pivot', animGroup, [0, L.platRestY, 0], {
    role: 'elevator_platform',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftTravel] },
    defaultOpenRatio: liftElevation
  }));
  const liftOffset = makeOffsetGroup(liftPivot, 'lift_elevation_offset', { pos: [0, liftOffsetY, 0] });

  const platSlabGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlat * 0.88, 0],
    [L.rPlat * 0.98, 0.045 * S],
    [L.rPlat, 0.075 * S],
    [L.rPlat, L.platThick - 0.024 * S],
    [L.rPlat - 0.024 * S, L.platThick],
    [0, L.platThick]
  ], 24, null, 28));
  const platSlab = markNamedPart(makeMesh('elev_platform_slab', platSlabGeo, matStone));
  liftOffset.add(platSlab);
  platSlabGeo.dispose();

  const platOuterRingGeo = new THREE.TorusGeometry(L.rPlat - 0.065 * S, 0.020 * S, 8, 28);
  platOuterRingGeo.rotateX(Math.PI * 0.5);
  const platOuterRing = makeMesh('elev_platform_bronze_ring', platOuterRingGeo, matBronze);
  platOuterRing.position.set(0, L.platThick + 0.008 * S, 0);
  liftOffset.add(platOuterRing);
  platOuterRingGeo.dispose();

  // Central carved pressure plate + 512px circular runic seal decal
  const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlate + 0.032 * S, 0],
    [L.rPlate + 0.020 * S, L.plateH * 0.55],
    [L.rPlate, L.plateH],
    [0, L.plateH]
  ], 20, null, 30));
  const plateMesh = markNamedPart(makeMesh('elev_pressure_plate', plateGeo, matStoneDark));
  plateMesh.position.set(0, L.platThick - 0.006 * S, 0);
  liftOffset.add(plateMesh);
  plateGeo.dispose();

  const plateBezelGeo = new THREE.TorusGeometry(L.rPlate + 0.028 * S, 0.016 * S, 8, 24);
  plateBezelGeo.rotateX(Math.PI * 0.5);
  const plateBezel = makeMesh('elev_plate_bezel', plateBezelGeo, matBronze);
  plateBezel.position.set(0, L.platThick + 0.008 * S, 0);
  liftOffset.add(plateBezel);
  plateBezelGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_elev_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9AA4E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.18, 0, Math.PI * 2); ctx2d.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * w * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6BD63';
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a + Math.PI / 8) * w * 0.26, cy + Math.sin(a + Math.PI / 8) * w * 0.26, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.36, metalness: 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  const sealDiam = L.rPlate * 1.78;
  mountSurfaceDecal('elev_pressure_plate_seal', plateMesh, matSealDecal, [sealDiam, sealDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: liftOffset
  });

  // Energy Core Crystal in center of pressure plate
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', liftOffset, [0, L.platThick + L.plateH + 0.012 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  coreGeo.scale(1.0, 0.48, 1.0);
  corePivot.add(markNamedPart(makeMesh('elev_sigil_core', coreGeo, matGlow, false)));
  coreGeo.dispose();

  // Rear & side low carved stone bollards on platform (leaving +Z entry wide open)
  const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.056 * S, 0.04 * S],
    [0.048 * S, 0.22 * S],
    [0.064 * S, 0.26 * S],
    [0.042 * S, 0.30 * S],
    [0, 0.31 * S]
  ], 8, null, 28));
  for (const [idx, deg] of [[1, -145], [2, -110], [3, -70], [4, -35]]) {
    const rad = (deg * Math.PI) / 180;
    const rBol = L.rPlat - 0.13 * S;
    const bol = makeMesh(`elev_plat_bollard_${idx}`, bollardGeo, matStone);
    bol.position.set(Math.cos(rad) * rBol, L.platThick - 0.01 * S, Math.sin(rad) * rBol);
    liftOffset.add(bol);
  }
  bollardGeo.dispose();

  // Bronze rail guide-shoes on platform edges
  if (L.hasArchFrame) {
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
      const shoe = makeMesh(`elev_guide_shoe_${sgn > 0 ? 'l' : 'r'}`, shoeGeo, matBronze);
      shoe.position.set(sgn * (L.rPlat + 0.03 * S), L.platThick * 0.55, 0);
      liftOffset.add(shoe);
    }
    shoeGeo.dispose();
  }

  // 3. Asymmetric Side Recall Lever Pedestal (+X, +Z)
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.pedestalH, 0.28 * S, 0.022 * S, 2, 2.5, 0.88));
  const leverPedestal = markNamedPart(makeMesh('elev_lever_pedestal', pedGeo, matStone));
  leverPedestal.position.set(L.pedestalX, L.pedestalH * 0.5, L.pedestalZ);
  animGroup.add(leverPedestal);
  pedGeo.dispose();

  const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.06 * S, 0.32 * S, 0.014 * S, 2, 2.5));
  const pedCap = makeMesh('elev_lever_pedestal_cap', pedCapGeo, matBronze);
  pedCap.position.set(L.pedestalX, L.pedestalH + 0.02 * S, L.pedestalZ);
  animGroup.add(pedCap);
  pedCapGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pedestalX, L.pedestalH + 0.04 * S, L.pedestalZ], {
    role: 'recall_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: liftElevation
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [(liftElevation - 0.5) * 0.92, 0, 0] });

  const leverShaft = makeStrutBetween('elev_lever_shaft', [0, -0.02 * S, 0], [0, 0.34 * S, 0], [0.022 * S, 0.018 * S], matIron, {
    embed: 0.015 * S, radialSeg: 10, parent: leverOffset
  });
  const leverCollarGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.05 * S], [0.026 * S, 0.07 * S], [0, 0.07 * S]
  ], 10);
  const leverCollar = makeMesh('elev_lever_collar', leverCollarGeo, matBronze);
  leverCollar.position.set(0, 0.28 * S, 0);
  leverOffset.add(leverCollar);
  leverCollarGeo.dispose();

  const leverGem = makeMesh('elev_lever_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))), matGlow, false);
  leverGem.position.set(0, 0.37 * S, 0);
  leverOffset.add(leverGem);

  // 4. Asymmetric Ritual Brazier Urn (-X, +Z)
  const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.18 * S, 0],
    [0.16 * S, 0.08 * S],
    [0.10 * S, 0.14 * S],
    [0.11 * S, 0.44 * S],
    [0.20 * S, 0.54 * S],
    [0.22 * S, 0.62 * S],
    [0.15 * S, 0.62 * S],
    [0.12 * S, 0.55 * S],
    [0, 0.55 * S]
  ], 12, null, 28));
  const brazierBase = markNamedPart(makeMesh('elev_ritual_brazier', brazierGeo, matBronze));
  brazierBase.position.set(L.brazierX, 0, L.brazierZ);
  animGroup.add(brazierBase);
  brazierGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
  emberGeo.scale(1.0, 0.72, 1.0);
  const brazierEmber = makeMesh('elev_brazier_ember', emberGeo, matGlow, false);
  brazierEmber.position.set(L.brazierX, 0.60 * S, L.brazierZ);
  animGroup.add(brazierEmber);
  emberGeo.dispose();

  // 5. Optional Monumental Twin-Pylon Arch Frame (structure knob)
  let pylonL = null;
  let pylonR = null;
  let archLintel = null;

  if (L.hasArchFrame) {
    const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.24, 0.24 * S, L.pylonD * 1.22, 0.020 * S, 2, 2.5));
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024 * S, 2, 2.5, 0.90));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.28, 0.16 * S, L.pylonD * 1.24, 0.018 * S, 2, 2.5));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.06, 0.065 * S, L.pylonD * 1.06, 0.010 * S, 1, 2.6));
    const pulleyGeo = makeLatheProfile([
      [0, -0.04 * S], [0.12 * S, -0.04 * S], [0.12 * S, -0.02 * S],
      [0.095 * S, -0.01 * S], [0.095 * S, 0.01 * S],
      [0.12 * S, 0.02 * S], [0.12 * S, 0.04 * S], [0, 0.04 * S]
    ], 14);
    pulleyGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.pylonX;

      const foot = makeMesh(`elev_pylon_foot_${sideTag}`, pylonFootGeo, matStoneDark);
      foot.position.set(px, 0.12 * S, 0);
      animGroup.add(foot);

      const shaft = markNamedPart(makeMesh(`elev_pylon_${sideTag}`, pylonShaftGeo, matStone));
      shaft.position.set(px, 0.22 * S + L.pylonH * 0.5, 0);
      animGroup.add(shaft);
      if (sgn > 0) pylonL = shaft; else pylonR = shaft;

      const cap = makeMesh(`elev_pylon_cap_${sideTag}`, pylonCapGeo, matStoneDark);
      cap.position.set(px, 0.22 * S + L.pylonH + 0.06 * S, 0);
      animGroup.add(cap);

      for (const frac of [0.32, 0.68]) {
        const band = makeMesh(`elev_pylon_band_${sideTag}_${frac > 0.5 ? 'top' : 'mid'}`, bandGeo, matBronze);
        band.position.set(px, 0.22 * S + L.pylonH * frac, 0);
        animGroup.add(band);
      }

      // Vertical wrought-iron guide rail
      makeStrutBetween(`elev_guide_rail_${sideTag}`, [sgn * L.railX, L.wellFloorY, 0], [sgn * L.railX, 0.22 * S + L.pylonH + 0.04 * S, 0], 0.024 * S, matIron, {
        embed: 0.025 * S, radialSeg: 10, parent: animGroup
      });

      // Overhead bronze counterweight pulley
      const pulley = makeMesh(`elev_pulley_${sideTag}`, pulleyGeo, matBronze);
      pulley.position.set(sgn * (L.railX - 0.02 * S), 0.22 * S + L.pylonH - 0.08 * S, 0);
      animGroup.add(pulley);
    }
    pylonFootGeo.dispose(); pylonShaftGeo.dispose(); pylonCapGeo.dispose(); bandGeo.dispose(); pulleyGeo.dispose();

    // Overhead stepped lintel arch spanning between pylons
    const lintelW = L.pylonX * 2 + L.pylonW * 1.38;
    const lintelY = 0.22 * S + L.pylonH + 0.12 * S;
    const lintelPts = [
      [-lintelW * 0.5, 0],
      [-L.rPlat * 0.68, 0],
      [-L.rPlat * 0.42, 0.11 * S],
      [L.rPlat * 0.42, 0.11 * S],
      [L.rPlat * 0.68, 0],
      [lintelW * 0.5, 0],
      [lintelW * 0.46, L.lintelH],
      [-lintelW * 0.46, L.lintelH]
    ];
    const lintelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, L.pylonD * 1.12, 0.022 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    archLintel = markNamedPart(makeMesh('elev_arch_lintel', lintelGeo, matStone));
    archLintel.position.set(0, lintelY, 0);
    animGroup.add(archLintel);
    lintelGeo.dispose();

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(lintelW * 0.98, 0.10 * S, L.pylonD * 1.28, 0.018 * S, 2, 2.5));
    const cornice = makeMesh('elev_arch_cornice', corniceGeo, matStoneDark);
    cornice.position.set(0, lintelY + L.lintelH + 0.045 * S, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    // Front (+Z) and Back (-Z) Divine Solar Medallions on the arch lintel
    const crestGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.025 * S], [0.18 * S, -0.025 * S], [0.20 * S, 0],
      [0.17 * S, 0.032 * S], [0, 0.036 * S]
    ], 16));
    crestGeo.rotateX(Math.PI * 0.5);
    for (const sz of [1, -1]) {
      const crest = markNamedPart(makeMesh(`elev_solar_crest_${sz > 0 ? 'front' : 'back'}`, crestGeo, matBronze));
      crest.position.set(0, lintelY + L.lintelH * 0.58, sz * (L.pylonD * 0.56 + 0.018 * S));
      animGroup.add(crest);
    }
    crestGeo.dispose();

    const crestGem = makeMesh('elev_crest_gem_front', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0))), matGlow, false);
    crestGem.position.set(0, lintelY + L.lintelH * 0.58, L.pylonD * 0.56 + 0.056 * S);
    animGroup.add(crestGem);
  }

  // Sockets & Colliders
  addSocket('top_stack', liftOffset, [0, L.platThick + L.plateH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.wellFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.brazierX, 0.64 * S, L.brazierZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(wellBase, { name: 'col_elev_well_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(platSlab, { name: 'col_elev_platform', type: 'box', parentNode: liftOffset, layer: 'mechanism' });
  addAutoCollider(leverPedestal, { name: 'col_elev_lever_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (L.hasArchFrame && pylonL && pylonR && archLintel) {
    addAutoCollider(pylonL, { name: 'col_elev_pylon_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pylonR, { name: 'col_elev_pylon_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archLintel, { name: 'col_elev_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }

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