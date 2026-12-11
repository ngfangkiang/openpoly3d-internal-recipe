// Asset: sliding_monolith_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide + core_pivot)
export const meta = {
  id: 'sliding_monolith_block',
  name: 'Sliding Monolith Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'prismatic_slide_puzzle', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'monolith', 'puzzle', 'sliding', 'stone', 'trap', 'arcane', 'ruins'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top capstone basin of the sliding monolith for braziers, idols, or small props',
    interior_socket: 'Recessed stone track channel revealed as the monolith slides open',
    slot_1: 'Front arcane rune altar recess on the monolith face for keystones or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_basalt',
      options: ['ancient_basalt', 'sandstone_temple', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasRuneArmor: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ancient Basalt Monolith',
      values: { colorway: 'ancient_basalt', accentColor: '', blockHeight: 1.28, hasRuneArmor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Crypt Stone',
      values: { colorway: 'sandstone_temple', accentColor: '', blockHeight: 0.95, hasRuneArmor: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Temple Obelisk',
      values: { colorway: 'sandstone_temple', accentColor: '#FF9E2C', blockHeight: 1.65, hasRuneArmor: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Obsidian Gate',
      values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', blockHeight: 1.35, hasRuneArmor: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unarmored Pillar',
      values: { colorway: 'obsidian_vault', accentColor: '#FF3B6B', blockHeight: 1.55, hasRuneArmor: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'stone_wall_lever',
    'arcane_floor_brazier',
    'carved_temple_keystone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_basalt', 'sandstone_temple', 'obsidian_vault'], 'ancient_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.95, 1.65, 1.28);
  const hasRuneArmor = options.hasRuneArmor !== undefined ? Boolean(options.hasRuneArmor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockHeight, hasRuneArmor, openAmount, nightMode, scale: scaleVal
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
    ancient_basalt:   { stone: '#68707C', stoneDark: '#484F5A', bronze: '#C89B4B', iron: '#363D47', rune: '#00E5FF' },
    sandstone_temple: { stone: '#C4A478', stoneDark: '#8F734E', bronze: '#D4A24C', iron: '#4B433B', rune: '#FF9E2C' },
    obsidian_vault:   { stone: '#3E4352', stoneDark: '#262A36', bronze: '#9AA8BC', iron: '#1E222C', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const blockW = 0.78 * S;
  const blockH = blockHeight * S;
  const blockD = 0.72 * S;
  const maxSlide = 0.72 * S;
  const skirtH = 0.065 * S;
  const plinthH = 0.175 * S;
  const plinthW = blockW + maxSlide + 0.36 * S;
  const plinthD = blockD + 0.34 * S;
  const channelRecess = 0.085 * S;
  const trackFloorY = skirtH + plinthH - channelRecess;
  const railH = 0.036 * S;
  const railW = 0.056 * S;
  const railZ = blockD * 0.31;
  const skidH = 0.048 * S;
  const slideStartX = -maxSlide * 0.5;
  const exposedTrackX = maxSlide * 0.5;
  const capstoneH = 0.11 * S;
  const blockBaseY = railH + skidH;
  const blockTotalH = blockBaseY + blockH + capstoneH;
  const rRoller = 0.024 * S;
  const rRivet = 0.013 * S;
  const rCore = 0.062 * S;
  const rBeacon = 0.042 * S;

  const L = strictLayout({
    S, blockW, blockH, blockD, maxSlide, skirtH, plinthH, plinthW, plinthD,
    channelRecess, trackFloorY, railH, railW, railZ, skidH,
    slideStartX, exposedTrackX, capstoneH, blockBaseY, blockTotalH,
    rRoller, rRivet, rCore, rBeacon,
    hasRuneArmor: hasRuneArmor ? 1 : 0
  });

  const matStone = makeMat('mat_monolith_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_monolith_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_monolith_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_monolith_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matRuneCore = makeMat('mat_monolith_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_basalt;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_monolith_stone) matByName.mat_monolith_stone.color.set(p.stone);
    if (matByName.mat_monolith_stone_dark) matByName.mat_monolith_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_monolith_bronze) matByName.mat_monolith_bronze.color.set(p.bronze);
    if (matByName.mat_monolith_iron) matByName.mat_monolith_iron.color.set(p.iron);
    if (matByName.mat_monolith_core) {
      matByName.mat_monolith_core.color.set(gHex);
      setDayEmissive(matByName.mat_monolith_core, gHex, 0.24);
      setNightEmissive(matByName.mat_monolith_core, gHex, 1.45);
    }
  });

  // 1. Recessed Stone Track Plinth & Skirt (Stationary Base)
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW + 0.08 * S, L.skirtH, L.plinthD + 0.08 * S, 0.016 * S,
    { segments: 2, smoothness: 2.35, taper: 0.97 }
  ));
  const skirtMesh = markNamedPart(makeMesh('track_base_skirt', skirtGeo, matStoneDark));
  skirtMesh.position.set(0, L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const plinthGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD, 0.11 * S, L.channelRecess, 0.018 * S,
    { upAxis: '+y' }
  );
  const plinthMesh = markNamedPart(makeMesh('track_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.skirtH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Twin forged iron guide rails + sleeper ties inside the recessed track channel
  const railLen = L.plinthW - 0.24 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, L.railW, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const rail = markNamedPart(makeMesh(`track_rail_${rTag}`, railGeo, matIron));
    rail.position.set(0, L.trackFloorY + L.railH * 0.5 - 0.004 * S, sz * L.railZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.018 * S, L.railZ * 2.15, 0.004 * S, 1, 2.8));
  for (let ti = 0; ti < 5; ti++) {
    const tx = -railLen * 0.40 + (railLen * 0.80 * ti) / 4;
    const tie = makeMesh(`track_tie_${ti + 1}`, tieGeo, matStoneDark);
    tie.position.set(tx, L.trackFloorY + 0.006 * S, 0);
    animGroup.add(tie);
  }
  tieGeo.dispose();

  // Heavy bronze end-stop bumpers + corner clamping bolts
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.channelRecess + 0.038 * S, L.railZ * 2.1, 0.012 * S, { segments: 1, smoothness: 2.5, taper: 0.90 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [eTag, sx] of [['l', -1], ['r', 1]]) {
    const bx = sx * (L.plinthW * 0.5 - 0.068 * S);
    const bumper = markNamedPart(makeMesh(`track_bumper_${eTag}`, bumperGeo, matBronze));
    bumper.position.set(bx, L.trackFloorY + (L.channelRecess + 0.038 * S) * 0.5 - 0.006 * S, 0);
    animGroup.add(bumper);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`track_bolt_${eTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      bolt.position.set(bx, L.skirtH + L.plinthH + 0.032 * S, sz * L.railZ * 0.72);
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();

  // Exposed recessed trigger rune plate on the +X half of the track bed
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.022 * S, 0.38 * S, 0.006 * S, 1, 2.6));
  const triggerPlate = markNamedPart(makeMesh('track_trigger_plate', plateGeo, matStoneDark));
  triggerPlate.position.set(L.exposedTrackX, L.trackFloorY + 0.009 * S, 0);
  animGroup.add(triggerPlate);
  plateGeo.dispose();

  const matTrackDecal = makeCanvasDecal('mat_track_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.5);
    ctx2d.lineTo(w * 0.52, h * 0.32);
    ctx2d.lineTo(w * 0.52, h * 0.44);
    ctx2d.lineTo(w * 0.72, h * 0.44);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.lineTo(w * 0.52, h * 0.56);
    ctx2d.lineTo(w * 0.52, h * 0.68);
    ctx2d.closePath();
    ctx2d.fillStyle = runeHex;
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.22,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  mountSurfaceDecal('track_trigger_glyph', triggerPlate, matTrackDecal, [0.34 * S, 0.30 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Macro Accents on Plinth: -X Mechanical Ratchet Housing & +X Arcane Beacon Post
  const ratchetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.20 * S, 0.016 * S, { segments: 1, smoothness: 2.5, taper: 0.92 }));
  const ratchetBox = markNamedPart(makeMesh('plinth_ratchet_housing', ratchetGeo, matIron));
  ratchetBox.position.set(-L.plinthW * 0.5 - 0.04 * S, L.skirtH + 0.11 * S, L.plinthD * 0.22);
  animGroup.add(ratchetBox);
  ratchetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.plinthW * 0.5 - 0.05 * S, L.skirtH + 0.16 * S, L.plinthD * 0.22
  ], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [0, 0, (openAmount - 0.5) * 0.72] });
  const leverShaft = makeStrutBetween('release_lever_shaft', [0, 0, 0], [0, 0.24 * S, 0], [0.016 * S, 0.013 * S], matBronze, { embedA: 0.015 * S, parent: leverOffset });
  markNamedPart(leverShaft);
  const leverKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const leverKnob = makeMesh('release_lever_knob', leverKnobGeo, matRuneCore, false);
  leverKnob.position.set(0, 0.255 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  if (hasRuneArmor) {
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.36 * S, 0.13 * S, 0.014 * S, { segments: 1, smoothness: 2.4, taper: 0.84 }));
    const beaconPost = markNamedPart(makeMesh('plinth_beacon_post', beaconBaseGeo, matStoneDark));
    beaconPost.position.set(L.plinthW * 0.5 + 0.03 * S, L.skirtH + 0.18 * S, -L.plinthD * 0.24);
    animGroup.add(beaconPost);
    beaconBaseGeo.dispose();

    const beaconCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.14 * S, 0.008 * S, 1, 2.8));
    const beaconCrown = makeMesh('plinth_beacon_crown', beaconCrownGeo, matBronze);
    beaconCrown.position.set(L.plinthW * 0.5 + 0.03 * S, L.skirtH + 0.37 * S, -L.plinthD * 0.24);
    animGroup.add(beaconCrown);
    beaconCrownGeo.dispose();

    const beaconGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
    const beaconGem = makeMesh('plinth_beacon_crystal', beaconGemGeo, matRuneCore, false);
    beaconGem.position.set(L.plinthW * 0.5 + 0.03 * S, L.skirtH + 0.43 * S, -L.plinthD * 0.24);
    animGroup.add(beaconGem);
    beaconGemGeo.dispose();
  }

  // 2. Prismatic Sliding Monolith Hierarchy (Zeroed Rest Pose + Offset Sink)
  const slidePivot = markNamedPart(mountPivotAtLocal('drawer_monolith_pivot', animGroup, [L.slideStartX, L.trackFloorY, 0], {
    role: 'monolith_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [0, L.maxSlide] },
    defaultOpenRatio: openAmount
  }));
  const monolithSlideOffset = makeOffsetGroup(slidePivot, 'monolith_slide_offset', {
    rot: [0, 0, 0],
    pos: [openAmount * L.maxSlide, 0, 0]
  });

  // Under-carriage forged iron sled runners + bronze rollers riding on the rails
  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.94, L.skidH + 0.018 * S, L.railW * 1.45, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, L.railW * 1.65, 10);
  rollerGeo.rotateX(Math.PI / 2);
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const sled = markNamedPart(makeMesh(`monolith_sled_${rTag}`, sledGeo, matIron));
    sled.position.set(0, L.railH + L.skidH * 0.5, sz * L.railZ);
    monolithSlideOffset.add(sled);

    for (const [wTag, sx] of [['l', -1], ['r', 1]]) {
      const roller = makeMesh(`monolith_roller_${rTag}_${wTag}`, rollerGeo, matBronze);
      roller.position.set(sx * L.blockW * 0.30, L.railH + L.rRoller * 0.72, sz * L.railZ);
      monolithSlideOffset.add(roller);
    }
  }
  sledGeo.dispose();
  rollerGeo.dispose();

  // Primary Tapered Carved Stone Monolith Body
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.blockW, L.blockH, L.blockD, 0.042 * S,
    { segments: 2, smoothness: 2.35, taper: 0.88 }
  ));
  const bodyMesh = markNamedPart(makeMesh('monolith_stone_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.blockBaseY + L.blockH * 0.5 - 0.012 * S, 0);
  monolithSlideOffset.add(bodyMesh);
  bodyGeo.dispose();

  // Lower stone plinth collar around monolith base (stepped proud for chunky silhouette)
  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.blockW + 0.052 * S, 0.11 * S, L.blockD + 0.052 * S, 0.018 * S,
    { segments: 2, smoothness: 2.4, taper: 0.95 }
  ));
  const baseCollar = markNamedPart(makeMesh('monolith_base_collar', baseCollarGeo, matStoneDark));
  baseCollar.position.set(0, L.blockBaseY + 0.048 * S, 0);
  monolithSlideOffset.add(baseCollar);
  baseCollarGeo.dispose();

  // Stepped Chiseled Capstone Pediment + Recessed Top Socket Basin (Top-Down Polish)
  const capGeo = makeRecessedPanel(
    L.blockW * 0.94, L.capstoneH, L.blockD * 0.94, 0.095 * S, L.capstoneH * 0.48, 0.016 * S,
    { upAxis: '+y' }
  );
  const capMesh = markNamedPart(makeMesh('monolith_capstone', capGeo, matStoneDark));
  capMesh.position.set(0, L.blockBaseY + L.blockH + L.capstoneH * 0.5 - 0.022 * S, 0);
  monolithSlideOffset.add(capMesh);
  capGeo.dispose();

  // Front (+Z) & Back (-Z) Recessed Arcane Rune Niches (Proud of Tapered Wall, Zero Coplanar)
  const nicheW = L.blockW * 0.56;
  const nicheH = L.blockH * 0.58;
  const nicheD = 0.068 * S;
  const nicheY = L.blockBaseY + L.blockH * 0.52;
  const nicheZOffset = L.blockD * 0.472 + nicheD * 0.5;

  const matMonolithDecal = makeCanvasDecal('mat_monolith_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.bronze;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.76, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.24, h * 0.50);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 320,
    roughness: 0.30,
    metalness: 0.20,
    transparent: false,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const frontNicheGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.048 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' });
  const frontNiche = markNamedPart(makeMesh('monolith_front_niche', frontNicheGeo, matStoneDark));
  frontNiche.position.set(0, nicheY, nicheZOffset);
  monolithSlideOffset.add(frontNiche);
  frontNicheGeo.dispose();

  const backNicheGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.048 * S, 0.036 * S, 0.010 * S, { upAxis: '-z' });
  const backNiche = markNamedPart(makeMesh('monolith_back_niche', backNicheGeo, matStoneDark));
  backNiche.position.set(0, nicheY, -nicheZOffset);
  monolithSlideOffset.add(backNiche);
  backNicheGeo.dispose();

  mountSurfaceDecal('monolith_front_glyph', frontNiche, matMonolithDecal, [nicheW * 0.72, nicheH * 0.76], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.036 * S,
    surfaceOffset: 0.0045 * S,
    parent: monolithSlideOffset
  });
  mountSurfaceDecal('monolith_back_glyph', backNiche, matMonolithDecal, [nicheW * 0.72, nicheH * 0.76], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.036 * S,
    surfaceOffset: 0.0045 * S,
    parent: monolithSlideOffset
  });

  // Energy Core Node (`core_pivot`) Mounted Inside Front Niche
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', monolithSlideOffset, [
    0, nicheY, L.blockD * 0.472 + nicheD * 0.72
  ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('monolith_arcane_core', coreGeo, matRuneCore, false));
  coreMesh.scale.set(0.85, 1.35, 0.75);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // Forged Iron Side Push-Handle Bars (Clear Player Interaction Affordance on ±X)
  for (const [hTag, sx] of [['l', -1], ['r', 1]]) {
    const wallX = sx * (L.blockW * 0.465);
    const barOutX = sx * (L.blockW * 0.545);
    const barY = L.blockBaseY + L.blockH * 0.46;
    const handlePts = [
      [wallX, barY, -0.14 * S],
      [barOutX, barY, -0.12 * S],
      [barOutX, barY, 0.12 * S],
      [wallX, barY, 0.14 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.020 * S, 16, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`monolith_push_handle_${hTag}`, handleGeo, matIron));
    monolithSlideOffset.add(handleMesh);
    handleGeo.dispose();
  }

  // Corner Bronze Clamps & Domed Rivets (Always Present Structural Framing)
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.11 * S, 0.088 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.blockW * 0.468);
      const cz = sz * (L.blockD * 0.468);
      const cBot = makeMesh(`monolith_clamp_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBronze);
      cBot.position.set(cx, L.blockBaseY + 0.16 * S, cz);
      monolithSlideOffset.add(cBot);

      const rv = makeMesh(`monolith_rivet_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rv.position.set(cx + sx * 0.036 * S, L.blockBaseY + 0.16 * S, cz + sz * 0.036 * S);
      monolithSlideOffset.add(rv);
    }
  }
  clampGeo.dispose();

  // Optional Heavy Rune Armor (Structure Knob: Adds/Removes Meshes)
  if (hasRuneArmor) {
    const upperClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.12 * S, 0.082 * S, 0.012 * S, 1, 2.8));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.blockH * 0.68, 0.044 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cxTop = sx * (L.blockW * 0.425);
        const czTop = sz * (L.blockD * 0.425);
        const cTop = makeMesh(`monolith_armor_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, upperClampGeo, matBronze);
        cTop.position.set(cxTop, L.blockBaseY + L.blockH - 0.11 * S, czTop);
        monolithSlideOffset.add(cTop);

        const strap = makeMesh(`monolith_armor_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
        strap.position.set(sx * (L.blockW * 0.452), L.blockBaseY + L.blockH * 0.52, sz * (L.blockD * 0.452));
        monolithSlideOffset.add(strap);
      }
    }
    upperClampGeo.dispose();
    strapGeo.dispose();

    const crestPts = [
      [-0.14 * S, 0], [0.14 * S, 0], [0.10 * S, 0.075 * S], [0, 0.115 * S], [-0.10 * S, 0.075 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (const [fTag, sz] of [['front', 1], ['back', -1]]) {
      const crest = markNamedPart(makeMesh(`monolith_crown_crest_${fTag}`, crestGeo, matBronze));
      crest.position.set(0, L.blockBaseY + L.blockH + L.capstoneH - 0.042 * S, sz * (L.blockD * 0.445));
      monolithSlideOffset.add(crest);
    }
    crestGeo.dispose();
  }
  rivetGeo.dispose();

  // 3. Sockets & Analytical Colliders
  addSocket('top_stack', monolithSlideOffset, [0, L.blockTotalH - 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.exposedTrackX, L.trackFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', monolithSlideOffset, [0, nicheY, L.blockD * 0.472 + nicheD + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([skirtMesh, plinthMesh], {
    name: 'col_track_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(monolithSlideOffset, {
    name: 'col_monolith_block',
    type: 'box',
    parentNode: monolithSlideOffset,
    layer: 'mechanism'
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