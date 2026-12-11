// Asset: dungeon_floor_lever | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (kinetic_trap_trigger) | Rig: hinge_mechanism
// Features: Stepped stone rune plinth, recessed travel slot, forged iron trunnions, articulated lever arm, optional ratchet guard cage.

export const meta = {
  id: 'dungeon_floor_lever',
  name: 'Dungeon Floor Lever',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinge_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lever', 'trigger', 'trap', 'mechanism', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the lever handle pommel for status icons or activation VFX',
    interior_socket: 'Front stone plinth ledge for trigger runes or small key offerings',
    slot_1: 'Rear mechanical floor conduit port for chains or dungeon gate linkages'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_iron',
      options: ['crypt_iron', 'gilded_sanctum', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasSideGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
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
      label: 'Crypt Iron Lever',
      values: { colorway: 'crypt_iron', accentColor: '', leverHeight: 1.02, hasSideGuardCage: true, pullAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cell Switch',
      values: { colorway: 'crypt_iron', accentColor: '', leverHeight: 0.78, hasSideGuardCage: false, pullAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctum Gate Lever',
      values: { colorway: 'gilded_sanctum', accentColor: '', leverHeight: 1.32, hasSideGuardCage: true, pullAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Triggered Obsidian Forge',
      values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', leverHeight: 1.08, hasSideGuardCage: true, pullAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Sanctum Half-Pull',
      values: { colorway: 'gilded_sanctum', accentColor: '#00E5FF', leverHeight: 1.14, hasSideGuardCage: false, pullAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_portcullis_gate',
    'dungeon_pressure_plate',
    'wall_mounted_torch',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_iron', 'gilded_sanctum', 'obsidian_forge'], 'crypt_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverHeight = clamp(options.leverHeight, 0.78, 1.32, 1.02);
  const hasSideGuardCage = options.hasSideGuardCage !== undefined ? Boolean(options.hasSideGuardCage) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, leverHeight, hasSideGuardCage, pullAmount, nightMode, scale: scaleVal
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
    crypt_iron:     { stone: '#6E7682', stoneDark: '#4D5460', iron: '#38404A', brass: '#D4A24C', grip: '#6E4726', rune: '#00E5FF' },
    gilded_sanctum: { stone: '#8C857B', stoneDark: '#635D55', iron: '#444A54', brass: '#E2B44F', grip: '#8A333E', rune: '#FF9E2C' },
    obsidian_forge: { stone: '#3F434D', stoneDark: '#2A2D35', iron: '#2C313A', brass: '#C9893B', grip: '#5A3A22', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthW = 0.56 * S;
  const plinthH = 0.085 * S;
  const plinthD = 0.64 * S;
  const pedW = 0.36 * S;
  const pedH = 0.165 * S;
  const pedD = 0.48 * S;
  const pedTopY = plinthH + pedH;
  const slotBorder = 0.072 * S;
  const trunnionH = 0.145 * S;
  const trunnionThick = 0.036 * S;
  const trunnionX = pedW * 0.5 - slotBorder * 0.52;
  const axleY = pedTopY + trunnionH * 0.62;
  const shaftLen = Math.max(0.46 * S, (leverHeight * S) - axleY - 0.075 * S);
  const handleSpan = 0.32 * S;
  const rShaft = 0.022 * S;
  const rAxle = 0.032 * S;
  const rHub = 0.056 * S;
  const rGrip = 0.034 * S;
  const rCogOuter = 0.092 * S;
  const rCogInner = 0.070 * S;
  const rRivet = 0.011 * S;
  const rGem = 0.028 * S;
  const pullAngleRad = (-38 + pullAmount * 76) * (Math.PI / 180);

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, pedW, pedH, pedD, pedTopY, slotBorder,
    trunnionH, trunnionThick, trunnionX, axleY, shaftLen, handleSpan,
    rShaft, rAxle, rHub, rGrip, rCogOuter, rCogInner, rRivet, rGem,
    pullAngleRad, hasSideGuardCage
  });

  const matStone = makeMat('mat_lever_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_lever_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_lever_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lever_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matGrip = makeMat('mat_lever_grip', 'wood_natural', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matRune = makeMat('mat_lever_rune', 'emissive_core', {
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

  const matFrontPlaque = makeCanvasDecal('mat_lever_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9EA8B5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E8C268';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE LOCK', w * 0.5, h * 0.38, w - 64);
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.70);
    ctx2d.lineTo(w * 0.50, h * 0.58);
    ctx2d.lineTo(w * 0.66, h * 0.70);
    ctx2d.lineTo(w * 0.50, h * 0.82);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256,
    height: 128,
    roughness: 0.32,
    metalness: 0.30,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_lever_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A94A3';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MECH-IV', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.34 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_lever_stone) matByName.mat_lever_stone.color.set(p.stone);
    if (matByName.mat_lever_stone_dark) matByName.mat_lever_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_lever_iron) matByName.mat_lever_iron.color.set(p.iron);
    if (matByName.mat_lever_brass) matByName.mat_lever_brass.color.set(p.brass);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(p.grip);
    if (matByName.mat_lever_rune) {
      matByName.mat_lever_rune.color.set(gHex);
      setDayEmissive(matByName.mat_lever_rune, gHex, 0.28);
      setNightEmissive(matByName.mat_lever_rune, gHex, 1.45);
    }
    if (matByName.mat_lever_front_plaque) {
      setDayEmissive(matByName.mat_lever_front_plaque, gHex, 0.08);
      setNightEmissive(matByName.mat_lever_front_plaque, gHex, 0.55);
    }
  });

  // --- Primary Base: Stepped Stone Plinth + Recessed Slot Pedestal ---
  const baseColliders = [];
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('lever_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  baseColliders.push(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.pedW, L.pedH, L.pedD, L.slotBorder, L.pedH * 0.72, 0.014 * S, { upAxis: '+y' }
  ));
  const pedMesh = markNamedPart(makeMesh('lever_slot_pedestal', pedGeo, matStoneDark));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.008 * S, 0);
  animGroup.add(pedMesh);
  baseColliders.push(pedMesh);
  pedGeo.dispose();

  // Floor anchor clamps & domed bolts on all 4 corners
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthH + 0.016 * S, 0.085 * S, 0.012 * S, 2, 2.5));
  const boltGeo = new THREE.SphereGeometry(L.rRivet * 1.35, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`plinth_clamp_${tag}`, clampGeo, matIron);
      clampMesh.position.set(
        sx * (L.plinthW * 0.5 - 0.036 * S),
        (L.plinthH + 0.016 * S) * 0.5,
        sz * (L.plinthD * 0.5 - 0.036 * S)
      );
      animGroup.add(clampMesh);

      const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(
        sx * (L.plinthW * 0.5 - 0.036 * S),
        L.plinthH + 0.018 * S,
        sz * (L.plinthD * 0.5 - 0.036 * S)
      );
      animGroup.add(bolt);
    }
  }
  clampGeo.dispose();

  // Front & rear rune indicator bezels + faceted crystals + decals
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.036 * S], [0.052 * S, 0.036 * S], [0.042 * S, -0.036 * S], [0, -0.054 * S], [-0.042 * S, -0.036 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const indGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.78, 0)));
  for (const [sideTag, sz] of [['front', 1], ['rear', -1]]) {
    const bezel = markNamedPart(makeMesh(`lever_rune_bezel_${sideTag}`, bezelGeo, matBrass));
    bezel.position.set(0, L.plinthH + 0.022 * S, sz * (L.plinthD * 0.5 - 0.008 * S));
    animGroup.add(bezel);

    const gem = makeMesh(`lever_rune_gem_${sideTag}`, indGemGeo, matRune, false);
    gem.position.set(0, L.plinthH + 0.022 * S, sz * (L.plinthD * 0.5 + 0.010 * S));
    animGroup.add(gem);
  }
  bezelGeo.dispose();
  indGemGeo.dispose();

  mountSurfaceDecal('lever_front_plaque_decal', pedMesh, matFrontPlaque, [0.22 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('lever_rear_plate_decal', pedMesh, matRearPlate, [0.20 * S, 0.086 * S], {
    face: '-z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary Housing: Twin Trunnion Cheeks & Pivot Axle ---
  const trunnionPts = [
    [-0.125 * S, 0],
    [0.125 * S, 0],
    [0.095 * S, L.trunnionH * 0.72],
    [0.055 * S, L.trunnionH],
    [-0.055 * S, L.trunnionH],
    [-0.095 * S, L.trunnionH * 0.72]
  ];
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trunnionPts, L.trunnionThick, 0.007 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.016 * S], [0.036 * S, 0.024 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`lever_trunnion_${side}`, trunnionGeo, matIron));
    cheek.position.set(sx * L.trunnionX, L.pedTopY - 0.014 * S, 0);
    animGroup.add(cheek);
    baseColliders.push(cheek);

    const boss = makeMesh(`lever_axle_boss_${side}`, bossGeo, matBrass);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.trunnionX + L.trunnionThick * 0.45), L.axleY, 0);
    animGroup.add(boss);

    for (const sz of [-1, 1]) {
      const tRivet = makeMesh(`trunnion_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      tRivet.position.set(
        sx * (L.trunnionX + L.trunnionThick * 0.52),
        L.pedTopY + 0.018 * S,
        sz * 0.088 * S
      );
      animGroup.add(tRivet);
    }
  }
  trunnionGeo.dispose();
  bossGeo.dispose();

  const axleSpan = (L.trunnionX + L.trunnionThick * 0.5) * 2;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5],
    [L.rAxle, -axleSpan * 0.5],
    [L.rAxle, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('lever_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // --- Structure Knob: Side Guard Cage, Ratchet Cogwheel & Rear Linkage ---
  if (hasSideGuardCage) {
    const cogPts = makeCogPoints(12, L.rCogOuter, L.rCogInner, 0.46);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.022 * S, 0.004 * S, {
      axis: 'x', bevelSegments: 1
    }));
    const cogMesh = markNamedPart(makeMesh('lever_ratchet_cog', cogGeo, matBrass));
    cogMesh.position.set(-(L.trunnionX + L.trunnionThick * 0.5 + 0.022 * S), L.axleY, 0);
    animGroup.add(cogMesh);
    cogGeo.dispose();

    const pawlPts = [
      [-0.016 * S, 0], [0.068 * S, 0.014 * S], [0.078 * S, -0.008 * S], [0.022 * S, -0.024 * S], [-0.016 * S, -0.016 * S]
    ];
    const pawlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pawlPts, 0.020 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const pawlMesh = markNamedPart(makeMesh('lever_ratchet_pawl', pawlGeo, matIron));
    pawlMesh.position.set(-(L.trunnionX + L.trunnionThick * 0.5 + 0.022 * S), L.axleY + L.rCogOuter + 0.010 * S, -0.056 * S);
    animGroup.add(pawlMesh);
    pawlGeo.dispose();

    const pawlPost = makeStrutBetween(
      'lever_pawl_post',
      [-(L.trunnionX + L.trunnionThick * 0.5 + 0.022 * S), L.pedTopY - 0.012 * S, -0.068 * S],
      [-(L.trunnionX + L.trunnionThick * 0.5 + 0.022 * S), L.axleY + L.rCogOuter + 0.004 * S, -0.062 * S],
      0.014 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(pawlPost);

    // Protective side guard arches outside pedestal width (clear of lever sweep)
    for (const sx of [-1, 1]) {
      const gx = sx * (L.pedW * 0.5 + 0.052 * S);
      const archGeo = makeTaperedTube([
        [gx, L.plinthH - 0.010 * S, -L.pedD * 0.36],
        [gx, L.pedTopY + 0.055 * S, -L.pedD * 0.24],
        [gx, L.pedTopY + 0.088 * S, 0],
        [gx, L.pedTopY + 0.055 * S, L.pedD * 0.24],
        [gx, L.plinthH - 0.010 * S, L.pedD * 0.36]
      ], 0.016 * S, 18, 8, { profile: 'strap', aspect: 0.72, normalHint: [sx, 0, 0] });
      const archMesh = markNamedPart(makeMesh(`lever_guard_arch_${sx > 0 ? 'l' : 'r'}`, archGeo, matIron));
      animGroup.add(archMesh);
      archGeo.dispose();
    }

    // Rear floor-conduit mechanical linkage collar & coupling rod
    const conduitGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.054 * S, 0.028 * S], [0.038 * S, 0.044 * S], [0.038 * S, 0.082 * S], [0, 0.082 * S]
    ], 14));
    const conduitMesh = markNamedPart(makeMesh('lever_rear_conduit', conduitGeo, matIron));
    conduitMesh.rotation.x = -Math.PI * 0.5;
    conduitMesh.position.set(0, L.plinthH + 0.052 * S, -L.pedD * 0.5 + 0.014 * S);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const conduitRing = makeMesh('lever_conduit_ring', new THREE.TorusGeometry(0.040 * S, 0.008 * S, 8, 16), matBrass);
    conduitRing.position.set(0, L.plinthH + 0.052 * S, -L.pedD * 0.5 - 0.052 * S);
    animGroup.add(conduitRing);
  }

  // --- Articulated Lever Arm (Zeroed Rest Pose Pivot + Preview Pull Offset) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [L.pullAngleRad, 0, 0] });

  // Pivot knuckle collar wrapping the horizontal axle
  const knuckleW = (L.trunnionX - L.trunnionThick * 0.5) * 1.56;
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -knuckleW * 0.5],
    [L.rHub, -knuckleW * 0.5],
    [L.rHub, knuckleW * 0.5],
    [0, knuckleW * 0.5]
  ], 16));
  const knuckleMesh = markNamedPart(makeMesh('lever_pivot_knuckle', knuckleGeo, matIron));
  knuckleMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  // Sculpted forged-iron tapered lever shaft
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.65, 0],
    [L.rShaft * 1.48, L.shaftLen * 0.14],
    [L.rShaft * 0.96, L.shaftLen * 0.42],
    [L.rShaft * 1.12, L.shaftLen * 0.78],
    [L.rShaft * 1.42, L.shaftLen * 0.94],
    [L.rShaft * 1.42, L.shaftLen],
    [0, L.shaftLen]
  ], 16));
  const shaftMesh = markNamedPart(makeMesh('lever_arm_shaft', shaftGeo, matIron));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  // Mid-shaft brass collar ring & decorative rivets
  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rShaft * 1.46, -0.028 * S],
    [L.rShaft * 1.58, -0.014 * S],
    [L.rShaft * 1.58, 0.014 * S],
    [L.rShaft * 1.46, 0.028 * S],
    [0, 0.028 * S]
  ], 14));
  const midCollar = markNamedPart(makeMesh('lever_mid_collar', midCollarGeo, matBrass));
  midCollar.position.set(0, L.shaftLen * 0.54, 0);
  leverOffset.add(midCollar);
  midCollarGeo.dispose();

  for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    const sRivet = makeMesh(`shaft_rivet_${Math.round((ang * 180) / Math.PI)}`, boltGeo, matBrass);
    sRivet.position.set(Math.cos(ang) * L.rShaft * 1.56, L.shaftLen * 0.54, Math.sin(ang) * L.rShaft * 1.56);
    leverOffset.add(sRivet);
  }
  boltGeo.dispose();

  // T-bar cross-handle junction housing
  const teeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.074 * S, 0.074 * S, 0.016 * S, 2, 2.3));
  const teeMesh = markNamedPart(makeMesh('lever_handle_tee', teeGeo, matBrass));
  teeMesh.position.set(0, L.shaftLen + 0.022 * S, 0);
  leverOffset.add(teeMesh);
  teeGeo.dispose();

  // Ergonomic leather-wrapped T-handle bar + chunky brass end-caps
  const gripGeo = makeLatheProfile([
    [0, -L.handleSpan * 0.5],
    [L.rGrip * 0.88, -L.handleSpan * 0.5],
    [L.rGrip * 1.08, -L.handleSpan * 0.34],
    [L.rGrip * 0.96, -L.handleSpan * 0.14],
    [L.rGrip * 0.96, L.handleSpan * 0.14],
    [L.rGrip * 1.08, L.handleSpan * 0.34],
    [L.rGrip * 0.88, L.handleSpan * 0.5],
    [0, L.handleSpan * 0.5]
  ], 18);
  const gripMesh = markNamedPart(makeMesh('lever_handle_grip', gripGeo, matGrip));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, L.shaftLen + 0.022 * S, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGrip * 1.16, 0],
    [L.rGrip * 1.24, 0.016 * S],
    [L.rGrip * 1.04, 0.036 * S],
    [L.rGrip * 0.56, 0.048 * S],
    [0, 0.052 * S]
  ], 16));
  for (const sx of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`lever_handle_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass));
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.handleSpan * 0.48), L.shaftLen + 0.022 * S, 0);
    leverOffset.add(cap);
  }
  endCapGeo.dispose();

  // Focal high-contrast pommel rune crystal on top of the T-handle
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.016 * S], [0.030 * S, 0.026 * S], [0, 0.026 * S]
  ], 14));
  const crownMesh = markNamedPart(makeMesh('lever_pommel_crown', crownGeo, matBrass));
  crownMesh.position.set(0, L.shaftLen + 0.054 * S, 0);
  leverOffset.add(crownMesh);
  crownGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 1.15, 0)));
  const pommelGem = markNamedPart(makeMesh('lever_pommel_gem', pommelGemGeo, matRune, false));
  pommelGem.position.set(0, L.shaftLen + 0.094 * S, 0);
  leverOffset.add(pommelGem);
  pommelGemGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', leverOffset, [0, L.shaftLen + 0.128 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.008 * S, L.plinthD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.052 * S, -L.pedD * 0.5 - 0.068 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(baseColliders, {
    name: 'col_lever_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_lever_arm',
    type: 'box',
    parentNode: leverOffset,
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