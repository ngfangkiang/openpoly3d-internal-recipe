// Asset: card_totem_base | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized multi-tier tabletop card totem pedestal with recessed card cradle, carved stone plinth, brass hardware, and rune core.
// Supports winged altar, single pedestal, and arcane brazier silhouettes plus toggleable mana pylons and night emissives.

export const meta = {
  id: 'card_totem_base',
  name: 'Card Totem Base',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'card_display_slot', 'arcane_pedestal', 'customizable_colorway'],
  sceneTags: ['totem', 'card', 'pedestal', 'altar', 'tabletop', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary recessed upright slot inside the cradle for a 3D card slate or totem topper',
    top_stack: 'Top center rim of the totem cradle for stacking relics or secondary props',
    vfx_emitter: 'Front arcane energy core anchor for aura or activation particle effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'sandstone_jade', 'royal_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    tierStyle: {
      type: 'select',
      group: 'structure',
      default: 'winged_altar',
      options: ['single_pedestal', 'winged_altar', 'arcane_brazier']
    },
    hasSidePylons: {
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
      label: 'Obsidian Winged Totem',
      values: { colorway: 'obsidian_gold', accentColor: '', baseWidth: 0.72, tierStyle: 'winged_altar', hasSidePylons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Timber Plinth',
      values: { colorway: 'royal_timber', accentColor: '', baseWidth: 0.56, tierStyle: 'single_pedestal', hasSidePylons: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Jade Brazier Base',
      values: { colorway: 'sandstone_jade', accentColor: '', baseWidth: 0.92, tierStyle: 'arcane_brazier', hasSidePylons: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Awakened Rune Totem',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', baseWidth: 0.76, tierStyle: 'winged_altar', hasSidePylons: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Timber Brazier Altar',
      values: { colorway: 'royal_timber', accentColor: '#FF9E2C', baseWidth: 0.84, tierStyle: 'arcane_brazier', hasSidePylons: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'totem_card_slate',
    'arcane_rune_pedestal',
    'mana_crystal_shard',
    'deck_altar_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'sandstone_jade', 'royal_timber'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseWidth = clamp(options.baseWidth, 0.56, 0.92, 0.72);
  const tierStyle = pick(options.tierStyle, ['single_pedestal', 'winged_altar', 'arcane_brazier'], 'winged_altar');
  const hasSidePylons = options.hasSidePylons !== undefined ? Boolean(options.hasSidePylons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseWidth, tierStyle, hasSidePylons, nightMode, scale: scaleVal
  });

  const profile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_gold:  { stone: '#4B5260', body: '#373D49', velvet: '#5E2334', brass: '#D8A84E', iron: '#2A303B', gem: '#00E5FF' },
    sandstone_jade: { stone: '#B9A482', body: '#8D7B5E', velvet: '#205B4B', brass: '#C99B44', iron: '#4B443B', gem: '#38E8A5' },
    royal_timber:   { stone: '#707884', body: '#7C4F2B', velvet: '#6D2430', brass: '#DFAC4A', iron: '#383E48', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plinthW = baseWidth * S;
  const rPlinthLower = plinthW * 0.52;
  const plinthLowerH = 0.085 * S;
  const rPlinthUpper = rPlinthLower * 0.80;
  const plinthUpperH = 0.068 * S;
  const plinthTopY = plinthLowerH + plinthUpperH - 0.010 * S;

  const colW = plinthW * 0.62;
  const colD = plinthW * 0.48;
  const colH = 0.255 * S;
  const colBotY = plinthTopY - 0.014 * S;
  const colTopY = colBotY + colH;

  const collarH = 0.036 * S;
  const cradleW = plinthW * 0.78;
  const cradleD = plinthW * 0.34;
  const cradleH = 0.115 * S;
  const cradleBorder = 0.042 * S;
  const cradleRecess = 0.072 * S;
  const cradleBotY = colTopY + collarH - 0.018 * S;
  const cradleTopY = cradleBotY + cradleH;
  const slotFloorY = cradleTopY - cradleRecess;

  const coreY = colBotY + colH * 0.54;
  const coreZ = colD * 0.5 + 0.026 * S;

  const L = strictLayout({
    S, plinthW, rPlinthLower, plinthLowerH, rPlinthUpper, plinthUpperH, plinthTopY,
    colW, colD, colH, colBotY, colTopY,
    collarH, cradleW, cradleD, cradleH, cradleBorder, cradleRecess, cradleBotY, cradleTopY, slotFloorY,
    coreY, coreZ
  });

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: profile.weatheringPreset
  });
  const matBody = makeMat('mat_totem_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.04,
    microKind: colorway === 'royal_timber' ? 'wood' : 'stone',
    weathering: profile.weatheringPreset
  });
  const matVelvet = makeMat('mat_totem_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_totem_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGem = makeMat('mat_totem_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_body) matByName.mat_totem_body.color.set(p.body);
    if (matByName.mat_totem_velvet) matByName.mat_totem_velvet.color.set(p.velvet);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_gem) {
      matByName.mat_totem_gem.color.set(gHex);
      setDayEmissive(matByName.mat_totem_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_totem_gem, gHex, 1.4);
    }
  });

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthLower, 0],
    [L.rPlinthLower, L.plinthLowerH * 0.68],
    [L.rPlinthLower * 0.90, L.plinthLowerH],
    [0, L.plinthLowerH]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('totem_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthUpper, 0],
    [L.rPlinthUpper, L.plinthUpperH * 0.72],
    [L.rPlinthUpper * 0.88, L.plinthUpperH],
    [0, L.plinthUpperH]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('totem_plinth_upper', plinthUpperGeo, matIron));
  plinthUpper.position.set(0, L.plinthLowerH - 0.010 * S, 0);
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthUpper * 0.96, 0],
    [L.rPlinthUpper * 0.98, 0.016 * S],
    [L.rPlinthUpper * 0.93, 0.024 * S],
    [0, 0.024 * S]
  ], 8)));
  const trimBand = makeMesh('totem_plinth_brass_ring', trimBandGeo, matBrass);
  trimBand.position.set(0, L.plinthTopY - 0.016 * S, 0);
  trimBand.rotation.y = Math.PI / 8;
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const columnGeo = makeRoundedBox(L.colW, L.colH, L.colD, 0.022 * S, {
    segments: 2,
    smoothness: profile.smoothness,
    taper: 0.86,
    taperAnchor: 'bottom'
  });
  const columnMesh = markNamedPart(makeMesh('totem_column_body', columnGeo, matBody));
  columnMesh.position.set(0, L.colBotY + L.colH * 0.5, 0);
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW * 0.90, L.collarH, L.cradleD * 0.96, 0.012 * S, {
    segments: 2,
    smoothness: 2.35
  }));
  const collarMesh = markNamedPart(makeMesh('totem_cradle_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.colTopY - 0.010 * S + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const cradleGeo = makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, L.cradleBorder, L.cradleRecess, 0.014 * S, {
    upAxis: '+y'
  });
  const cradleMesh = markNamedPart(makeMesh('totem_card_cradle', cradleGeo, matBody));
  cradleMesh.position.set(0, L.cradleBotY + L.cradleH * 0.5, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const slotInnerW = L.cradleW - L.cradleBorder * 2.18;
  const slotInnerD = L.cradleD - L.cradleBorder * 2.18;
  const velvetGeo = makeRoundedBox(slotInnerW, 0.018 * S, slotInnerD, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const velvetBed = markNamedPart(makeMesh('totem_slot_bed', velvetGeo, matVelvet));
  velvetBed.position.set(0, L.slotFloorY + 0.008 * S, 0);
  animGroup.add(velvetBed);
  velvetGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(slotInnerW * 0.94, 0.044 * S, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
  const railZ = Math.max(0.028 * S, slotInnerD * 0.5 - 0.014 * S);
  for (const [rTag, sz] of [['f', 1], ['b', -1]]) {
    const rail = makeMesh(`totem_guide_rail_${rTag}`, railGeo, matBrass);
    rail.position.set(0, L.slotFloorY + 0.032 * S, sz * railZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, 0],
    [0.056 * S, 0],
    [0.044 * S, L.colH * 0.36],
    [0.026 * S, L.colH * 0.88],
    [-0.022 * S, L.colH * 0.96]
  ], 0.040 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.054 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  let bIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      bIdx += 1;
      const bx = sx * (L.colW * 0.44);
      const bz = sz * (L.colD * 0.44);
      const buttress = makeMesh(`totem_buttress_${bIdx}`, buttressGeo, matIron);
      buttress.position.set(bx, L.colBotY + 0.004 * S, bz);
      buttress.rotation.y = Math.atan2(-sz, sx);
      animGroup.add(buttress);

      const clasp = makeMesh(`totem_clasp_${bIdx}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.cradleW * 0.5 - 0.018 * S), L.cradleBotY + L.cradleH * 0.52, sz * (L.cradleD * 0.5 - 0.018 * S));
      animGroup.add(clasp);

      const rivet = makeMesh(`totem_rivet_${bIdx}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.cradleW * 0.5 - 0.014 * S), L.cradleTopY - 0.018 * S, sz * (L.cradleD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }
  }
  buttressGeo.dispose();
  claspGeo.dispose();
  rivetGeo.dispose();

  const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW * 0.56, 0.014 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const runeBar = makeMesh(`totem_rune_bar_${tag}`, runeBarGeo, matGem, false);
    runeBar.position.set(0, L.cradleBotY + L.cradleH * 0.56, sz * (L.cradleD * 0.5 + 0.003 * S));
    animGroup.add(runeBar);
  }
  runeBarGeo.dispose();

  const frontShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.088 * S, 0.072 * S],
    [0.088 * S, 0.072 * S],
    [0.074 * S, -0.048 * S],
    [0, -0.092 * S],
    [-0.074 * S, -0.048 * S]
  ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const frontCrest = markNamedPart(makeMesh('totem_front_crest', frontShieldGeo, matBrass));
  frontCrest.position.set(0, L.coreY, L.colD * 0.5 + 0.005 * S);
  animGroup.add(frontCrest);

  const rearPlate = markNamedPart(makeMesh('totem_rear_plate', frontShieldGeo, matIron));
  rearPlate.position.set(0, L.coreY, -(L.colD * 0.5 + 0.005 * S));
  rearPlate.rotation.y = Math.PI;
  animGroup.add(rearPlate);
  frontShieldGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.12);
    ctx2d.lineTo(w * 0.84, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.88);
    ctx2d.lineTo(w * 0.16, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: false });

  mountSurfaceDecal('totem_rear_sigil_decal', rearPlate, matRuneDecal, [0.115 * S, 0.115 * S], {
    face: '-z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.8 }
  }));
  const rGem = 0.036 * S;
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  const coreGem = markNamedPart(makeMesh('totem_core_gem', coreGemGeo, matGem, false));
  coreGem.scale.set(0.86, 1.24, 0.72);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const coreBezelGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 16);
  const coreBezel = makeMesh('totem_core_bezel', coreBezelGeo, matIron);
  coreBezel.position.set(0, L.coreY, L.colD * 0.5 + 0.020 * S);
  animGroup.add(coreBezel);
  coreBezelGeo.dispose();

  if (tierStyle === 'winged_altar') {
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.026 * S],
      [0.105 * S, -0.012 * S],
      [0.145 * S, 0.095 * S],
      [0.088 * S, 0.132 * S],
      [0.024 * S, 0.068 * S],
      [0, 0.062 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const wing = markNamedPart(makeMesh(`totem_wing_${side}`, wingGeo, matBrass));
      wing.position.set(sx * (L.cradleW * 0.5 - 0.018 * S), L.cradleBotY + 0.028 * S, 0);
      if (sx < 0) wing.rotation.y = Math.PI;
      animGroup.add(wing);
    }
    wingGeo.dispose();
  } else if (tierStyle === 'arcane_brazier') {
    const rBrazier = 0.046 * S;
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rBrazier * 0.55, 0],
      [rBrazier * 0.42, 0.032 * S],
      [rBrazier * 0.96, 0.072 * S],
      [rBrazier, 0.092 * S],
      [rBrazier * 0.72, 0.092 * S],
      [rBrazier * 0.60, 0.064 * S],
      [0, 0.064 * S]
    ], 10));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * (L.rPlinthUpper * 0.66);
      const bz = L.rPlinthUpper * 0.44;
      const brazier = markNamedPart(makeMesh(`totem_brazier_${side}`, brazierGeo, matBrass));
      brazier.position.set(bx, L.plinthTopY - 0.008 * S, bz);
      animGroup.add(brazier);

      const ember = makeMesh(`totem_ember_${side}`, emberGeo, matGem, false);
      ember.position.set(bx, L.plinthTopY + 0.076 * S, bz);
      ember.scale.set(0.95, 1.35, 0.95);
      animGroup.add(ember);
    }
    brazierGeo.dispose();
    emberGeo.dispose();
  }

  if (hasSidePylons) {
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.042 * S, 0.026 * S],
      [0.036 * S, 0.105 * S],
      [0.046 * S, 0.125 * S],
      [0, 0.125 * S]
    ], 8));
    const pylonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * (L.colW * 0.5 + 0.105 * S);
      const py = L.colBotY + 0.088 * S;
      const pylon = markNamedPart(makeMesh(`totem_pylon_${side}`, pylonBodyGeo, matIron));
      pylon.position.set(px, py, 0);
      animGroup.add(pylon);

      const pGem = makeMesh(`totem_pylon_gem_${side}`, pylonGemGeo, matGem, false);
      pGem.position.set(px, py + 0.155 * S, 0);
      pGem.scale.set(0.82, 1.48, 0.82);
      animGroup.add(pGem);

      makeStrutBetween(
        `totem_pylon_arm_${side}`,
        [sx * (L.colW * 0.44), L.colBotY + 0.068 * S, 0],
        [px, py + 0.045 * S, 0],
        [0.022 * S, 0.018 * S],
        matBrass,
        { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }
    pylonBodyGeo.dispose();
    pylonGemGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.slotFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('top_stack', animGroup, [0, L.cradleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([columnMesh, cradleMesh], {
    name: 'col_totem_cradle',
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