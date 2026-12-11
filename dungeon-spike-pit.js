// Asset: dungeon_spike_pit | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Kinetic dungeon floor spike pit with recessed ashlar cavity, sliding forged spike carriage,
// split hinged iron-banded trapdoors, side trigger lever, rear counterweight winch, and night runes.

export const meta = {
  id: 'dungeon_spike_pit',
  name: 'Dungeon Spike Pit',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hazard_zone', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'spike', 'pit', 'hazard', 'fantasy', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed spike pit cavity for hazard VFX or fallen loot',
    top_stack: 'Center top plane above the closed trapdoors for bait chests or pressure markers',
    slot_1: 'Front-left corner bastion mount for warning torches or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crypt',
      options: ['obsidian_crypt', 'mossy_ruin', 'gilded_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 1.90,
      step: 0.10
    },
    spikeGrid: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasTrapdoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sprung Crypt Spike Pit',
      values: { colorway: 'obsidian_crypt', accentColor: '', pitWidth: 1.50, spikeGrid: 3, hasTrapdoors: true, triggered: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Compact Armed Snare',
      values: { colorway: 'mossy_ruin', accentColor: '', pitWidth: 1.10, spikeGrid: 2, hasTrapdoors: true, triggered: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vault Impaler',
      values: { colorway: 'gilded_vault', accentColor: '', pitWidth: 1.90, spikeGrid: 4, hasTrapdoors: true, triggered: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Rune Pit',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', pitWidth: 1.60, spikeGrid: 3, hasTrapdoors: true, triggered: 0.85, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Ruin Spike Pit',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', pitWidth: 1.40, spikeGrid: 3, hasTrapdoors: false, triggered: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_arrow_turret',
    'iron_dungeon_brazier',
    'dungeon_floor_grate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crypt', 'mossy_ruin', 'gilded_vault'], 'obsidian_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitWidth = clamp(options.pitWidth, 1.10, 1.90, 1.50);
  const spikeGrid = clampInt(options.spikeGrid, 2, 4, 3);
  const hasTrapdoors = options.hasTrapdoors !== undefined ? Boolean(options.hasTrapdoors) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pitWidth, spikeGrid, hasTrapdoors, triggered, nightMode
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
    obsidian_crypt: { stone: '#68707D', trim: '#4A515E', wood: '#6E4726', iron: '#363D47', steel: '#B8C4D0', brass: '#D4A24C', rune: '#FF3B6B' },
    mossy_ruin:     { stone: '#768276', trim: '#536154', wood: '#7D5736', iron: '#3F4640', steel: '#AAB6B0', brass: '#C79A4B', rune: '#3FB950' },
    gilded_vault:   { stone: '#868078', trim: '#5E5850', wood: '#8A562E', iron: '#3B3632', steel: '#CCD4DC', brass: '#E6B84C', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const pitW = pitWidth;
  const pitD = pitWidth;
  const apronH = 0.052;
  const pitH = 0.36;
  const rimW = 0.18;
  const recessD = 0.30;
  const topY = apronH + pitH;
  const floorY = topY - recessD;
  const innerW = pitW - rimW * 2;
  const innerD = pitD - rimW * 2;
  const doorThick = 0.030;
  const doorHingeY = topY - doorThick * 0.5;
  const doorD = innerD - 0.036;
  const leafW = innerW * 0.5 - 0.012;
  const carriageH = 0.032;
  const spikeH = 0.215;
  const spikeTravel = 0.23;
  const rSpikeBase = clamp(innerW / (spikeGrid * 5.4), 0.028, 0.052, 0.040);
  const rRivet = 0.012;
  const rKnob = 0.034;
  const postW = 0.135;
  const postH = 0.115;
  const L = strictLayout({
    pitW, pitD, apronH, pitH, rimW, recessD, topY, floorY,
    innerW, innerD, doorThick, doorHingeY, doorD, leafW,
    carriageH, spikeH, spikeTravel, rSpikeBase, rRivet, rKnob, postW, postH
  });

  const matStone = makeMat('mat_pit_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrimStone = makeMat('mat_pit_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pit_stone) matByName.mat_pit_stone.color.set(p.stone);
    if (matByName.mat_pit_trim) matByName.mat_pit_trim.color.set(p.trim);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rColor);
      setDayEmissive(matByName.mat_trap_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rColor, 1.45);
    }
  });

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW + 0.068, L.apronH, L.pitD + 0.068, 0.014, {
    segments: 2, smoothness: 2.35, taper: 0.97
  }));
  const apronMesh = markNamedPart(makeMesh('pit_stone_apron', apronGeo, matTrimStone));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const pitBodyGeo = makeRecessedPanel(L.pitW, L.pitH, L.pitD, L.rimW, L.recessD, 0.018, { upAxis: '+y' });
  const pitBodyMesh = markNamedPart(makeMesh('pit_stone_frame', pitBodyGeo, matStone));
  pitBodyMesh.position.set(0, L.apronH + L.pitH * 0.5, 0);
  animGroup.add(pitBodyMesh);
  pitBodyGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016, {
    segments: 2, smoothness: 2.4, taper: 0.88
  }));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.06, 0.026, L.postW * 1.06, 0.008, {
    segments: 1, smoothness: 2.6
  }));
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.028, L.postW + 0.024, 0.006, {
    segments: 1, smoothness: 2.8
  }));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.pitW * 0.5 - L.rimW * 0.46);
      const pz = sz * (L.pitD * 0.5 - L.rimW * 0.46);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const post = makeMesh(`pit_corner_post_${tag}`, postGeo, matTrimStone);
      post.position.set(px, L.topY + L.postH * 0.5 - 0.012, pz);
      animGroup.add(post);

      const collar = makeMesh(`pit_corner_collar_${tag}`, collarGeo, matIron);
      collar.position.set(px, L.topY + 0.012, pz);
      animGroup.add(collar);

      const cap = makeMesh(`pit_corner_cap_${tag}`, postCapGeo, matIron);
      cap.position.set(px, L.topY + L.postH - 0.006, pz);
      animGroup.add(cap);

      const gem = makeMesh(`pit_corner_rune_${tag}`, runeGemGeo, matRune, false);
      gem.position.set(px, L.topY + L.postH + 0.022, pz);
      gem.rotation.y = Math.PI * 0.25;
      animGroup.add(gem);
    }
  }
  postGeo.dispose(); postCapGeo.dispose(); runeGemGeo.dispose(); collarGeo.dispose();

  const curbLen = L.innerW - 0.04;
  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbLen, 0.026, L.rimW * 0.62, 0.008, {
    segments: 1, smoothness: 2.5
  }));
  for (const [cTag, cz] of [['front', L.pitD * 0.5 - L.rimW * 0.5], ['back', -L.pitD * 0.5 + L.rimW * 0.5]]) {
    const curb = makeMesh(`pit_rim_curb_${cTag}`, curbGeo, matTrimStone);
    curb.position.set(0, L.topY + 0.008, cz);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  const innerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, L.recessD - 0.024, 0.034, 0.006, {
    segments: 1, smoothness: 2.6
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`pit_guide_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, innerRailGeo, matIron);
      rail.position.set(
        sx * (L.innerW * 0.5 - 0.018),
        L.floorY + (L.recessD - 0.024) * 0.5 - 0.006,
        sz * (L.innerD * 0.5 - 0.018)
      );
      animGroup.add(rail);
    }
  }
  innerRailGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_pit_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 3; i++) {
      const cx = w * (0.25 + i * 0.25);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.22);
      ctx2d.lineTo(cx + 16, h * 0.72);
      ctx2d.lineTo(cx - 16, h * 0.72);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAP', w * 0.5, h * 0.90, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('pit_front_warning_plate', pitBodyMesh, matWarningDecal, [0.34, 0.16], {
    face: '+z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.11, 0.12, 0.014, {
    segments: 2, smoothness: 2.4, taper: 0.92
  }));
  const leverX = -L.pitW * 0.5 + L.rimW * 0.5;
  const leverZ = L.pitD * 0.5 - L.rimW * 0.5;
  const leverHousing = markNamedPart(makeMesh('trap_lever_housing', leverHousingGeo, matIron));
  leverHousing.position.set(leverX + 0.18, L.topY + 0.048, leverZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX + 0.18, L.topY + 0.088, leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: triggered
  }));
  const leverPullRad = (triggered - 0.5) * 1.25;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [leverPullRad, 0, 0] });

  const leverShaft = makeStrutBetween('trap_lever_shaft', [0, -0.015, 0], [0, 0.22, 0], [0.014, 0.011], matSteel, {
    embed: 0.0, radialSeg: 8, parent: leverOffset
  });
  markNamedPart(leverShaft);
  const leverKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rKnob, 1)));
  const leverKnob = makeMesh('trap_lever_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(0, 0.23, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const leverRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016, 0)));
  const leverRune = makeMesh('trap_lever_rune', leverRuneGeo, matRune, false);
  leverRune.position.set(0, 0.264, 0);
  leverOffset.add(leverRune);
  leverRuneGeo.dispose();

  const winchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.11, 0.13, 0.014, {
    segments: 2, smoothness: 2.4, taper: 0.94
  }));
  const winchZ = -L.pitD * 0.5 + L.rimW * 0.45;
  const winchBase = markNamedPart(makeMesh('trap_rear_winch_housing', winchBaseGeo, matIron));
  winchBase.position.set(0, L.topY + 0.048, winchZ);
  animGroup.add(winchBase);
  winchBaseGeo.dispose();

  const winchDrumGeo = makeLatheProfile([
    [0, -0.11], [0.046, -0.11], [0.046, -0.088], [0.030, -0.084],
    [0.030, 0.084], [0.046, 0.088], [0.046, 0.11], [0, 0.11]
  ], 10);
  const winchDrum = makeMesh('trap_rear_winch_drum', winchDrumGeo, matBrass);
  winchDrum.rotation.z = Math.PI * 0.5;
  winchDrum.position.set(0, L.topY + 0.085, winchZ);
  animGroup.add(winchDrum);
  winchDrumGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `trap_rear_chain_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.09, L.topY + 0.082, winchZ + 0.02],
      [sx * (L.innerW * 0.34), L.topY - 0.015, -L.innerD * 0.5 + 0.01],
      0.011,
      matIron,
      { embed: 0.012, radialSeg: 6, parent: animGroup }
    );
  }

  const carriagePivot = markNamedPart(mountPivotAtLocal('spike_carriage_pivot', animGroup, [0, L.floorY, 0], {
    role: 'spike_carriage',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.spikeTravel] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: triggered
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'spike_carriage_offset', {
    rot: [0, 0, 0],
    pos: [0, triggered * L.spikeTravel, 0]
  });

  const carriageW = L.innerW - 0.045;
  const carriageD = L.innerD - 0.045;
  const carriagePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(carriageW, L.carriageH, carriageD, 0.008, {
    segments: 1, smoothness: 2.6
  }));
  const carriagePlate = markNamedPart(makeMesh('spike_carriage_plate', carriagePlateGeo, matIron));
  carriagePlate.position.set(0, L.carriageH * 0.5, 0);
  carriageOffset.add(carriagePlate);
  carriagePlateGeo.dispose();

  const spikeProfileGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rSpikeBase * 1.15, 0],
    [L.rSpikeBase * 0.92, L.spikeH * 0.14],
    [L.rSpikeBase * 0.68, L.spikeH * 0.45],
    [L.rSpikeBase * 0.32, L.spikeH * 0.78],
    [0, L.spikeH]
  ], 6)));
  const spikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpikeBase * 1.48, 0],
    [L.rSpikeBase * 1.42, 0.022],
    [L.rSpikeBase * 1.05, 0.032],
    [0, 0.032]
  ], 6));

  const spanX = carriageW - L.rSpikeBase * 4.4;
  const spanZ = carriageD - L.rSpikeBase * 4.4;
  for (let ix = 0; ix < spikeGrid; ix++) {
    for (let iz = 0; iz < spikeGrid; iz++) {
      const fx = spikeGrid === 1 ? 0 : (ix / (spikeGrid - 1) - 0.5);
      const fz = spikeGrid === 1 ? 0 : (iz / (spikeGrid - 1) - 0.5);
      const sx = fx * spanX;
      const sz = fz * spanZ;
      const yawJitter = (rand() - 0.5) * 0.22;
      const hScale = 0.95 + rand() * 0.08;

      const collar = makeMesh(`pit_spike_collar_${ix}_${iz}`, spikeCollarGeo, matBrass);
      collar.position.set(sx, L.carriageH - 0.006, sz);
      collar.rotation.y = yawJitter;
      carriageOffset.add(collar);

      const spike = makeMesh(`pit_spike_${ix}_${iz}`, spikeProfileGeo, matSteel);
      spike.position.set(sx, L.carriageH - 0.008, sz);
      spike.rotation.y = yawJitter;
      spike.scale.set(1, hScale, 1);
      carriageOffset.add(spike);
    }
  }
  spikeProfileGeo.dispose();
  spikeCollarGeo.dispose();

  if (hasTrapdoors) {
    const openRad = triggered * (102 * Math.PI / 180);
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.doorThick, L.doorD, 0.008, {
      segments: 1, smoothness: 2.5
    }));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.94, L.doorThick + 0.012, 0.056, 0.006, {
      segments: 1, smoothness: 2.8
    }));
    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.042], [0.020, -0.042], [0.020, 0.042], [0, 0.042]
    ], 8));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.doorThick + 0.016, 0.12, 0.006, {
      segments: 1, smoothness: 2.8
    }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? -1 : 1;
      const hingeX = sgn * L.innerW * 0.5;
      const inwardDir = -sgn;
      const rotZ = side === 'l' ? openRad : -openRad;
      const limZ = side === 'l' ? [0, 105] : [-105, 0];

      const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.doorHingeY, 0], {
        role: 'trapdoor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: limZ },
        defaultOpenRatio: triggered
      }));
      const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, rotZ] });

      const leafMesh = markNamedPart(makeMesh(`trapdoor_leaf_${side}`, leafGeo, matWood));
      leafMesh.position.set(inwardDir * (L.leafW * 0.5 + 0.004), 0, 0);
      doorOffset.add(leafMesh);

      for (const [sIdx, sz] of [[1, -L.doorD * 0.28], [2, L.doorD * 0.28]]) {
        const strap = makeMesh(`trapdoor_strap_${side}_${sIdx}`, strapGeo, matIron);
        strap.position.set(inwardDir * (L.leafW * 0.5 + 0.004), 0, sz);
        doorOffset.add(strap);

        const hinge = makeMesh(`trapdoor_hinge_${side}_${sIdx}`, hingeGeo, matBrass);
        hinge.rotation.x = Math.PI * 0.5;
        hinge.position.set(0, 0.004, sz);
        doorOffset.add(hinge);

        const rivet = makeMesh(`trapdoor_rivet_${side}_${sIdx}`, rivetGeo, matBrass);
        rivet.position.set(inwardDir * (L.leafW * 0.78), L.doorThick * 0.5 + 0.006, sz);
        doorOffset.add(rivet);
      }

      const latch = makeMesh(`trapdoor_latch_${side}`, latchGeo, matBrass);
      latch.position.set(inwardDir * (L.leafW - 0.012), 0.002, 0);
      doorOffset.add(latch);
    }

    leafGeo.dispose(); strapGeo.dispose(); hingeGeo.dispose(); latchGeo.dispose(); rivetGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.14, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.015, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pitW * 0.5 - L.rimW * 0.46, L.topY + L.postH + 0.045, L.pitD * 0.5 - L.rimW * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_spike_pit_base',
    type: 'box',
    parentNode: animGroup,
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