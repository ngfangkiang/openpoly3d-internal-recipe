// Asset: campus_drinking_fountain | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (campus_public_fixture) | Rig: hinge_mechanism
// Features: Sculpted pedestal, recessed stainless basin, articulated push-bar & rear filter hatch, optional bottle-filler tower

export const meta = {
  id: 'campus_drinking_fountain',
  name: 'Campus Drinking Fountain',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_fixture', 'hydration_station', 'customizable_colorway'],
  sceneTags: ['campus', 'school', 'drinking_fountain', 'water_cooler', 'fixture', 'public', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Bottle or cup placement point on the filler grate or basin deck',
    interior_socket: 'Inside rear filter service alcove for replaceable water filter cartridge',
    top_stack: 'Top surface of bottle-filler tower or splashback cap for small signage or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stainless_campus',
      options: ['stainless_campus', 'ceramic_retro', 'park_granite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fountainHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.85,
      max: 1.15,
      step: 0.05
    },
    hasBottleFiller: {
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
      label: 'Stainless Campus Station',
      values: { colorway: 'stainless_campus', accentColor: '', fountainHeight: 0.98, hasBottleFiller: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Porcelain',
      values: { colorway: 'ceramic_retro', accentColor: '', fountainHeight: 0.85, hasBottleFiller: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Active Hydration Hub',
      values: { colorway: 'stainless_campus', accentColor: '#00E5FF', fountainHeight: 1.15, hasBottleFiller: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Park Hydration Station',
      values: { colorway: 'park_granite', accentColor: '#00E5FF', fountainHeight: 1.00, hasBottleFiller: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Park Pedestal',
      values: { colorway: 'park_granite', accentColor: '#3FB950', fountainHeight: 1.05, hasBottleFiller: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campus_recycling_bin',
    'school_hallway_locker',
    'campus_notice_board',
    'gym_water_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stainless_campus', 'ceramic_retro', 'park_granite'], 'stainless_campus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fountainHeight = clamp(options.fountainHeight, 0.85, 1.15, 0.98);
  const hasBottleFiller = options.hasBottleFiller !== undefined ? Boolean(options.hasBottleFiller) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fountainHeight, hasBottleFiller, openAmount, nightMode, scale: S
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
    stainless_campus: {
      body: '#B8C4D0', bodyRough: 0.30, bodyMetal: 0.54, bodyHdrMetal: 0.88,
      trim: '#3A414A', chrome: '#DDE6F0', plinth: '#2C313A', filter: '#2F6FD6',
      led: '#00E5FF', water: '#7FE3FF', plaqueBg: '#1E2A38'
    },
    ceramic_retro: {
      body: '#EFE9DD', bodyRough: 0.42, bodyMetal: 0.04, bodyHdrMetal: 0.08,
      trim: '#2D6F6B', chrome: '#D4A24C', plinth: '#3B4048', filter: '#3B8C5A',
      led: '#FF9E2C', water: '#8FD3F4', plaqueBg: '#244A47'
    },
    park_granite: {
      body: '#7D8590', bodyRough: 0.84, bodyMetal: 0.03, bodyHdrMetal: 0.04,
      trim: '#2E5B42', chrome: '#C09858', plinth: '#343A42', filter: '#2F6FD6',
      led: '#3FB950', water: '#80E5FF', plaqueBg: '#233D2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stainless_campus;
  const ledHex = resolveHex(accentColor, pal.led);

  const rimY = fountainHeight * S;
  const plinthH = 0.055 * S;
  const plinthW = 0.52 * S;
  const plinthD = 0.48 * S;
  const pedW = 0.42 * S;
  const pedD = 0.38 * S;
  const basinH = 0.14 * S;
  const basinW = 0.48 * S;
  const basinD = 0.44 * S;
  const basinCenterZ = 0.06 * S;
  const pedH = rimY - basinH - plinthH + 0.025 * S;
  const basinBotY = rimY - basinH;
  const basinFloorY = rimY - basinH * 0.66;
  const basinFrontZ = basinCenterZ + basinD * 0.5;
  const louverW = 0.22 * S;
  const louverH = Math.min(0.28 * S, pedH * 0.42);
  const louverD = 0.036 * S;
  const rearDoorW = 0.28 * S;
  const rearDoorH = Math.min(0.42 * S, pedH * 0.58);
  const rearDoorY = plinthH + pedH * 0.44;
  const rearDoorZ = -pedD * 0.5 - 0.014 * S;
  const towerW = 0.40 * S;
  const towerH = 0.56 * S;
  const towerD = 0.18 * S;
  const towerCenterZ = -pedD * 0.5 + towerD * 0.5 + 0.012 * S;
  const towerTopY = rimY + towerH;
  const splashH = 0.11 * S;
  const rDrain = 0.042 * S;
  const rSpout = 0.022 * S;
  const rFilter = 0.048 * S;
  const rBolt = 0.014 * S;

  const L = strictLayout({
    S, rimY, plinthH, plinthW, plinthD, pedW, pedD, pedH,
    basinH, basinW, basinD, basinCenterZ, basinBotY, basinFloorY, basinFrontZ,
    louverW, louverH, louverD, rearDoorW, rearDoorH, rearDoorY, rearDoorZ,
    towerW, towerH, towerD, towerCenterZ, towerTopY, splashH,
    rDrain, rSpout, rFilter, rBolt
  });

  const matBody = makeMat('mat_fountain_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    microKind: colorway === 'park_granite' ? 'stone' : 'panel_lines'
  });
  const matTrim = makeMat('mat_fountain_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.14,
    microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_fountain_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_fountain_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.03,
    microKind: colorway === 'park_granite' ? 'stone' : 'rubber'
  });
  const matFilter = makeMat('mat_fountain_filter', 'cloth_accent', {
    color: pal.filter,
    roughness: 0.46,
    metalness: 0.05
  });
  const matWater = makeMat('mat_fountain_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const matLed = makeMat('mat_fountain_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_fountain_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 26);
    ctx2d.quadraticCurveTo(66, 58, 66, 72);
    ctx2d.arc(46, 72, 20, 0, Math.PI, false);
    ctx2d.quadraticCurveTo(26, 58, 46, 26);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DRINKING WATER', 78, 52, w - 94);
    ctx2d.fillStyle = '#9BD8F4';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('CHILLED · FILTERED', 78, 78, w - 94);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.12 });

  const matCounterDecal = makeCanvasDecal('mat_fountain_counter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A4A66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('01,428', w * 0.5, 58, w - 28);
    ctx2d.fillStyle = '#7CE8A4';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('BOTTLES SAVED · FILTER OK', w * 0.5, 92, w - 28);
  }, {
    width: 256,
    height: 112,
    roughness: 0.18,
    metalness: 0.08,
    transparent: false,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stainless_campus;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fountain_body) {
      matByName.mat_fountain_body.color.set(p.body);
      setBasePbr(matByName.mat_fountain_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
    if (matByName.mat_fountain_chrome) matByName.mat_fountain_chrome.color.set(p.chrome);
    if (matByName.mat_fountain_plinth) matByName.mat_fountain_plinth.color.set(p.plinth);
    if (matByName.mat_fountain_filter) matByName.mat_fountain_filter.color.set(p.filter);
    if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
    if (matByName.mat_fountain_led) {
      matByName.mat_fountain_led.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_led, gHex, 0.28);
      setNightEmissive(matByName.mat_fountain_led, gHex, 1.55);
    }
    if (matByName.mat_fountain_counter_decal) {
      setDayEmissive(matByName.mat_fountain_counter_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_fountain_counter_decal, gHex, 1.25);
    }
  });

  // 1. Floor Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, roleProfile.smoothness, 0.94));
  const plinthMesh = markNamedPart(makeMesh('fountain_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.25, 0], [L.rBolt * 1.25, 0.008 * S], [L.rBolt, 0.016 * S], [0, 0.018 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`fountain_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH - 0.002 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Pedestal Column & Side Louver Panels
  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.028 * S, 2, roleProfile.smoothness, 1.02);
  const pedMesh = markNamedPart(makeMesh('fountain_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.010 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.022 * S, 0.028 * S, L.pedD + 0.022 * S, 0.010 * S, 2, 2.5));
  const collarMesh = makeMesh('fountain_base_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const slatGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.louverW - 0.042 * S, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const louverGeo = makeRecessedPanel(L.louverD, L.louverH, L.louverW, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const louverMesh = markNamedPart(makeMesh(`fountain_louver_${tag}`, louverGeo, matTrim));
    const lx = sgn * (L.pedW * 0.5 + L.louverD * 0.5 - 0.008 * S);
    const ly = L.plinthH + L.pedH * 0.44;
    louverMesh.position.set(lx, ly, 0);
    animGroup.add(louverMesh);
    louverGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const sy = ly - L.louverH * 0.28 + si * (L.louverH * 0.185);
      const slat = makeMesh(`fountain_louver_slat_${tag}_${si + 1}`, slatGeo, matPlinth);
      slat.position.set(sgn * (L.pedW * 0.5 + 0.008 * S), sy, 0);
      slat.rotation.z = sgn * 0.28;
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // Front Hygiene Plaque (mounted proud of pedestal via mountOnBounds + mountSurfaceDecal)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.105 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('fountain_front_plaque', plaqueFrameGeo, matTrim));
  mountOnBounds(plaqueFrame, pedMesh, '+z', 0.004 * S, [0, L.pedH * 0.14, 0], animGroup);
  plaqueFrameGeo.dispose();
  mountSurfaceDecal('fountain_plaque_graphic', plaqueFrame, matPlaqueDecal, [0.215 * S, 0.090 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Cantilevered Basin Apron, Support Gussets & True Hollow Drinking Basin
  const gussetPts = [
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, -0.028 * S],
    [0.025 * S, -0.15 * S],
    [0, -0.15 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`fountain_basin_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
    gusset.position.set(sgn * (L.pedW * 0.34), L.basinBotY + 0.014 * S, L.pedD * 0.5 - 0.012 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.044 * S, L.basinH * 0.66, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('fountain_basin', basinGeo, matChrome));
  basinMesh.position.set(0, L.basinBotY + L.basinH * 0.5, L.basinCenterZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const shroudGeo = makeRoundedBox(L.basinW + 0.016 * S, L.basinH * 0.62, L.basinD + 0.016 * S, 0.018 * S, 2, roleProfile.smoothness, 1.04);
  const shroudMesh = markNamedPart(makeMesh('fountain_basin_shroud', shroudGeo, matBody));
  shroudMesh.position.set(0, L.basinBotY + L.basinH * 0.28, L.basinCenterZ);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // Drain Strainer & Grate Bars
  const drainGeo = makeLatheProfile([
    [0, 0], [L.rDrain, 0], [L.rDrain, 0.010 * S], [L.rDrain * 0.72, 0.012 * S], [L.rDrain * 0.72, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const drainMesh = markNamedPart(makeMesh('fountain_drain_grate', drainGeo, matTrim));
  drainMesh.position.set(0, L.basinFloorY - 0.002 * S, L.basinCenterZ);
  animGroup.add(drainMesh);
  drainGeo.dispose();

  const grateBarGeo = makeRoundedBox(L.rDrain * 1.45, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  for (let gi = -1; gi <= 1; gi++) {
    const bar = makeMesh(`fountain_drain_bar_${gi + 2}`, grateBarGeo, matChrome);
    bar.position.set(0, L.basinFloorY + 0.006 * S, L.basinCenterZ + gi * 0.014 * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 4. Bubbler Spout, Sanitary Mouth Guard & Stylized Water Arc
  const bubblerX = L.basinW * 0.28;
  const bubblerZ = L.basinCenterZ + L.basinD * 0.25;
  const bubblerBaseGeo = makeLatheProfile([
    [0, 0], [L.rSpout * 1.35, 0], [L.rSpout * 1.25, 0.016 * S], [L.rSpout * 0.85, 0.048 * S], [L.rSpout * 0.72, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const bubblerBase = markNamedPart(makeMesh('fountain_bubbler_base', bubblerBaseGeo, matChrome));
  bubblerBase.position.set(bubblerX, L.rimY - 0.010 * S, bubblerZ);
  animGroup.add(bubblerBase);
  bubblerBaseGeo.dispose();

  const nozzleTip = [bubblerX - 0.036 * S, L.rimY + 0.052 * S, bubblerZ - 0.032 * S];
  const nozzleGeo = makeTaperedTube([
    [bubblerX, L.rimY + 0.032 * S, bubblerZ],
    [bubblerX - 0.018 * S, L.rimY + 0.048 * S, bubblerZ - 0.016 * S],
    nozzleTip
  ], [0.012 * S, 0.010 * S, 0.008 * S], 10, 8, { capEnds: true });
  const nozzleMesh = markNamedPart(makeMesh('fountain_bubbler_nozzle', nozzleGeo, matChrome));
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const guardGeo = makeTaperedTube([
    [bubblerX + 0.022 * S, L.rimY + 0.024 * S, bubblerZ + 0.018 * S],
    [bubblerX + 0.006 * S, L.rimY + 0.072 * S, bubblerZ + 0.004 * S],
    [bubblerX - 0.026 * S, L.rimY + 0.076 * S, bubblerZ - 0.022 * S],
    [bubblerX - 0.048 * S, L.rimY + 0.058 * S, bubblerZ - 0.042 * S]
  ], [0.009 * S, 0.011 * S, 0.010 * S, 0.007 * S], 12, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true });
  const guardMesh = makeMesh('fountain_mouth_guard', guardGeo, matChrome);
  animGroup.add(guardMesh);
  guardGeo.dispose();

  if (openAmount > 0.12) {
    const arcHeight = L.rimY + (0.095 + openAmount * 0.055) * S;
    const streamGeo = makeTaperedTube([
      nozzleTip,
      [bubblerX * 0.42, arcHeight, L.basinCenterZ + L.basinD * 0.10],
      [0.012 * S, L.rimY + 0.042 * S, L.basinCenterZ + 0.010 * S],
      [0, L.basinFloorY + 0.006 * S, L.basinCenterZ]
    ], [0.006 * S, 0.0075 * S, 0.0085 * S, 0.011 * S], 16, 8, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('fountain_water_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const splashGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 14);
    const splashMesh = makeMesh('fountain_water_ripple', splashGeo, matWater, false);
    splashMesh.rotation.x = Math.PI / 2;
    splashMesh.position.set(0, L.basinFloorY + 0.008 * S, L.basinCenterZ);
    animGroup.add(splashMesh);
    splashGeo.dispose();
  }

  // 5. Articulated Front Push-Bar Actuator (lever_pivot, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.basinBotY + L.basinH * 0.34, L.basinFrontZ + 0.006 * S], {
    role: 'push_bar_actuator',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [openAmount * 0.26, 0, 0] });

  const pushBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW * 0.46, 0.048 * S, 0.028 * S, 0.009 * S, 2, 2.5));
  const pushBar = markNamedPart(makeMesh('fountain_push_bar', pushBarGeo, matChrome));
  pushBar.position.set(0, 0, 0.014 * S);
  leverOffset.add(pushBar);
  pushBarGeo.dispose();

  const pushPadGeo = makeRoundedBox(L.basinW * 0.34, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const pushPad = makeMesh('fountain_push_pad', pushPadGeo, matTrim);
  pushPad.position.set(0, 0, 0.027 * S);
  leverOffset.add(pushPad);
  pushPadGeo.dispose();

  // Status LED Indicator Pill on Upper Front Fascia
  const ledBezelGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.012 * S, 0.005 * S, 1, 2.5);
  const ledBezel = makeMesh('fountain_status_bezel', ledBezelGeo, matTrim);
  ledBezel.position.set(-L.basinW * 0.34, L.basinBotY + L.basinH * 0.34, L.basinFrontZ + 0.008 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.028 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const ledPill = markNamedPart(makeMesh('fountain_status_led', ledPillGeo, matLed, false));
  ledPill.position.set(-L.basinW * 0.34, L.basinBotY + L.basinH * 0.34, L.basinFrontZ + 0.014 * S);
  animGroup.add(ledPill);
  ledPillGeo.dispose();

  // 6. Rear Recessed Filter Alcove + Outward-Swinging Service Door (door_rear_pivot, -Z face)
  const rearAlcoveGeo = makeRecessedPanel(L.rearDoorW, L.rearDoorH, 0.056 * S, 0.022 * S, 0.042 * S, 0.006 * S, { upAxis: '-z' });
  const rearAlcove = markNamedPart(makeMesh('fountain_rear_alcove', rearAlcoveGeo, matTrim));
  rearAlcove.position.set(0, L.rearDoorY, -L.pedD * 0.5 + 0.010 * S);
  animGroup.add(rearAlcove);
  rearAlcoveGeo.dispose();

  const filterGeo = makeLatheProfile([
    [0, 0], [L.rFilter, 0], [L.rFilter, L.rearDoorH * 0.58], [L.rFilter * 0.72, L.rearDoorH * 0.66], [0, L.rearDoorH * 0.66]
  ], 12);
  const filterMesh = markNamedPart(makeMesh('fountain_filter_cartridge', filterGeo, matFilter));
  filterMesh.position.set(-0.036 * S, L.rearDoorY - L.rearDoorH * 0.34, -L.pedD * 0.5 + 0.024 * S);
  animGroup.add(filterMesh);
  filterGeo.dispose();

  makeStrutBetween(
    'fountain_supply_pipe',
    [0.052 * S, L.rearDoorY - L.rearDoorH * 0.36, -L.pedD * 0.5 + 0.022 * S],
    [0.052 * S, L.rearDoorY + L.rearDoorH * 0.34, -L.pedD * 0.5 + 0.022 * S],
    0.011 * S,
    matChrome,
    { parent: animGroup, embed: 0.008 * S }
  );

  // Hinge on -X edge; door extends toward +X; +Y rotation swings cleanly OUTWARD toward -Z!
  const doorRearPivot = markNamedPart(mountPivotAtLocal('door_rear_pivot', animGroup, [-L.rearDoorW * 0.5, L.rearDoorY, L.rearDoorZ], {
    role: 'rear_service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorRearOffset = makeOffsetGroup(doorRearPivot, 'door_rear_open_offset', { rot: [0, openAmount * 1.45, 0] });

  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.020 * S, 0.006 * S, 2, 2.5));
  const rearDoorMesh = markNamedPart(makeMesh('fountain_rear_door', rearDoorGeo, matBody));
  rearDoorMesh.position.set(L.rearDoorW * 0.5, 0, -0.010 * S);
  doorRearOffset.add(rearDoorMesh);
  rearDoorGeo.dispose();

  const latchGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 8);
  const rearLatch = makeMesh('fountain_rear_latch', latchGeo, matChrome);
  rearLatch.rotation.x = -Math.PI / 2;
  rearLatch.position.set(L.rearDoorW - 0.032 * S, 0, -0.020 * S);
  doorRearOffset.add(rearLatch);
  latchGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.042 * S, 8);
  for (const hy of [-L.rearDoorH * 0.30, L.rearDoorH * 0.30]) {
    const knuckle = makeMesh(`fountain_rear_hinge_${hy > 0 ? 'top' : 'bot'}`, knuckleGeo, matChrome);
    knuckle.position.set(0, hy, -0.006 * S);
    doorRearOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 7. Structure Knob: Tall Automatic Bottle-Filling Tower vs. Compact Splashback
  let cupSlotY = L.rimY + 0.004 * S;
  let cupSlotZ = L.basinCenterZ;
  let topStackY = L.rimY + L.splashH;
  let topStackZ = L.towerCenterZ;

  if (hasBottleFiller) {
    const towerBaseY = L.rimY - 0.016 * S;
    const alcoveH = 0.34 * S;
    const headerH = L.towerH - alcoveH;

    const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.024 * S, 2, roleProfile.smoothness);
    const towerMesh = markNamedPart(makeMesh('fountain_bottle_tower', towerGeo, matBody));
    towerMesh.position.set(0, towerBaseY + L.towerH * 0.5, L.towerCenterZ);
    animGroup.add(towerMesh);
    towerGeo.dispose();

    const alcoveGeo = makeRecessedPanel(L.towerW - 0.072 * S, alcoveH, 0.095 * S, 0.022 * S, 0.072 * S, 0.008 * S, { upAxis: '+z' });
    const alcoveMesh = markNamedPart(makeMesh('fountain_bottle_alcove', alcoveGeo, matTrim));
    const alcoveCenterY = L.rimY + alcoveH * 0.5 + 0.012 * S;
    const alcoveFrontZ = L.towerCenterZ + L.towerD * 0.5;
    alcoveMesh.position.set(0, alcoveCenterY, alcoveFrontZ - 0.036 * S);
    animGroup.add(alcoveMesh);
    alcoveGeo.dispose();

    const bottleGrateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.12 * S, 0.016 * S, 0.095 * S, 0.005 * S, 1, 2.6));
    const bottleGrate = markNamedPart(makeMesh('fountain_bottle_grate', bottleGrateGeo, matChrome));
    bottleGrate.position.set(0, L.rimY + 0.024 * S, alcoveFrontZ - 0.008 * S);
    animGroup.add(bottleGrate);
    bottleGrateGeo.dispose();

    const fillerNozzleGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.016 * S, 0.018 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const fillerNozzle = makeMesh('fountain_filler_nozzle', fillerNozzleGeo, matChrome);
    fillerNozzle.position.set(0, L.rimY + alcoveH - 0.034 * S, alcoveFrontZ - 0.018 * S);
    animGroup.add(fillerNozzle);
    fillerNozzleGeo.dispose();

    const sensorGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    const sensorMesh = makeMesh('fountain_ir_sensor', sensorGeo, matPlinth);
    sensorMesh.position.set(0, alcoveCenterY + 0.045 * S, alcoveFrontZ - 0.056 * S);
    animGroup.add(sensorMesh);
    sensorGeo.dispose();

    const downlightGeo = makeRoundedBox(0.11 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.5);
    const downlight = makeMesh('fountain_alcove_downlight', downlightGeo, matLed, false);
    downlight.position.set(0, L.rimY + alcoveH - 0.006 * S, alcoveFrontZ - 0.016 * S);
    animGroup.add(downlight);
    downlightGeo.dispose();

    const counterBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, headerH * 0.56, 0.018 * S, 0.006 * S, 1, 2.6));
    const counterBezel = markNamedPart(makeMesh('fountain_counter_bezel', counterBezelGeo, matTrim));
    counterBezel.position.set(0, L.rimY + alcoveH + headerH * 0.48, alcoveFrontZ + 0.004 * S);
    animGroup.add(counterBezel);
    counterBezelGeo.dispose();

    mountSurfaceDecal('fountain_counter_screen', counterBezel, matCounterDecal, [0.215 * S, headerH * 0.46], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.024 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.5));
    const rearRail = makeMesh('fountain_tower_rear_rail', rearRailGeo, matTrim);
    rearRail.position.set(0, L.towerTopY - 0.09 * S, L.towerCenterZ - L.towerD * 0.5 - 0.006 * S);
    animGroup.add(rearRail);
    rearRailGeo.dispose();

    cupSlotY = L.rimY + 0.032 * S;
    cupSlotZ = alcoveFrontZ - 0.008 * S;
    topStackY = L.towerTopY - 0.016 * S;
    topStackZ = L.towerCenterZ;
  } else {
    const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW - 0.024 * S, L.splashH, 0.064 * S, 0.016 * S, 2, roleProfile.smoothness));
    const splashMesh = markNamedPart(makeMesh('fountain_splashback', splashGeo, matBody));
    splashMesh.position.set(0, L.rimY + L.splashH * 0.5 - 0.014 * S, L.basinCenterZ - L.basinD * 0.5 + 0.032 * S);
    animGroup.add(splashMesh);
    splashGeo.dispose();

    const splashCapGeo = makeRoundedBox(L.basinW - 0.044 * S, 0.018 * S, 0.072 * S, 0.006 * S, 1, 2.5);
    const splashCap = makeMesh('fountain_splashback_cap', splashCapGeo, matTrim);
    splashCap.position.set(0, L.rimY + L.splashH - 0.010 * S, L.basinCenterZ - L.basinD * 0.5 + 0.032 * S);
    animGroup.add(splashCap);
    splashCapGeo.dispose();

    topStackY = L.rimY + L.splashH;
    topStackZ = L.basinCenterZ - L.basinD * 0.5 + 0.032 * S;
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('cup_slot', animGroup, [0, cupSlotY, cupSlotZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [-0.036 * S, L.rearDoorY, -L.pedD * 0.5 + 0.024 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_fountain_main',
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