// Asset: falling_ceiling_crusher | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Kinetic dungeon ceiling crusher trap with stone gantry, prismatic drop block, iron spikes, pressure plate & release lever.

export const meta = {
  id: 'falling_ceiling_crusher',
  name: 'Falling Ceiling Crusher',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'pressure_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'crusher', 'ceiling', 'hazard', 'stone', 'spikes', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed pressure plate trigger pad for bait pickups or status VFX',
    top_stack: 'Top center of the overhead gantry crown for warning braziers or ceiling anchor chains',
    slot_1: 'Right pillar lantern bracket for trap status VFX or arcane warning sparks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'obsidian_forge', 'sandstone_tomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 2.0,
      max: 3.2,
      step: 0.1
    },
    hasSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Crypt Granite Crusher',
      values: { colorway: 'crypt_granite', accentColor: '', frameHeight: 2.5, hasSpikes: true, dropAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat Stamper',
      values: { colorway: 'sandstone_tomb', accentColor: '', frameHeight: 2.0, hasSpikes: false, dropAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Slammer',
      values: { colorway: 'obsidian_forge', accentColor: '', frameHeight: 3.2, hasSpikes: true, dropAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Crimson Rune Trap',
      values: { colorway: 'obsidian_forge', accentColor: '#FF3B6B', frameHeight: 2.6, hasSpikes: true, dropAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Sandstone Press',
      values: { colorway: 'sandstone_tomb', accentColor: '#00E5FF', frameHeight: 2.8, hasSpikes: false, dropAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_spike_pit',
    'dungeon_pressure_plate',
    'dungeon_wall_lever',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'obsidian_forge', 'sandstone_tomb'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.0, 3.2, 2.5);
  const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
  const dropAmount = clamp(options.dropAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasSpikes, dropAmount, nightMode, scale: scaleVal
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
    crypt_granite:  { stone: '#767E8A', trim: '#535A66', iron: '#3A414A', brass: '#D4A24C', wood: '#6E4726', rune: '#FF9E2C' },
    obsidian_forge: { stone: '#3E424C', trim: '#292D36', iron: '#2B3038', brass: '#C88D3A', wood: '#4E311E', rune: '#FF3B6B' },
    sandstone_tomb: { stone: '#C9AD82', trim: '#9C8058', iron: '#4A433D', brass: '#E2B44B', wood: '#7D512C', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = 1.84 * S;
  const baseD = 1.56 * S;
  const baseH = 0.16 * S;
  const frameH = frameHeight * S;
  const gantryW = baseW + 0.14 * S;
  const gantryH = 0.28 * S;
  const gantryD = 0.60 * S;
  const gantryY = frameH - gantryH * 0.5;
  const pillarW = 0.26 * S;
  const pillarD = 0.42 * S;
  const pillarX = baseW * 0.5 - 0.16 * S;
  const pillarH = frameH - baseH - gantryH * 0.5;
  const innerSpan = 2 * pillarX - pillarW;
  const crusherW = innerSpan - 0.12 * S;
  const crusherH = 0.46 * S;
  const crusherD = 0.98 * S;
  const spikeLen = hasSpikes ? 0.22 * S : 0.045 * S;
  const crusherRaisedY = frameH - gantryH - crusherH * 0.5 - 0.05 * S;
  const crusherLowestY = baseH + 0.04 * S + spikeLen + crusherH * 0.5;
  const maxDrop = Math.max(0.32 * S, crusherRaisedY - crusherLowestY);
  const plungerX = crusherW * 0.28;
  const plateW = baseW - 0.62 * S;
  const plateD = baseD - 0.58 * S;
  const plateH = 0.068 * S;
  const pressDrop = dropAmount > 0.05 ? 0.024 * S : 0.0;
  const rRivet = 0.015 * S;
  const rShaft = 0.036 * S;
  const rDrum = 0.115 * S;
  const rSpike = 0.062 * S;
  const rCogOuter = 0.19 * S;
  const rCogInner = 0.145 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, frameH, gantryW, gantryH, gantryD, gantryY,
    pillarW, pillarD, pillarX, pillarH, innerSpan,
    crusherW, crusherH, crusherD, spikeLen, crusherRaisedY, crusherLowestY, maxDrop,
    plungerX, plateW, plateD, plateH, pressDrop,
    rRivet, rShaft, rDrum, rSpike, rCogOuter, rCogInner
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matStone = makeMat('mat_crusher_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_crusher_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crusher_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crusher_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_crusher_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRune = makeMat('mat_crusher_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_crusher_stone) matByName.mat_crusher_stone.color.set(p.stone);
    if (matByName.mat_crusher_trim) matByName.mat_crusher_trim.color.set(p.trim);
    if (matByName.mat_crusher_iron) matByName.mat_crusher_iron.color.set(p.iron);
    if (matByName.mat_crusher_brass) matByName.mat_crusher_brass.color.set(p.brass);
    if (matByName.mat_crusher_wood) matByName.mat_crusher_wood.color.set(p.wood);
    if (matByName.mat_crusher_rune) {
      matByName.mat_crusher_rune.color.set(rColor);
      setDayEmissive(matByName.mat_crusher_rune, rColor, 0.24);
      setNightEmissive(matByName.mat_crusher_rune, rColor, 1.45);
    }
  });

  // 1. Base Recessed Stone Plinth & Corner Threshold Anchors
  const baseGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.26 * S, 0.055 * S, 0.018 * S, { upAxis: '+y' })
  );
  const baseMesh = markNamedPart(makeMesh('crusher_base_plinth', baseGeo, matStone));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trimLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.036 * S, 0.068 * S, 0.009 * S, 2, smoothVal));
  for (const sz of [-1, 1]) {
    const lip = makeMesh(`base_threshold_${sz > 0 ? 'f' : 'b'}`, trimLipGeo, matIron);
    lip.position.set(0, L.baseH + 0.008 * S, sz * (L.baseD * 0.5 - 0.11 * S));
    animGroup.add(lip);
  }
  trimLipGeo.dispose();

  // 2. Prismatic Pressure Plate Trigger
  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_plate_pivot', animGroup, [0, L.baseH - 0.055 * S, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-0.032 * S, 0] },
    defaultOpenRatio: dropAmount > 0.05 ? 1 : 0
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_press_offset', { pos: [0, -L.pressDrop, 0] });

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.018 * S, 2, smoothVal, 0.96));
  const plateMesh = markNamedPart(makeMesh('pressure_plate', plateGeo, matStoneDark));
  plateMesh.position.set(0, L.plateH * 0.5 + 0.012 * S, 0);
  triggerOffset.add(plateMesh);
  plateGeo.dispose();

  const plateRingGeo = new THREE.TorusGeometry(Math.min(L.plateW, L.plateD) * 0.28, 0.016 * S, 8, 20);
  const plateRing = makeMesh('pressure_plate_rune_ring', plateRingGeo, matRune, false);
  plateRing.rotation.x = Math.PI * 0.5;
  plateRing.position.set(0, L.plateH + 0.014 * S, 0);
  triggerOffset.add(plateRing);
  plateRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(L.rRivet * 1.25, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`plate_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (L.plateW * 0.40), L.plateH + 0.013 * S, sz * (L.plateD * 0.38));
      triggerOffset.add(stud);
    }
  }
  studGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_plate_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.72);
    ctx2d.lineTo(w * 0.22, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('pressure_plate_sigil', plateMesh, matPlateDecal, [0.46 * S, 0.46 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: triggerOffset
  });

  // 3. Twin Guide Pillars, Rails, Bands & Rear Buttresses
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.09 * S, 0.14 * S, L.pillarD + 0.09 * S, 0.018 * S, 2, smoothVal, 0.90));
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH + 0.03 * S, L.pillarD, 0.022 * S, 2, smoothVal));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.pillarH - 0.12 * S, 0.105 * S, 0.008 * S, 1, 2.5));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.036 * S, 0.072 * S, L.pillarD + 0.036 * S, 0.010 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const foot = makeMesh(`pillar_foot_${tag}`, footGeo, matStoneDark);
    foot.position.set(sx * L.pillarX, L.baseH + 0.058 * S, 0);
    animGroup.add(foot);

    const shaft = markNamedPart(makeMesh(`gantry_pillar_${tag}`, shaftGeo, matStone));
    shaft.position.set(sx * L.pillarX, L.baseH + L.pillarH * 0.5, 0);
    animGroup.add(shaft);

    const rail = markNamedPart(makeMesh(`guide_rail_${tag}`, railGeo, matIron));
    rail.position.set(sx * (L.pillarX - L.pillarW * 0.5 - 0.012 * S), L.baseH + L.pillarH * 0.5, 0);
    animGroup.add(rail);

    for (const [bIdx, frac] of [[1, 0.28], [2, 0.72]]) {
      const bandY = L.baseH + L.pillarH * frac;
      const band = makeMesh(`pillar_band_${tag}_${bIdx}`, bandGeo, matIron);
      band.position.set(sx * L.pillarX, bandY, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`pillar_rivet_${tag}_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.pillarX + L.pillarW * 0.5 + 0.018 * S), bandY, sz * (L.pillarD * 0.28));
        animGroup.add(riv);
      }
    }

    // Rear angled iron buttress strut for strong back_34 engineering detail
    makeStrutBetween(
      `rear_buttress_${tag}`,
      [sx * L.pillarX, L.baseH + L.pillarH * 0.44, -L.pillarD * 0.42],
      [sx * (L.pillarX - 0.02 * S), L.baseH - 0.008 * S, -L.baseD * 0.5 + 0.11 * S],
      [0.036 * S, 0.044 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose(); shaftGeo.dispose(); railGeo.dispose(); bandGeo.dispose();

  // 4. Overhead Gantry Beam, Capstone, Winch Drums & Central Gear
  const gantryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW, L.gantryH, L.gantryD, 0.026 * S, 2, smoothVal, 1.03));
  const gantryMesh = markNamedPart(makeMesh('gantry_header_beam', gantryGeo, matStone));
  gantryMesh.position.set(0, L.gantryY, 0);
  animGroup.add(gantryMesh);
  gantryGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW * 0.88, 0.088 * S, L.gantryD * 0.82, 0.018 * S, 2, smoothVal, 0.94));
  const capMesh = markNamedPart(makeMesh('gantry_capstone', capGeo, matStoneDark));
  capMesh.position.set(0, L.frameH + 0.036 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Front & rear forged iron lintel straps on gantry
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.gantryH + 0.024 * S, L.gantryD + 0.028 * S, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`gantry_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.pillarX * 0.98), L.gantryY, 0);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Twin top winch collars / drums for the sliding plunger shafts
  const collarProfile = [
    [0, 0], [L.rDrum * 1.15, 0], [L.rDrum * 1.15, 0.045 * S],
    [L.rDrum * 0.92, 0.065 * S], [L.rDrum * 0.92, 0.16 * S],
    [L.rDrum * 1.06, 0.18 * S], [L.rDrum * 1.06, 0.21 * S], [0, 0.21 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 14));
  for (const sx of [-1, 1]) {
    const collar = markNamedPart(makeMesh(`winch_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matIron));
    collar.position.set(sx * L.plungerX, L.frameH + 0.065 * S, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // Top central drive cogwheel & axle for top_down / back_34 mechanical appeal
  const cogPts = makeCogPoints(10, L.rCogOuter, L.rCogInner, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
  const cogMesh = markNamedPart(makeMesh('gantry_drive_cog', cogGeo, matBrass));
  cogMesh.position.set(0, L.frameH + 0.19 * S, -0.04 * S);
  animGroup.add(cogMesh);
  cogGeo.dispose();

  const axleGeo = makeLatheProfile([[0, -0.14 * S], [0.042 * S, -0.14 * S], [0.042 * S, 0.14 * S], [0, 0.14 * S]], 10);
  const axleMesh = makeMesh('gantry_cog_axle', axleGeo, matIron);
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.frameH + 0.19 * S, -0.04 * S);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // 5. Asymmetric Hero Focal Accents: Left Pillar Release Lever & Right Pillar Warning Lantern
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.18 * S, 0.014 * S, 2, smoothVal));
  const leverBox = markNamedPart(makeMesh('release_lever_box', leverBoxGeo, matIron));
  leverBox.position.set(L.pillarX + L.pillarW * 0.5 + 0.04 * S, L.baseH + 0.72 * S, 0.06 * S);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot', animGroup,
    [L.pillarX + L.pillarW * 0.5 + 0.08 * S, L.baseH + 0.72 * S, 0.06 * S],
    { role: 'release_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }, defaultOpenRatio: dropAmount }
  ));
  const leverThrowRad = (dropAmount - 0.5) * 1.15;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_throw_offset', { rot: [leverThrowRad, 0, 0] });

  makeStrutBetween('release_lever_arm', [0, 0, 0], [0.055 * S, 0.30 * S, 0.02 * S], [0.018 * S, 0.015 * S], matBrass, { embed: 0.015 * S, radialSeg: 8, parent: leverOffset });
  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S], [0.028 * S, -0.055 * S], [0.036 * S, 0], [0.026 * S, 0.055 * S], [0, 0.055 * S]
  ], 10));
  const leverGrip = markNamedPart(makeMesh('release_lever_grip', gripGeo, matWood));
  leverGrip.position.set(0.055 * S, 0.30 * S, 0.02 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // Right pillar warning rune lantern sconce
  makeStrutBetween(
    'lantern_bracket',
    [-(L.pillarX + L.pillarW * 0.46), L.baseH + 1.18 * S, 0.06 * S],
    [-(L.pillarX + L.pillarW * 0.5 + 0.16 * S), L.baseH + 1.24 * S, 0.06 * S],
    [0.022 * S, 0.018 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.010 * S, 1, 2.5));
  const lanternX = -(L.pillarX + L.pillarW * 0.5 + 0.16 * S);
  const lanternTopY = L.baseH + 1.22 * S;
  const lanternTop = makeMesh('warning_lantern_top', lanternCapGeo, matIron);
  lanternTop.position.set(lanternX, lanternTopY, 0.06 * S);
  animGroup.add(lanternTop);
  const lanternBot = makeMesh('warning_lantern_bot', lanternCapGeo, matIron);
  lanternBot.position.set(lanternX, lanternTopY - 0.18 * S, 0.06 * S);
  animGroup.add(lanternBot);
  lanternCapGeo.dispose();

  const lanternGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const lanternGem = markNamedPart(makeMesh('warning_lantern_core', lanternGemGeo, matRune, false));
  lanternGem.position.set(lanternX, lanternTopY - 0.09 * S, 0.06 * S);
  animGroup.add(lanternGem);
  lanternGemGeo.dispose();

  // 6. Hero Falling Crusher Block (Prismatic Slide Rig)
  const crusherPivot = markNamedPart(mountPivotAtLocal('crusher_slide_pivot', animGroup, [0, L.crusherRaisedY, 0], {
    role: 'crusher_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.maxDrop, 0] },
    defaultOpenRatio: dropAmount
  }));
  const crusherOffset = makeOffsetGroup(crusherPivot, 'crusher_drop_offset', { pos: [0, -dropAmount * L.maxDrop, 0] });

  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crusherW, L.crusherH, L.crusherD, 0.032 * S, 2, smoothVal, 0.95));
  const blockMesh = markNamedPart(makeMesh('crusher_stone_block', blockGeo, matStone));
  blockMesh.position.set(0, 0, 0);
  crusherOffset.add(blockMesh);
  blockGeo.dispose();

  // Heavy iron perimeter bumper collar around crusher block
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crusherW + 0.032 * S, 0.082 * S, L.crusherD + 0.032 * S, 0.014 * S, 2, smoothVal));
  const bumperTop = makeMesh('crusher_bumper_top', bumperGeo, matIron);
  bumperTop.position.set(0, L.crusherH * 0.34, 0);
  crusherOffset.add(bumperTop);
  const bumperBot = makeMesh('crusher_bumper_bot', bumperGeo, matIron);
  bumperBot.position.set(0, -L.crusherH * 0.36, 0);
  crusherOffset.add(bumperBot);
  bumperGeo.dispose();

  // Side iron guide slider shoes wrapping the vertical rails
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.crusherH * 0.84, 0.19 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const shoe = markNamedPart(makeMesh(`crusher_slider_shoe_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matIron));
    shoe.position.set(sx * (L.crusherW * 0.5 + 0.036 * S), 0, 0);
    crusherOffset.add(shoe);
  }
  shoeGeo.dispose();

  // Front & rear recessed stone relief panels + glowing rune cores + warning decals
  const facePanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.crusherW * 0.62, L.crusherH * 0.54, 0.048 * S, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const matWarnDecal = makeCanvasDecal('mat_crusher_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2B44B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.25 });

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const panel = makeMesh(`crusher_face_panel_${tag}`, facePanelGeo, matStoneDark);
    panel.position.set(0, 0, sz * (L.crusherD * 0.5 + 0.006 * S));
    if (sz < 0) panel.rotation.y = Math.PI;
    crusherOffset.add(panel);

    const gem = makeMesh(`crusher_core_gem_${tag}`, coreGemGeo, matRune, false);
    gem.position.set(0, 0.012 * S, sz * (L.crusherD * 0.5 + 0.024 * S));
    crusherOffset.add(gem);

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`crusher_face_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.crusherW * 0.42), L.crusherH * 0.34, sz * (L.crusherD * 0.5 + 0.022 * S));
      crusherOffset.add(riv);
    }

    mountSurfaceDecal(`crusher_banner_${tag}`, blockMesh, matWarnDecal, [0.46 * S, 0.14 * S], {
      face: sz > 0 ? '+z' : '-z',
      offsetUV: [0, -L.crusherH * 0.34],
      surfaceOffset: 0.022 * S,
      parent: crusherOffset
    });
  }
  facePanelGeo.dispose(); coreGemGeo.dispose(); rivetGeo.dispose();

  // Twin vertical counterweight plunger shafts rising from crusher through top gantry collars
  const shaftLen = L.maxDrop + L.gantryH + 0.32 * S;
  const plungerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rShaft * 1.45, 0], [L.rShaft * 1.45, 0.04 * S],
    [L.rShaft, 0.055 * S], [L.rShaft, shaftLen - 0.06 * S],
    [L.rShaft * 1.65, shaftLen - 0.045 * S], [L.rShaft * 1.65, shaftLen], [0, shaftLen]
  ], 10));
  for (const sx of [-1, 1]) {
    const plunger = markNamedPart(makeMesh(`crusher_plunger_${sx > 0 ? 'l' : 'r'}`, plungerGeo, matIron));
    plunger.position.set(sx * L.plungerX, L.crusherH * 0.5 - 0.02 * S, 0);
    crusherOffset.add(plunger);
  }
  plungerGeo.dispose();

  // Structure Knob: Forged Iron Crusher Spikes vs. Flat Ribbed Stone Stamper Sole
  if (hasSpikes) {
    const spikeProfile = [
      [0, 0], [L.rSpike * 1.18, 0], [L.rSpike * 1.18, -0.028 * S],
      [L.rSpike * 0.92, -0.036 * S], [0, -L.spikeLen]
    ];
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spikeProfile, 6)));
    const spikeXs = [-L.crusherW * 0.32, 0, L.crusherW * 0.32];
    const spikeZs = [-L.crusherD * 0.26, L.crusherD * 0.26];
    let sIdx = 1;
    for (const sx of spikeXs) {
      for (const sz of spikeZs) {
        const spike = makeMesh(`crusher_spike_${sIdx}`, spikeGeo, matIron);
        spike.position.set(sx, -L.crusherH * 0.5 + 0.015 * S, sz);
        spike.rotation.y = (rand() - 0.5) * 0.25;
        crusherOffset.add(spike);
        sIdx++;
      }
    }
    spikeGeo.dispose();
  } else {
    const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crusherW * 0.88, 0.056 * S, L.crusherD * 0.86, 0.012 * S, 2, smoothVal));
    const soleMesh = markNamedPart(makeMesh('crusher_flat_sole', soleGeo, matIron));
    soleMesh.position.set(0, -L.crusherH * 0.5 - 0.012 * S, 0);
    crusherOffset.add(soleMesh);
    soleGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', triggerOffset, [0, L.plateH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.frameH + 0.08 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [lanternX, lanternTopY - 0.09 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crusher_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(gantryMesh, {
    name: 'col_crusher_gantry',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(blockMesh, {
    name: 'col_crusher_block',
    type: 'box',
    parentNode: crusherOffset,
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