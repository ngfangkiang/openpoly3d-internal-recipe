// Asset: wool_wheel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan Wool Spinning Wheel with spoked flywheel, flyer bobbin, distaff roving, foot treadle & optional yarn basket.

export const meta = {
  id: 'wool_wheel',
  name: 'Artisan Wool Spinning Wheel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'animated_rotor', 'customizable_colorway'],
  sceneTags: ['crafting', 'wool', 'spinning_wheel', 'textile', 'artisan', 'cozy', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Spindle bobbin mount for freshly spun yarn spools or enchanted thread pickups',
    slot_2: 'Side workstation slot for raw fleece bundles, shears, or dye flasks',
    top_stack: 'Bench deck perch for small crafting tools, scissors, or artisan candle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_maple',
      options: ['warm_maple', 'walnut_guild', 'nordic_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasWoolBasket: {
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
      label: 'Cottage Maple Wheel',
      values: { colorway: 'warm_maple', accentColor: '', wheelRadius: 0.34, spokeCount: 8, hasWoolBasket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Traveler Compact Wheel',
      values: { colorway: 'nordic_birch', accentColor: '', wheelRadius: 0.26, spokeCount: 6, hasWoolBasket: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Weaver Guild Wheel',
      values: { colorway: 'walnut_guild', accentColor: '#C93B4B', wheelRadius: 0.42, spokeCount: 12, hasWoolBasket: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Wheel',
      values: { colorway: 'walnut_guild', accentColor: '#FF9E2C', wheelRadius: 0.36, spokeCount: 10, hasWoolBasket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Studio Wheel',
      values: { colorway: 'nordic_birch', accentColor: '#2F6FD6', wheelRadius: 0.38, spokeCount: 10, hasWoolBasket: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_weaving_loom',
    'dyed_yarn_basket',
    'wool_carding_table',
    'shearing_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_maple', 'walnut_guild', 'nordic_birch'], 'warm_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.26, 0.42, 0.34);
  const spokeCount = clampInt(options.spokeCount, 6, 12, 8);
  const hasWoolBasket = options.hasWoolBasket !== undefined ? Boolean(options.hasWoolBasket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasWoolBasket, nightMode, scale: scaleVal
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
    warm_maple:   { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', iron: '#3A414A', leather: '#5A3A22', wool: '#F6EFE2', dye: '#C93B4B', dyeAlt: '#3B8C5A', wicker: '#B68952', glow: '#FF9E2C' },
    walnut_guild: { wood: '#6B442A', woodDark: '#472B19', brass: '#E2B254', iron: '#2F3540', leather: '#462A18', wool: '#F2E7D3', dye: '#2F6FD6', dyeAlt: '#D4A24C', wicker: '#9B7141', glow: '#FF9E2C' },
    nordic_birch: { wood: '#C59F72', woodDark: '#8F6A42', brass: '#C8A55C', iron: '#48515C', leather: '#6B482C', wool: '#FAF6EE', dye: '#3B8C5A', dyeAlt: '#2F6FD6', wicker: '#C8A46E', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_maple;
  const dyeHex = resolveHex(accentColor, pal.dye);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const benchW = Math.max(0.88 * S, rWheel * 2.15 + 0.28 * S);
  const benchD = 0.28 * S;
  const benchThick = 0.052 * S;
  const benchY = 0.46 * S;
  const benchTopY = benchY + benchThick * 0.5;
  const benchBotY = benchY - benchThick * 0.5;
  const wheelX = benchW * 0.20;
  const wheelY = benchTopY + rWheel + 0.075 * S;
  const wheelZ = -0.025 * S;
  const uprightHalfZ = 0.088 * S;
  const spindleX = -benchW * 0.28;
  const spindleY = benchTopY + 0.20 * S;
  const whorlZ = wheelZ;
  const rWhorl = 0.048 * S;
  const bobbinZ = 0.044 * S;
  const distaffX = -benchW * 0.43;
  const distaffZ = -0.055 * S;
  const distaffH = 0.72 * S;
  const treadleX = wheelX * 0.35;
  const treadleY = 0.105 * S;
  const treadleZ = -0.02 * S;
  const legTopX = benchW * 0.38;
  const legTopZ = benchD * 0.32;
  const legBotX = benchW * 0.44;
  const legBotZ = 0.23 * S;
  const basketX = -benchW * 0.62;
  const basketZ = 0.08 * S;
  const rBasket = 0.145 * S;

  const L = strictLayout({
    S, rWheel, benchW, benchD, benchThick, benchY, benchTopY, benchBotY,
    wheelX, wheelY, wheelZ, uprightHalfZ, spindleX, spindleY, whorlZ, rWhorl, bobbinZ,
    distaffX, distaffZ, distaffH, treadleX, treadleY, treadleZ,
    legTopX, legTopZ, legBotX, legBotZ, basketX, basketZ, rBasket,
    spokeCount, hasWoolBasket
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
  const matWoodDark = makeMat('mat_wheel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matLeather = makeMat('mat_wheel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather' });
  const matWoolRaw = makeMat('mat_wool_raw', 'cloth_accent', { color: pal.wool, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
  const matYarnDye = makeMat('mat_yarn_dye', 'cloth_accent', { color: dyeHex, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
  const matYarnAlt = makeMat('mat_yarn_alt', 'cloth_accent', { color: pal.dyeAlt, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', { color: pal.wicker, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket' });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF4DC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_maple;
    const dHex = rHex(applied.accentColor, p.dye);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_wood_dark) matByName.mat_wheel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_leather) matByName.mat_wheel_leather.color.set(p.leather);
    if (matByName.mat_wool_raw) matByName.mat_wool_raw.color.set(p.wool);
    if (matByName.mat_yarn_dye) matByName.mat_yarn_dye.color.set(dHex);
    if (matByName.mat_yarn_alt) matByName.mat_yarn_alt.color.set(p.dyeAlt);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  const frameGroup = makeGroup('wheel_frame_group');
  animGroup.add(frameGroup);

  // 1. Primary Sculpted Hardwood Bench Table
  const benchGeo = makeRoundedBox(L.benchW, L.benchThick, L.benchD, 0.016 * S, 2, smoothVal, 0.96);
  const benchMesh = markNamedPart(makeMesh('bench_deck', benchGeo, matWood));
  benchMesh.position.set(0, L.benchY, 0);
  frameGroup.add(benchMesh);
  benchGeo.dispose();

  const apronGeo = makeRoundedBox(L.benchW * 0.86, 0.036 * S, L.benchD * 0.72, 0.008 * S, 1, 2.4);
  const apronMesh = makeMesh('bench_apron', apronGeo, matWoodDark);
  apronMesh.position.set(0, L.benchBotY - 0.012 * S, 0);
  frameGroup.add(apronMesh);
  apronGeo.dispose();

  // Maker's guild plaque decal on front +Z edge of bench
  const matPlaque = makeCanvasDecal('mat_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2716';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D694';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WOOL GUILD', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('bench_guild_plaque', benchMesh, matPlaque, [0.22 * S, 0.038 * S], {
    face: '+z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  // 2. Four Splayed Turned Legs, Brass Foot Ferrules & Stretchers
  const footFerruleGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.014 * S], [0.023 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(12, 8));
  const legCorners = [
    ['fl', -1, 1], ['bl', -1, -1], ['fr', 1, 1], ['br', 1, -1]
  ];
  for (const [tag, sx, sz] of legCorners) {
    const pTop = [sx * L.legTopX, L.benchBotY + 0.014 * S, sz * L.legTopZ];
    const pBot = [sx * L.legBotX, 0.018 * S, sz * L.legBotZ];
    const legMesh = makeStrutBetween(`bench_leg_${tag}`, pBot, pTop, [0.021 * S, 0.028 * S], matWoodDark, {
      embedA: 0.012 * S, embedB: 0.018 * S, radialSeg: lodSeg(10, 6), parent: frameGroup
    });
    legMesh.rotation.z += (rand() - 0.5) * 0.015;

    const collarY = 0.24 * S;
    const collarT = (collarY - pBot[1]) / (pTop[1] - pBot[1]);
    const bead = makeMesh(`leg_bead_${tag}`, new THREE.TorusGeometry(0.027 * S, 0.007 * S, 6, lodSeg(12, 8)), matBrass);
    bead.rotation.x = Math.PI / 2;
    bead.position.set(
      pBot[0] + (pTop[0] - pBot[0]) * collarT,
      collarY,
      pBot[2] + (pTop[2] - pBot[2]) * collarT
    );
    frameGroup.add(bead);

    const ferrule = makeMesh(`leg_ferrule_${tag}`, footFerruleGeo, matBrass);
    ferrule.position.set(sx * L.legBotX, 0, sz * L.legBotZ);
    frameGroup.add(ferrule);
  }
  footFerruleGeo.dispose();

  // Side & rear stretcher bars connecting the legs
  const stretcherY = 0.125 * S;
  const stT = (stretcherY - 0.018 * S) / (L.benchBotY - 0.004 * S);
  const stX = L.legBotX + (L.legTopX - L.legBotX) * stT;
  const stZ = L.legBotZ + (L.legTopZ - L.legBotZ) * stT;
  makeStrutBetween('stretcher_left', [-stX, stretcherY, -stZ], [-stX, stretcherY, stZ], 0.015 * S, matWood, { embed: 0.016 * S, radialSeg: 8, parent: frameGroup });
  makeStrutBetween('stretcher_right', [stX, stretcherY, -stZ], [stX, stretcherY, stZ], 0.015 * S, matWood, { embed: 0.016 * S, radialSeg: 8, parent: frameGroup });
  makeStrutBetween('stretcher_rear', [-stX, stretcherY + 0.025 * S, -stZ], [stX, stretcherY + 0.025 * S, -stZ], 0.016 * S, matWood, { embed: 0.016 * S, radialSeg: 8, parent: frameGroup });

  // 3. Foot Treadle (Mandatory hinge_mechanism lever_pivot) & Footman Rod
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.treadleX, L.treadleY, L.treadleZ], {
    role: 'treadle_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] }
  }));

  const treadleBar = makeStrutBetween('treadle_axle_bar', [-0.14 * S, 0, 0], [0.14 * S, 0, 0], 0.012 * S, matIron, {
    embed: 0.01 * S, radialSeg: 8, parent: leverPivot
  });
  treadleBar.position.y = 0;

  const pedalGeo = makeRoundedBox(0.15 * S, 0.024 * S, 0.30 * S, 0.008 * S, 1, 2.3, 0.92);
  const pedalMesh = markNamedPart(makeMesh('treadle_pedal', pedalGeo, matWood));
  pedalMesh.position.set(0, 0.006 * S, 0.13 * S);
  leverPivot.add(pedalMesh);
  pedalGeo.dispose();

  const strapGeo = makeTaperedTube([
    [-0.068 * S, 0.014 * S, 0.19 * S],
    [-0.042 * S, 0.046 * S, 0.19 * S],
    [0.042 * S, 0.046 * S, 0.19 * S],
    [0.068 * S, 0.014 * S, 0.19 * S]
  ], 0.009 * S, 12, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] });
  const toeStrap = makeMesh('treadle_toe_strap', strapGeo, matLeather);
  leverPivot.add(toeStrap);
  strapGeo.dispose();

  // Footman connecting rod linking treadle rear-right to flywheel crank clearance
  const footmanZ = L.wheelZ + 0.070 * S;
  makeStrutBetween(
    'footman_rod',
    [L.treadleX + 0.065 * S, L.treadleY + 0.018 * S, footmanZ],
    [L.wheelX, L.wheelY - 0.036 * S, footmanZ],
    0.011 * S, matWoodDark, { embed: 0.014 * S, radialSeg: 8, parent: frameGroup }
  );

  // 4. Twin Turned Flywheel Uprights & Brass Bearings
  const uprightH = (L.wheelY + 0.055 * S) - (L.benchTopY - 0.015 * S);
  const uprightGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.028 * S, 0.04 * S], [0.020 * S, 0.09 * S],
    [0.026 * S, uprightH * 0.48], [0.019 * S, uprightH * 0.72],
    [0.027 * S, uprightH * 0.86], [0.024 * S, uprightH * 0.94],
    [0.014 * S, uprightH * 0.98], [0, uprightH]
  ], lodSeg(14, 8));
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.046 * S, 0.032 * S, 0.008 * S, 1, 2.5));

  for (const [uTag, uz] of [['front', L.wheelZ + L.uprightHalfZ], ['back', L.wheelZ - L.uprightHalfZ]]) {
    const up = markNamedPart(makeMesh(`wheel_upright_${uTag}`, uprightGeo, matWood));
    up.position.set(L.wheelX, L.benchTopY - 0.015 * S, uz);
    frameGroup.add(up);

    const bearing = makeMesh(`wheel_bearing_${uTag}`, bearingGeo, matBrass);
    bearing.position.set(L.wheelX, L.wheelY, uz);
    frameGroup.add(bearing);
  }
  uprightGeo.dispose();
  bearingGeo.dispose();

  // 5. Big Spoked Flywheel (Autonomous Rotary Extension: rotor_pivot, centered strictly at local [0,0,0])
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelX, L.wheelY, L.wheelZ], {
    role: 'flywheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 32, spinAxis: 'z' }
  }));

  // Double-grooved wooden flywheel rim (Lathe around Y, rotated X=90deg to lie in XY plane)
  const rRimIn = L.rWheel - 0.048 * S;
  const rRimGroove = L.rWheel - 0.011 * S;
  const rimHalfZ = 0.022 * S;
  const rimGeo = makeLatheProfile([
    [rRimIn, -rimHalfZ],
    [L.rWheel, -rimHalfZ],
    [L.rWheel, -rimHalfZ * 0.45],
    [rRimGroove, 0],
    [L.rWheel, rimHalfZ * 0.45],
    [L.rWheel, rimHalfZ],
    [rRimIn, rimHalfZ],
    [rRimIn - 0.004 * S, rimHalfZ * 0.5],
    [rRimIn - 0.004 * S, -rimHalfZ * 0.5],
    [rRimIn, -rimHalfZ]
  ], lodSeg(36, 20));
  const rimMesh = markNamedPart(makeMesh('flywheel_rim', rimGeo, matWood));
  rimMesh.rotation.x = Math.PI / 2;
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  // Central turned wooden hub & iron axle bridging into both bearings
  const hubGeo = makeLatheProfile([
    [0, -0.072 * S], [0.036 * S, -0.072 * S], [0.056 * S, -0.042 * S],
    [0.062 * S, 0], [0.056 * S, 0.042 * S], [0.036 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(18, 10));
  const hubMesh = markNamedPart(makeMesh('flywheel_hub', hubGeo, matWoodDark));
  hubMesh.rotation.x = Math.PI / 2;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const axleMesh = makeStrutBetween('flywheel_axle', [0, 0, -L.uprightHalfZ - 0.014 * S], [0, 0, L.uprightHalfZ + 0.014 * S], 0.013 * S, matIron, {
    embed: 0.008 * S, radialSeg: 10, parent: rotorPivot
  });
  axleMesh.position.y = 0;

  // Brass hub cap rings on front & back faces
  for (const [hTag, hz] of [['front', 0.058 * S], ['back', -0.058 * S]]) {
    const capRing = makeMesh(`hub_brass_ring_${hTag}`, new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, lodSeg(16, 10)), matBrass);
    capRing.position.set(0, 0, hz);
    rotorPivot.add(capRing);
  }

  // Turned baluster spokes radiating cleanly in XY plane
  const spokeLen = (rRimIn + 0.014 * S) - 0.040 * S;
  const spokeGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, spokeLen * 0.16],
    [0.017 * S, spokeLen * 0.34], [0.010 * S, spokeLen * 0.56],
    [0.014 * S, spokeLen * 0.78], [0.011 * S, spokeLen], [0, spokeLen]
  ], lodSeg(10, 6));
  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const sp = makeMesh(`flywheel_spoke_${i + 1}`, spokeGeo, matWood);
    sp.position.set(Math.cos(ang) * 0.040 * S, Math.sin(ang) * 0.040 * S, 0);
    sp.rotation.z = ang - Math.PI / 2;
    rotorPivot.add(sp);
  }
  spokeGeo.dispose();

  // 4 decorative brass rim brackets with chunky rivets
  const rimClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.052 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const clampMesh = makeMesh(`rim_bracket_${i + 1}`, rimClampGeo, matBrass);
    const rMid = rRimIn + 0.022 * S;
    clampMesh.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
    clampMesh.rotation.z = ang - Math.PI / 2;
    rotorPivot.add(clampMesh);
  }
  rimClampGeo.dispose();

  // 6. Mother-of-All Block, Tension Screw & Maiden Uprights (-X side)
  const moaGeo = makeRoundedBox(0.11 * S, 0.048 * S, 0.24 * S, 0.010 * S, 1, 2.3);
  const moaMesh = markNamedPart(makeMesh('mother_of_all', moaGeo, matWoodDark));
  moaMesh.position.set(L.spindleX, L.benchTopY + 0.020 * S, 0.01 * S);
  frameGroup.add(moaMesh);
  moaGeo.dispose();

  const screwKnobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.065 * S], [0.032 * S, 0.075 * S],
    [0.034 * S, 0.105 * S], [0.020 * S, 0.120 * S], [0, 0.122 * S]
  ], lodSeg(12, 8));
  const screwKnob = makeMesh('tension_screw_knob', screwKnobGeo, matBrass);
  screwKnob.rotation.z = Math.PI / 2;
  screwKnob.position.set(L.spindleX - 0.045 * S, L.benchTopY + 0.022 * S, 0.01 * S);
  frameGroup.add(screwKnob);
  screwKnobGeo.dispose();

  const maidenH = (L.spindleY + 0.032 * S) - (L.benchTopY + 0.030 * S);
  const maidenGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.015 * S, maidenH * 0.45],
    [0.021 * S, maidenH * 0.78], [0.016 * S, maidenH * 0.94], [0, maidenH]
  ], lodSeg(10, 6));
  for (const [mTag, mz] of [['front', 0.115 * S], ['back', -0.095 * S]]) {
    const mPost = makeMesh(`maiden_post_${mTag}`, maidenGeo, matWood);
    mPost.position.set(L.spindleX, L.benchTopY + 0.030 * S, mz);
    frameGroup.add(mPost);

    const loop = makeMesh(`maiden_leather_loop_${mTag}`, new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 10), matLeather);
    loop.position.set(L.spindleX, L.spindleY, mz);
    frameGroup.add(loop);
  }
  maidenGeo.dispose();

  // 7. Flyer & Spun Wool Bobbin (Autonomous Rotary Extension: spindle_pivot)
  const spindlePivot = markNamedPart(mountPivotAtLocal('spindle_pivot', animGroup, [L.spindleX, L.spindleY, L.whorlZ], {
    role: 'spindle_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 128, spinAxis: 'z' }
  }));

  const bobbinRelZ = L.bobbinZ - L.whorlZ;
  makeStrutBetween('spindle_shaft', [0, 0, -0.085 * S], [0, 0, 0.155 * S], 0.008 * S, matIron, {
    embed: 0.006 * S, radialSeg: 8, parent: spindlePivot
  });

  // Drive whorl pulley aligned with wheelZ (local z = 0)
  const whorlGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWhorl, -0.014 * S], [L.rWhorl * 0.80, 0],
    [L.rWhorl, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(18, 10));
  const whorlMesh = markNamedPart(makeMesh('spindle_whorl', whorlGeo, matWoodDark));
  whorlMesh.rotation.x = Math.PI / 2;
  spindlePivot.add(whorlMesh);
  whorlGeo.dispose();

  // Plump spun wool yarn bobbin
  const bobbinYarnGeo = makeLatheProfile([
    [0, -0.044 * S], [0.022 * S, -0.044 * S], [0.046 * S, -0.026 * S],
    [0.052 * S, 0], [0.046 * S, 0.026 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(18, 10));
  const bobbinYarn = markNamedPart(makeMesh('bobbin_spun_wool', bobbinYarnGeo, matYarnDye));
  bobbinYarn.rotation.x = Math.PI / 2;
  bobbinYarn.position.set(0, 0, bobbinRelZ);
  spindlePivot.add(bobbinYarn);
  bobbinYarnGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.006 * S], [0.048 * S, -0.006 * S], [0.048 * S, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(16, 10));
  for (const [fTag, fz] of [['back', bobbinRelZ - 0.046 * S], ['front', bobbinRelZ + 0.046 * S]]) {
    const fl = makeMesh(`bobbin_flange_${fTag}`, flangeGeo, matWood);
    fl.rotation.x = Math.PI / 2;
    fl.position.set(0, 0, fz);
    spindlePivot.add(fl);
  }
  flangeGeo.dispose();

  // U-shaped wooden flyer arms arching around the bobbin
  const flyerGeo = makeTaperedTube([
    [0, -0.068 * S, bobbinRelZ - 0.052 * S],
    [0, -0.072 * S, bobbinRelZ + 0.045 * S],
    [0, -0.042 * S, bobbinRelZ + 0.072 * S],
    [0, 0.0, bobbinRelZ + 0.078 * S],
    [0, 0.042 * S, bobbinRelZ + 0.072 * S],
    [0, 0.072 * S, bobbinRelZ + 0.045 * S],
    [0, 0.068 * S, bobbinRelZ - 0.052 * S]
  ], 0.009 * S, 18, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [1, 0, 0] });
  const flyerMesh = markNamedPart(makeMesh('spindle_flyer_arms', flyerGeo, matWoodDark));
  spindlePivot.add(flyerMesh);
  flyerGeo.dispose();

  // 8. Continuous Analytical Drive Band (Connecting Big Flywheel Groove to Whorl Groove)
  const dxBelt = L.wheelX - L.spindleX;
  const dyBelt = L.wheelY - L.spindleY;
  const distBelt = Math.hypot(dxBelt, dyBelt);
  const baseAng = Math.atan2(dyBelt, dxBelt);
  const rBeltW = L.rWheel - 0.006 * S;
  const rBeltS = L.rWhorl * 0.88;
  const alphaBelt = Math.acos(clamp((rBeltW - rBeltS) / distBelt, -0.95, 0.95, 0.5));
  const beltPts = [];
  const arcSteps = 10;
  for (let i = 0; i <= arcSteps; i++) {
    const a = (baseAng - alphaBelt) + (i / arcSteps) * (2 * alphaBelt);
    beltPts.push([L.wheelX + Math.cos(a) * rBeltW, L.wheelY + Math.sin(a) * rBeltW, L.wheelZ]);
  }
  for (let i = 0; i <= 6; i++) {
    const a = (baseAng + alphaBelt) + (i / 6) * (Math.PI * 2 - 2 * alphaBelt);
    beltPts.push([L.spindleX + Math.cos(a) * rBeltS, L.spindleY + Math.sin(a) * rBeltS, L.wheelZ]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.0055 * S, lodSeg(36, 20), 6, { closed: true, normalHint: [0, 0, 1] });
  const driveBelt = markNamedPart(makeMesh('drive_cord_belt', beltGeo, matLeather));
  frameGroup.add(driveBelt);
  beltGeo.dispose();

  // 9. Distaff Pole, Fluffy Raw Wool Roving & Cozy Hanging Brass Lantern
  const distaffTopX = L.distaffX - 0.055 * S;
  const distaffTopY = L.benchTopY + L.distaffH;
  makeStrutBetween(
    'distaff_pole',
    [L.distaffX, L.benchTopY - 0.015 * S, L.distaffZ],
    [distaffTopX, distaffTopY, L.distaffZ],
    [0.018 * S, 0.012 * S], matWood, { embedA: 0.015 * S, embedB: 0.008 * S, radialSeg: 10, parent: frameGroup }
  );

  const distaffFinialGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.012 * S], [0.022 * S, 0.032 * S], [0.010 * S, 0.058 * S], [0, 0.068 * S]
  ], lodSeg(10, 6));
  const distaffFinial = makeMesh('distaff_finial', distaffFinialGeo, matBrass);
  distaffFinial.position.set(distaffTopX, distaffTopY - 0.008 * S, L.distaffZ);
  frameGroup.add(distaffFinial);
  distaffFinialGeo.dispose();

  // Sculpted fluffy raw wool roving cloud wrapped around upper distaff
  const woolCloudY = L.benchTopY + L.distaffH * 0.72;
  const woolCloudX = L.distaffX - 0.040 * S;
  const woolMainGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 0.85, scaleY: 1.65, scaleZ: 0.88, seed: 19
  });
  const woolCloud = markNamedPart(makeMesh('distaff_wool_roving', woolMainGeo, matWoolRaw));
  woolCloud.position.set(woolCloudX, woolCloudY, L.distaffZ);
  woolCloud.rotation.z = 0.08;
  frameGroup.add(woolCloud);
  woolMainGeo.dispose();

  // Dyed ribbon cinching the raw wool roving
  const ribbonRing = makeMesh('distaff_wool_ribbon', new THREE.TorusGeometry(0.066 * S, 0.011 * S, 8, lodSeg(16, 10)), matYarnDye);
  ribbonRing.rotation.x = Math.PI / 2 + 0.12;
  ribbonRing.position.set(woolCloudX, woolCloudY - 0.025 * S, L.distaffZ);
  frameGroup.add(ribbonRing);

  // Flowing wool thread strand feeding from distaff down to the flyer orifice
  const threadGeo = makeTaperedTube([
    [woolCloudX + 0.02 * S, woolCloudY - 0.09 * S, L.distaffZ + 0.04 * S],
    [woolCloudX + 0.06 * S, woolCloudY - 0.20 * S, L.distaffZ + 0.11 * S],
    [L.spindleX - 0.02 * S, L.spindleY + 0.07 * S, L.bobbinZ + 0.08 * S],
    [L.spindleX, L.spindleY, L.bobbinZ + 0.076 * S]
  ], [0.014 * S, 0.008 * S, 0.005 * S, 0.0035 * S], 18, 6);
  const woolThread = makeMesh('wool_feed_strand', threadGeo, matWoolRaw);
  frameGroup.add(woolThread);
  threadGeo.dispose();

  // Hanging brass workshop lantern on distaff side hook (Night/State affordance)
  const hookBase = [L.distaffX - 0.048 * S, distaffTopY - 0.05 * S, L.distaffZ];
  const lanternX = hookBase[0] - 0.13 * S;
  const lanternTopY = hookBase[1] - 0.025 * S;
  const lanternZ = L.distaffZ + 0.065 * S;
  const hookGeo = makeTaperedTube([
    hookBase,
    [hookBase[0] - 0.07 * S, hookBase[1] + 0.032 * S, L.distaffZ + 0.03 * S],
    [lanternX, hookBase[1] + 0.012 * S, lanternZ],
    [lanternX, lanternTopY, lanternZ]
  ], 0.0065 * S, 14, 6);
  const lanternHook = makeMesh('lantern_iron_hook', hookGeo, matIron);
  frameGroup.add(lanternHook);
  hookGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.042 * S, 0.018 * S], [0.022 * S, 0.038 * S], [0, 0.044 * S]
  ], lodSeg(12, 8));
  const lanternCap = markNamedPart(makeMesh('workshop_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.042 * S, lanternZ);
  frameGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.040 * S, 0.040 * S], [0.034 * S, 0.082 * S], [0, 0.082 * S]
  ], lodSeg(12, 8));
  const lanternGlass = makeMesh('workshop_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.122 * S, lanternZ);
  frameGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.55, seed: 3 });
  const lanternCore = makeMesh('workshop_lantern_flame', lanternCoreGeo, matLanternGlow, false);
  lanternCore.position.set(lanternX, lanternTopY - 0.086 * S, lanternZ);
  frameGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.040 * S, 0.014 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  const lanternBase = makeMesh('workshop_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.142 * S, lanternZ);
  frameGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // 10. Optional Woven Wool & Yarn Basket (hasWoolBasket structure knob)
  let basketGroup = null;
  if (L.hasWoolBasket) {
    basketGroup = makeGroup('wool_basket_group');
    basketGroup.position.set(L.basketX, 0, L.basketZ);
    animGroup.add(basketGroup);

    const bH = 0.21 * S;
    const basketGeo = makeLatheProfile([
      [0, 0], [L.rBasket * 0.78, 0], [L.rBasket * 0.94, bH * 0.45],
      [L.rBasket, bH], [L.rBasket * 0.88, bH], [L.rBasket * 0.82, bH * 0.42],
      [L.rBasket * 0.68, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(18, 12));
    const basketMesh = markNamedPart(makeMesh('wool_wicker_basket', basketGeo, matWicker));
    basketGroup.add(basketMesh);
    basketGeo.dispose();

    const basketRim = makeMesh('wool_basket_rim', new THREE.TorusGeometry(L.rBasket * 0.96, 0.014 * S, 8, lodSeg(18, 12)), matWicker);
    basketRim.rotation.x = Math.PI / 2;
    basketRim.position.set(0, bH, 0);
    basketGroup.add(basketRim);

    const yarnSpecs = [
      ['cream', -0.038 * S, bH * 0.82, 0.034 * S, 0.064 * S, matWoolRaw, 11],
      ['dyed', 0.044 * S, bH * 0.88, -0.022 * S, 0.068 * S, matYarnDye, 23],
      ['alt', -0.012 * S, bH * 1.12, -0.018 * S, 0.056 * S, matYarnAlt, 37]
    ];
    for (const [yTag, yx, yy, yz, yRad, yMat, ySeed] of yarnSpecs) {
      const yGeo = makeSmoothBlob(yRad, { wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.8, seed: ySeed });
      const yBall = makeMesh(`basket_yarn_ball_${yTag}`, yGeo, yMat);
      yBall.position.set(yx, yy, yz);
      basketGroup.add(yBall);
      yGeo.dispose();
    }

    // Brass-handled wool shears tucked cleanly against the basket interior
    makeStrutBetween('shears_blade_a', [0.06 * S, bH * 0.45, 0.04 * S], [0.095 * S, bH + 0.075 * S, 0.075 * S], 0.007 * S, matIron, { embed: 0.006 * S, radialSeg: 6, parent: basketGroup });
    const shearsLoop = makeMesh('shears_handle_loop', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12), matBrass);
    shearsLoop.position.set(0.102 * S, bH + 0.090 * S, 0.082 * S);
    shearsLoop.rotation.set(0.3, 0.4, -0.2);
    basketGroup.add(shearsLoop);
  }

  // 11. Sockets & Analytical Colliders
  addSocket('slot_1', spindlePivot, [0, 0.058 * S, bobbinRelZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.hasWoolBasket ? L.basketX : L.distaffX, L.hasWoolBasket ? 0.25 * S : L.benchTopY + 0.01 * S, L.hasWoolBasket ? L.basketZ : 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [-0.04 * S, L.benchTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([frameGroup, rotorPivot, spindlePivot, leverPivot], {
    name: 'col_wool_wheel_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (basketGroup) {
    addAutoCollider(basketGroup, {
      name: 'col_wool_basket',
      type: 'capsule',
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