// Asset: arena_mana_well | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Role: Arcane Arena Mana Fountain & Recharge Trigger | Archetype: interactive_prop | Rig: static_diorama
// Features: Hollow lathe stone basin, luminous mana pool, articulated floating crystal core & optional rune astrolabe

export const meta = {
  id: 'arena_mana_well',
  name: 'Arena Mana Well',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'mana_restore_zone', 'customizable_colorway'],
  sceneTags: ['arena', 'mana', 'well', 'fountain', 'arcane', 'shrine', 'trigger', 'fantasy', 'moba'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the luminous mana pool surface for rising aura VFX or relic spawns',
    top_stack: 'Apex above the levitating mana crystal core for status icons or overhead beams',
    front_entry: 'Front dais threshold facing +Z for player interaction prompts or offering props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_azure',
      options: ['arcane_azure', 'sanctuary_emerald', 'obsidian_amethyst']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.04
    },
    pillarCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRuneHalo: {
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
      label: 'Arcane Azure Well',
      values: { colorway: 'arcane_azure', accentColor: '', wellRadius: 0.78, pillarCount: 3, hasRuneHalo: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sanctuary Font',
      values: { colorway: 'sanctuary_emerald', accentColor: '', wellRadius: 0.58, pillarCount: 2, hasRuneHalo: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Nexus',
      values: { colorway: 'obsidian_amethyst', accentColor: '', wellRadius: 1.04, pillarCount: 4, hasRuneHalo: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Night Well',
      values: { colorway: 'obsidian_amethyst', accentColor: '#00E5FF', wellRadius: 0.82, pillarCount: 3, hasRuneHalo: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Pillar Emerald Basin',
      values: { colorway: 'sanctuary_emerald', accentColor: '#FF9E2C', wellRadius: 0.94, pillarCount: 4, hasRuneHalo: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_health_shrine',
    'arcane_rune_pad',
    'arena_buff_pedestal',
    'mana_crystal_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeShockwaveRingGeo,
    makeVolumetricShellPair, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_azure', 'sanctuary_emerald', 'obsidian_amethyst'], 'arcane_azure');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wellRadius = clamp(options.wellRadius, 0.58, 1.05, 0.78);
  const pillarCount = clampInt(options.pillarCount, 2, 4, 3);
  const hasRuneHalo = options.hasRuneHalo !== undefined ? Boolean(options.hasRuneHalo) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wellRadius, pillarCount, hasRuneHalo, nightMode, scale: scaleVal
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
    arcane_azure:      { stone: '#7C8594', trim: '#505866', brass: '#D4A24C', iron: '#3A414A', mana: '#00E5FF', deep: '#1B6CA8' },
    sanctuary_emerald: { stone: '#868B82', trim: '#535A52', brass: '#CFA45A', iron: '#3B423D', mana: '#2FE6A0', deep: '#1E7D5C' },
    obsidian_amethyst: { stone: '#5A5866', trim: '#3C3A47', brass: '#C89B54', iron: '#2C2D36', mana: '#C855FF', deep: '#6A2C91' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_azure;
  const manaHex = resolveHex(accentColor, pal.mana);

  const S = scaleVal;
  const rBasinOuter = wellRadius * S;
  const rBasinInner = rBasinOuter * 0.78;
  const rBasinWaist = rBasinOuter * 0.68;
  const rBasinFoot = rBasinOuter * 0.84;
  const rBase = rBasinOuter * 1.24;
  const rPlinth2 = rBasinOuter * 1.04;
  const hPlinth1 = 0.14 * S;
  const hPlinth2 = 0.11 * S;
  const basinBotY = hPlinth1 + hPlinth2 - 0.015 * S;
  const hBasin = 0.64 * S;
  const basinTopY = basinBotY + hBasin;
  const poolY = basinBotY + hBasin * 0.78;
  const rPool = rBasinInner * 0.94;
  const pillarBaseY = hPlinth1 + hPlinth2 - 0.02 * S;
  const pillarH = 1.18 * S;
  const coreY = basinTopY + 0.44 * S;
  const rHalo = rBasinInner * 0.66;
  const frontStepZ = rBase * 0.92;

  const L = strictLayout({
    S, rBasinOuter, rBasinInner, rBasinWaist, rBasinFoot,
    rBase, rPlinth2, hPlinth1, hPlinth2, basinBotY, hBasin,
    basinTopY, poolY, rPool, pillarBaseY, pillarH, coreY, rHalo, frontStepZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_well_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: weatherVal
  });
  const matStoneDark = makeMat('mat_well_stone_dark', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: weatherVal
  });
  const matBrass = makeMat('mat_well_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: weatherVal
  });
  const matIron = makeMat('mat_well_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84,
    weathering: weatherVal
  });
  const matManaLiquid = makeMat('mat_mana_liquid', 'emissive_core', {
    color: pal.deep,
    roughness: 0.12,
    metalness: 0.12,
    emissive: manaHex,
    emissiveIntensity: nightMode ? 1.25 : 0.36,
    dayEmissive: manaHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: manaHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_mana_crystal', 'emissive_core', {
    color: manaHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: manaHex,
    emissiveIntensity: nightMode ? 1.45 : 0.48,
    dayEmissive: manaHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: manaHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_mana_halo', 'glass_clear', {
    color: manaHex,
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: manaHex,
    emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: manaHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: manaHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerMaterialEffect(matManaLiquid, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matCrystal, { pulseHz: 0.85, pulseAmpRange: [0.88, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_azure;
    const mHex = rHex(applied.accentColor, p.mana);
    if (matByName.mat_well_stone) matByName.mat_well_stone.color.set(p.stone);
    if (matByName.mat_well_stone_dark) matByName.mat_well_stone_dark.color.set(p.trim);
    if (matByName.mat_well_brass) matByName.mat_well_brass.color.set(p.brass);
    if (matByName.mat_well_iron) matByName.mat_well_iron.color.set(p.iron);
    if (matByName.mat_mana_liquid) {
      matByName.mat_mana_liquid.color.set(p.deep);
      setDayEmissive(matByName.mat_mana_liquid, mHex, 0.36);
      setNightEmissive(matByName.mat_mana_liquid, mHex, 1.25);
    }
    if (matByName.mat_mana_crystal) {
      matByName.mat_mana_crystal.color.set(mHex);
      setDayEmissive(matByName.mat_mana_crystal, mHex, 0.48);
      setNightEmissive(matByName.mat_mana_crystal, mHex, 1.45);
    }
    if (matByName.mat_mana_halo) {
      matByName.mat_mana_halo.color.set(mHex);
      setDayEmissive(matByName.mat_mana_halo, mHex, 0.24);
      setNightEmissive(matByName.mat_mana_halo, mHex, 0.95);
    }
  });

  const octPoints = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // ---- Primary: Two-Tier Octagonal Stone Dais ----
  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPoints(L.rBase), L.hPlinth1, 0.022 * S, {
    axis: 'y',
    cornerRadius: 0.035 * S,
    bevelSegments: 2
  }));
  const plinth1Mesh = markNamedPart(makeMesh('well_plinth_lower', plinth1Geo, matStoneDark));
  plinth1Mesh.position.set(0, L.hPlinth1 * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPoints(L.rPlinth2), L.hPlinth2, 0.018 * S, {
    axis: 'y',
    cornerRadius: 0.028 * S,
    bevelSegments: 2
  }));
  const plinth2Mesh = markNamedPart(makeMesh('well_plinth_upper', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.hPlinth1 + L.hPlinth2 * 0.5, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  // Four cardinal entry steps / buttresses flush on floor
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.hPlinth1 * 0.84, 0.22 * S, 0.018 * S, 2, smoothVal, 0.92));
  const stepDirs = [
    ['front', 0, 1, 0],
    ['back', 0, -1, Math.PI],
    ['left', 1, 0, Math.PI * 0.5],
    ['right', -1, 0, -Math.PI * 0.5]
  ];
  for (const [dirTag, dx, dz, ry] of stepDirs) {
    const stepMesh = makeMesh(`well_dais_step_${dirTag}`, stepGeo, matStone);
    stepMesh.position.set(dx * L.frontStepZ, L.hPlinth1 * 0.42, dz * L.frontStepZ);
    stepMesh.rotation.y = ry;
    animGroup.add(stepMesh);
  }
  stepGeo.dispose();

  // ---- Primary: Sculpted Watertight Hollow Mana Basin ----
  const basinSeg = lodSeg(20, 12);
  const basinProfile = [
    [0, 0],
    [L.rBasinFoot, 0],
    [L.rBasinFoot * 0.96, L.hBasin * 0.14],
    [L.rBasinWaist, L.hBasin * 0.36],
    [L.rBasinWaist * 1.04, L.hBasin * 0.50],
    [L.rBasinOuter * 0.96, L.hBasin * 0.78],
    [L.rBasinOuter, L.hBasin * 0.92],
    [L.rBasinOuter * 0.97, L.hBasin],
    [L.rBasinInner * 1.03, L.hBasin],
    [L.rBasinInner, L.hBasin * 0.94],
    [L.rBasinInner * 0.90, L.hBasin * 0.46],
    [L.rBasinInner * 0.52, L.hBasin * 0.38],
    [0, L.hBasin * 0.36]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, basinSeg, null, 30));
  const basinMesh = markNamedPart(makeMesh('well_basin_body', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBotY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // ---- Secondary: Basin Brass Waist Collar, Rim Lip & Structural Ribs ----
  const waistCollarGeo = makeLatheProfile([
    [L.rBasinWaist - 0.01 * S, -0.036 * S],
    [L.rBasinWaist + 0.034 * S, -0.028 * S],
    [L.rBasinWaist + 0.044 * S, 0],
    [L.rBasinWaist + 0.034 * S, 0.028 * S],
    [L.rBasinWaist - 0.01 * S, 0.036 * S]
  ], basinSeg, null, 25);
  const waistCollar = markNamedPart(makeMesh('well_waist_collar', waistCollarGeo, matBrass));
  waistCollar.position.set(0, L.basinBotY + L.hBasin * 0.42, 0);
  animGroup.add(waistCollar);
  waistCollarGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry((L.rBasinOuter + L.rBasinInner) * 0.5, 0.024 * S, 8, basinSeg);
  const rimBand = markNamedPart(makeMesh('well_rim_brass_ring', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.basinTopY + 0.006 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.hBasin * 0.74, 0.085 * S, 0.014 * S, 2, smoothVal, 1.15));
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rRib = L.rBasinOuter * 0.87;
    const rib = makeMesh(`well_basin_rib_${i + 1}`, ribGeo, matIron);
    rib.position.set(ca * rRib, L.basinBotY + L.hBasin * 0.54, sa * rRib);
    rib.rotation.y = -ang + Math.PI * 0.5;
    rib.rotation.x = -0.22;
    animGroup.add(rib);

    const rivetTop = makeMesh(`well_rib_rivet_top_${i + 1}`, rivetGeo, matBrass);
    rivetTop.position.set(ca * (L.rBasinOuter * 0.96), L.basinBotY + L.hBasin * 0.82, sa * (L.rBasinOuter * 0.96));
    animGroup.add(rivetTop);

    const rivetBot = makeMesh(`well_rib_rivet_bot_${i + 1}`, rivetGeo, matBrass);
    rivetBot.position.set(ca * (L.rBasinWaist + 0.046 * S), L.basinBotY + L.hBasin * 0.42, sa * (L.rBasinWaist + 0.046 * S));
    animGroup.add(rivetBot);
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // ---- Secondary: Luminous Mana Pool Surface & Concentric Ripples ----
  const poolGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rPool, -0.025 * S],
    [L.rPool, 0.008 * S],
    [L.rPool * 0.72, 0.014 * S],
    [L.rPool * 0.35, 0.018 * S],
    [0, 0.022 * S]
  ], basinSeg, null, 45);
  const poolMesh = markNamedPart(makeMesh('well_mana_pool', poolGeo, matManaLiquid, false));
  poolMesh.position.set(0, L.poolY, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const rippleGeo = makeShockwaveRingGeo(L.rPool * 0.36, L.rPool * 0.74, 0.014 * S, {
    radialSeg: basinSeg,
    ringSeg: 4,
    waveCount: 6,
    waveAmp: 0.004 * S
  });
  const rippleMesh = makeMesh('well_mana_ripple', rippleGeo, matCrystal, false);
  rippleMesh.position.set(0, L.poolY + 0.012 * S, 0);
  animGroup.add(rippleMesh);
  rippleGeo.dispose();

  // ---- Tertiary: Front Arcane Crest Plaque & Canvas Decal (+Z Hero Facade) ----
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.055 * S, 0.012 * S, 2, smoothVal));
  const plaqueFrame = markNamedPart(makeMesh('well_front_plaque', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(0, L.basinBotY + L.hBasin * 0.56, L.rBasinOuter * 0.84);
  plaqueFrame.rotation.x = -0.18;
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_well_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = manaHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 34, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.5 - 34, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = manaHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2D58A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MANA', w * 0.22, h * 0.5, w * 0.24);
    ctx2d.fillText('WELL', w * 0.78, h * 0.5, w * 0.24);
  }, {
    width: 256,
    height: 128,
    roughness: 0.30,
    metalness: 0.25,
    dayEmissive: manaHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: manaHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('well_front_rune_decal', plaqueFrame, matRuneDecal, [0.26 * S, 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Tertiary: Back-3/4 Brass Conduit Valve & Asymmetric Side Mana Lantern ----
  const valveHubGeo = makeLatheProfile([
    [0, -0.04 * S],
    [0.062 * S, -0.04 * S],
    [0.072 * S, 0.03 * S],
    [0.048 * S, 0.08 * S],
    [0, 0.08 * S]
  ], 12);
  const valveHub = markNamedPart(makeMesh('well_rear_conduit_hub', valveHubGeo, matIron));
  valveHub.rotation.x = -Math.PI * 0.5;
  valveHub.position.set(0, L.basinBotY + L.hBasin * 0.42, -(L.rBasinWaist + 0.04 * S));
  animGroup.add(valveHub);
  valveHubGeo.dispose();

  const valveWheel = makeMesh('well_rear_valve_wheel', new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 14), matBrass);
  valveWheel.position.set(0, L.basinBotY + L.hBasin * 0.42, -(L.rBasinWaist + 0.115 * S));
  animGroup.add(valveWheel);

  // Asymmetric focal accent: side runic shard bollard on front-left dais corner
  const sideAngle = Math.PI * 0.34;
  const sideR = L.rPlinth2 * 0.90;
  const sideX = Math.cos(sideAngle) * sideR;
  const sideZ = Math.sin(sideAngle) * sideR;
  const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.02 * S, 2, smoothVal, 0.82));
  const bollardBase = markNamedPart(makeMesh('well_side_conduit_bollard', bollardBaseGeo, matStoneDark));
  bollardBase.position.set(sideX, L.hPlinth1 + L.hPlinth2 + 0.10 * S, sideZ);
  bollardBase.rotation.y = 0.28 + (rand() - 0.5) * 0.08;
  animGroup.add(bollardBase);
  bollardBaseGeo.dispose();

  const bollardCap = makeMesh('well_side_bollard_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.045 * S, 0.15 * S, 0.01 * S, 1, 2.6)), matBrass);
  bollardCap.position.set(sideX, L.hPlinth1 + L.hPlinth2 + 0.22 * S, sideZ);
  bollardCap.rotation.y = bollardBase.rotation.y;
  animGroup.add(bollardCap);

  const bollardCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const bollardCrystal = makeMesh('well_side_bollard_crystal', bollardCrystalGeo, matCrystal, false);
  bollardCrystal.position.set(sideX, L.hPlinth1 + L.hPlinth2 + 0.29 * S, sideZ);
  bollardCrystal.scale.set(0.85, 1.45, 0.85);
  animGroup.add(bollardCrystal);
  bollardCrystalGeo.dispose();

  // ---- Structure Knob: Arcane Conduit Pillars (2..4) ----
  const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.018 * S, 2, smoothVal, 0.86));
  const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.pillarH, 0.15 * S, 0.016 * S, 2, smoothVal, 0.72));
  const pillarCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.068 * S, 0.185 * S, 0.012 * S, 1, 2.8));
  const pillarTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0)));

  const pillarStartAngle = pillarCount === 3 ? -Math.PI * 0.5 : (pillarCount === 2 ? 0 : Math.PI * 0.25);
  const pillarColliders = [];

  for (let i = 0; i < pillarCount; i++) {
    const ang = pillarStartAngle + (i / pillarCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const rPillar = L.rBasinOuter + 0.11 * S;
    const px = ca * rPillar;
    const pz = sa * rPillar;

    const pBase = makeMesh(`well_pillar_base_${i + 1}`, pillarBaseGeo, matStoneDark);
    pBase.position.set(px, L.pillarBaseY + 0.07 * S, pz);
    pBase.rotation.y = -ang;
    animGroup.add(pBase);

    const pShaft = markNamedPart(makeMesh(`well_pillar_shaft_${i + 1}`, pillarShaftGeo, matStone));
    pShaft.position.set(px, L.pillarBaseY + 0.12 * S + L.pillarH * 0.5, pz);
    pShaft.rotation.y = -ang;
    animGroup.add(pShaft);
    pillarColliders.push(pShaft);

    const pCollar = makeMesh(`well_pillar_collar_${i + 1}`, pillarCollarGeo, matBrass);
    pCollar.position.set(px, L.pillarBaseY + 0.12 * S + L.pillarH * 0.84, pz);
    pCollar.rotation.y = -ang;
    animGroup.add(pCollar);

    const pTip = makeMesh(`well_pillar_crystal_${i + 1}`, pillarTipGeo, matCrystal, false);
    pTip.position.set(px, L.pillarBaseY + 0.14 * S + L.pillarH + 0.075 * S, pz);
    pTip.scale.set(0.82, 1.55, 0.82);
    pTip.rotation.y = -ang;
    animGroup.add(pTip);

    // Solid brass strut bridging each pillar into the outer basin rim
    makeStrutBetween(
      `well_pillar_brace_${i + 1}`,
      [ca * (L.rBasinOuter - 0.02 * S), L.basinTopY - 0.08 * S, sa * (L.rBasinOuter - 0.02 * S)],
      [px, L.basinTopY - 0.04 * S, pz],
      [0.026 * S, 0.022 * S],
      matBrass,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pillarBaseGeo.dispose();
  pillarShaftGeo.dispose();
  pillarCollarGeo.dispose();
  pillarTipGeo.dispose();

  // ---- Articulated Floating Energy Crystal Core (core_pivot) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.75 }
  }));

  const crystalProfile = [
    [0, -0.26 * S],
    [0.09 * S, -0.10 * S],
    [0.135 * S, 0.02 * S],
    [0.105 * S, 0.14 * S],
    [0, 0.28 * S]
  ];
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
  const crystalPair = makeVolumetricShellPair('well_mana_core', crystalGeo, matCrystal, matHalo, {
    coreScale: 0.88,
    gltfSafeOpaqueCore: true
  });
  crystalPair.coreMesh.userData.allowFloat = true;
  crystalPair.haloMesh.userData.allowFloat = true;
  corePivot.add(crystalPair.group);
  crystalGeo.dispose();

  const coreBand = makeMesh('well_core_filigree_band', new THREE.TorusGeometry(0.148 * S, 0.015 * S, 8, 16), matBrass);
  coreBand.rotation.x = Math.PI * 0.5 + 0.18;
  coreBand.userData.allowFloat = true;
  corePivot.add(coreBand);

  // ---- Structure Knob: Floating Rune Astrolabe Halo (ring_outer_pivot) ----
  if (hasRuneHalo) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -12, spinAxis: 'y' }
    }));
    const ringTilt = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.20, 0, -0.14] });

    const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.022 * S, 8, lodSeg(24, 14));
    const haloRing = markNamedPart(makeMesh('well_rune_halo_ring', haloRingGeo, matBrass));
    haloRing.rotation.x = Math.PI * 0.5;
    haloRing.userData.allowFloat = true;
    ringTilt.add(haloRing);
    haloRingGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    for (let j = 0; j < 4; j++) {
      const a = (j / 4) * Math.PI * 2;
      const gem = makeMesh(`well_halo_gem_${j + 1}`, shardGeo, matCrystal, false);
      gem.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
      gem.scale.set(0.85, 1.35, 0.85);
      gem.userData.allowFloat = true;
      ringTilt.add(gem);
    }
    shardGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.poolY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', corePivot, [0, 0.30 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinth1Mesh, plinth2Mesh, basinMesh], {
    name: 'col_well_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pillarColliders.length > 0) {
    addAutoCollider(pillarColliders, {
      name: 'col_well_pillars',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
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