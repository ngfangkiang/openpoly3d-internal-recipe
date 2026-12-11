// Asset: dungeon_crushing_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic crusher + trigger lever + core_pivot)

export const meta = {
  id: 'dungeon_crushing_block',
  name: 'Dungeon Crushing Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'trigger_lever', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'crusher', 'stone', 'block', 'hazard', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the floor pressure plate beneath the crushing block for bait loot or trap VFX',
    top_stack: 'Top capstone of the overhead winch housing for torches, banners, or small dungeon props',
    slot_1: 'Front arcane sigil face of the moving crusher block for impact or charge VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_basalt',
      options: ['crypt_basalt', 'gilded_sanctum', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.7,
      max: 2.8,
      step: 0.1
    },
    hasIronSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Crypt Basalt Crusher',
      values: { colorway: 'crypt_basalt', accentColor: '', frameHeight: 2.2, hasIronSpikes: true, dropAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat-Anvil Trap',
      values: { colorway: 'obsidian_forge', accentColor: '', frameHeight: 1.7, hasIronSpikes: false, dropAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctum Slammer',
      values: { colorway: 'gilded_sanctum', accentColor: '', frameHeight: 2.8, hasIronSpikes: true, dropAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Surge Crusher',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', frameHeight: 2.3, hasIronSpikes: true, dropAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slammed Gilded Monolith',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF9E2C', frameHeight: 2.0, hasIronSpikes: false, dropAmount: 0.95, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'dungeon_spike_floor_trap',
    'dungeon_lever_pedestal',
    'wall_mounted_torch',
    'dungeon_iron_portcullis'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_basalt', 'gilded_sanctum', 'obsidian_forge'], 'crypt_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.7, 2.8, 2.2);
  const hasIronSpikes = options.hasIronSpikes !== undefined ? Boolean(options.hasIronSpikes) : true;
  const dropAmount = clamp(options.dropAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasIronSpikes, dropAmount, nightMode, scale: scaleVal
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
    crypt_basalt:   { stone: '#737B87', stoneDark: '#4D5460', iron: '#383F49', brass: '#D4A24C', grip: '#C93B4B', rune: '#FF9E2C' },
    gilded_sanctum: { stone: '#A69A86', stoneDark: '#786D5C', iron: '#443E38', brass: '#E2B450', grip: '#B8343E', rune: '#00E5FF' },
    obsidian_forge: { stone: '#444854', stoneDark: '#2E323C', iron: '#5B6472', brass: '#C87D42', grip: '#D94336', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const frameH = frameHeight * S;
  const plinthW = 1.46 * S;
  const plinthH = 0.16 * S;
  const plinthD = 1.18 * S;
  const plateH = 0.026 * S;
  const plinthTopY = plinthH + plateH;
  const blockW = 0.86 * S;
  const blockH = 0.72 * S;
  const blockD = 0.80 * S;
  const pillarW = 0.18 * S;
  const pillarD = 0.24 * S;
  const railX = blockW * 0.5 + 0.14 * S;
  const pillarX = railX + 0.08 * S;
  const beamH = 0.22 * S;
  const beamW = pillarX * 2 + pillarW + 0.14 * S;
  const beamD = 0.42 * S;
  const beamBotY = frameH - beamH;
  const winchH = 0.16 * S;
  const winchTopY = frameH + winchH;
  const spikeDrop = hasIronSpikes ? 0.14 * S : 0.028 * S;
  const raisedBlockY = beamBotY - blockH * 0.5 - 0.08 * S;
  const lowestBlockY = plinthTopY + spikeDrop + blockH * 0.5 + 0.012 * S;
  const maxStroke = Math.max(0.18 * S, raisedBlockY - lowestBlockY);
  const slideY = -dropAmount * maxStroke;
  const leverBoxX = -(plinthW * 0.5 + 0.08 * S);
  const leverBoxY = 0.24 * S;
  const leverBoxZ = 0.18 * S;

  const L = strictLayout({
    S, frameH, plinthW, plinthH, plinthD, plateH, plinthTopY,
    blockW, blockH, blockD, pillarW, pillarD, railX, pillarX,
    beamH, beamW, beamD, beamBotY, winchH, winchTopY,
    spikeDrop, raisedBlockY, lowestBlockY, maxStroke, slideY,
    leverBoxX, leverBoxY, leverBoxZ
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_crusher_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_crusher_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crusher_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crusher_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_crusher_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matRune = makeMat('mat_crusher_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.14,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_basalt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_crusher_stone) matByName.mat_crusher_stone.color.set(p.stone);
    if (matByName.mat_crusher_stone_dark) matByName.mat_crusher_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_crusher_iron) matByName.mat_crusher_iron.color.set(p.iron);
    if (matByName.mat_crusher_brass) matByName.mat_crusher_brass.color.set(p.brass);
    if (matByName.mat_crusher_grip) matByName.mat_crusher_grip.color.set(p.grip);
    if (matByName.mat_crusher_rune) {
      matByName.mat_crusher_rune.color.set(rColor);
      setDayEmissive(matByName.mat_crusher_rune, rColor, 0.24);
      setNightEmissive(matByName.mat_crusher_rune, rColor, 1.45);
    }
  });

  // 1. Static Grounded Stone Impact Plinth & Pressure Plate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, { segments: 2, smoothness: smooth, taper: 0.95 }));
  const plinthMesh = markNamedPart(makeMesh('crusher_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateWellGeo = makeRecessedPanel(L.blockW + 0.08 * S, 0.044 * S, L.blockD + 0.08 * S, 0.045 * S, 0.022 * S, 0.010 * S, { upAxis: '+y' });
  const plateWell = markNamedPart(makeMesh('impact_plate_well', plateWellGeo, matIron));
  plateWell.position.set(0, L.plinthH + 0.004 * S, 0);
  animGroup.add(plateWell);
  plateWellGeo.dispose();

  const platePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.04 * S, L.plateH, L.blockD - 0.04 * S, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  const platePad = markNamedPart(makeMesh('pressure_plate', platePadGeo, matStone));
  platePad.position.set(0, L.plinthH + L.plateH * 0.5, 0);
  animGroup.add(platePad);
  platePadGeo.dispose();

  const matFloorHazard = makeCanvasDecal('mat_crusher_floor_hazard', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.30);
    ctx2d.lineTo(w * 0.70, h * 0.70);
    ctx2d.moveTo(w * 0.70, h * 0.30);
    ctx2d.lineTo(w * 0.30, h * 0.70);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE4A8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAP ZONE', w * 0.5, h - 28, w - 48);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.15 });
  mountSurfaceDecal('pressure_plate_decal', platePad, matFloorHazard, [L.blockW * 0.72, L.blockD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Corner iron anchor clamps on plinth
  const plinthClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH + 0.018 * S, 0.14 * S, 0.014 * S, { segments: 2, smoothness: 2.5 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthClampGeo, matIron);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), L.plinthH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(clampMesh);
    }
  }
  plinthClampGeo.dispose();

  // 2. Twin Stone-and-Iron Guide Pillars, Vertical Guide Rails & Overhead Crossbeam
  const pillarSpanH = L.beamBotY - L.plinthH + 0.04 * S;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, pillarSpanH, L.pillarD, 0.020 * S, { segments: 2, smoothness: smooth, taper: 0.94 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.048 * S, 0.08 * S, L.pillarD + 0.048 * S, 0.012 * S, { segments: 2, smoothness: 2.5 }));
  const buttressPts = [
    [0, 0], [0.22 * S, 0], [0.16 * S, 0.08 * S], [0.04 * S, 0.36 * S], [0, 0.36 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.10 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const rRail = 0.026 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`frame_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(sx * L.pillarX, L.plinthH + pillarSpanH * 0.5 - 0.02 * S, 0);
    animGroup.add(pillar);

    for (const [ci, cy] of [[1, L.plinthH + 0.04 * S], [2, L.beamBotY - 0.04 * S]]) {
      const collar = makeMesh(`pillar_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(sx * L.pillarX, cy, 0);
      animGroup.add(collar);
    }

    const buttress = makeMesh(`pillar_buttress_${tag}`, buttressGeo, matStoneDark);
    buttress.position.set(sx * (L.pillarX + L.pillarW * 0.42), L.plinthH - 0.01 * S, 0);
    if (sx < 0) buttress.rotation.y = Math.PI;
    animGroup.add(buttress);

    // Forged steel vertical guide rails bridging plinth to crossbeam
    makeStrutBetween(
      `guide_rail_${tag}`,
      [sx * L.railX, L.plinthH - 0.01 * S, 0],
      [sx * L.railX, L.beamBotY + 0.02 * S, 0],
      rRail,
      matIron,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    // Horizontal iron tie-brackets anchoring rail to pillar
    for (const [bi, by] of [[1, L.plinthH + pillarSpanH * 0.26], [2, L.plinthH + pillarSpanH * 0.74]]) {
      makeStrutBetween(
        `rail_brace_${tag}_${bi}`,
        [sx * L.pillarX, by, 0],
        [sx * L.railX, by, 0],
        0.020 * S,
        matBrass,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  pillarGeo.dispose(); collarGeo.dispose(); buttressGeo.dispose();

  // Overhead heavy stone-and-iron crossbeam
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.024 * S, { segments: 2, smoothness: smooth }));
  const beamMesh = markNamedPart(makeMesh('overhead_crossbeam', beamGeo, matStoneDark));
  beamMesh.position.set(0, L.frameH - L.beamH * 0.5, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const beamBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.beamH + 0.024 * S, L.beamD + 0.024 * S, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  for (const [bi, bx] of [[1, -L.pillarX], [2, L.pillarX], [3, -0.26 * S], [4, 0.26 * S]]) {
    const bMesh = makeMesh(`beam_iron_band_${bi}`, beamBandGeo, matIron);
    bMesh.position.set(bx, L.frameH - L.beamH * 0.5, 0);
    animGroup.add(bMesh);
  }
  beamBandGeo.dispose();

  // Top Winch Capstone Housing + Side Gears (back_34 & top_down hero detail)
  const winchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.winchH, 0.34 * S, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.88 }));
  const winchMesh = markNamedPart(makeMesh('winch_housing', winchGeo, matIron));
  winchMesh.position.set(0, L.frameH + L.winchH * 0.5 - 0.01 * S, 0);
  animGroup.add(winchMesh);
  winchGeo.dispose();

  const rGearOuter = 0.115 * S;
  const rGearInner = 0.084 * S;
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rGearOuter, rGearInner, 0.48), 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  for (const [gi, gz] of [[1, L.beamD * 0.5 + 0.016 * S], [2, -(L.beamD * 0.5 + 0.016 * S)]]) {
    const cog = markNamedPart(makeMesh(`winch_gear_${gi}`, cogGeo, matBrass));
    cog.position.set(0, L.frameH - L.beamH * 0.45, gz);
    cog.rotation.z = gi * 0.28;
    animGroup.add(cog);
  }
  cogGeo.dispose();

  // Rear counterweight spine on back of crossbeam (back_34 silhouette detail)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.14 * S, 0.014 * S, { segments: 2, smoothness: 2.4 }));
  const rearSpine = makeMesh('crossbeam_rear_housing', spineGeo, matStone);
  rearSpine.position.set(0, L.frameH - L.beamH * 0.5, -(L.beamD * 0.5 + 0.055 * S));
  animGroup.add(rearSpine);
  spineGeo.dispose();

  // 3. Articulated Side Trigger Lever (hinge_mechanism)
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.26 * S, 0.22 * S, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.90 }));
  const leverBase = markNamedPart(makeMesh('trigger_lever_box', leverBaseGeo, matIron));
  leverBase.position.set(L.leverBoxX, 0.13 * S, L.leverBoxZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverBoxX, L.leverBoxY, L.leverBoxZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: dropAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [(dropAmount - 0.5) * 1.15, 0, 0] });

  makeStrutBetween('trigger_lever_arm', [0, -0.02 * S, 0], [0, 0.28 * S, 0], 0.018 * S, matBrass, { embed: 0.01 * S, radialSeg: 8, parent: leverOffset });
  const rKnob = 0.042 * S;
  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(rKnob * 2.2, rKnob * 1.6, rKnob * 1.6, 0.016 * S, { segments: 2, smoothness: 2.2 }));
  const leverKnob = markNamedPart(makeMesh('trigger_lever_handle', knobGeo, matGrip));
  leverKnob.position.set(0, 0.29 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 4. Articulated Crushing Block (prismatic_slide vertical piston)
  const crusherPivot = markNamedPart(mountPivotAtLocal('crusher_block_pivot', animGroup, [0, L.raisedBlockY, 0], {
    role: 'crusher_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.maxStroke, 0] },
    defaultOpenRatio: dropAmount
  }));
  const crusherOffset = makeOffsetGroup(crusherPivot, 'crusher_slide_offset', [0, 0, 0], [0, L.slideY, 0]);

  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.042 * S, { segments: 3, smoothness: smooth, taper: 0.96 }));
  const blockMesh = markNamedPart(makeMesh('crusher_stone_block', blockGeo, matStone));
  blockMesh.position.set(0, 0, 0);
  crusherOffset.add(blockMesh);
  blockGeo.dispose();

  // Top and bottom forged iron bumper collars
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.036 * S, 0.072 * S, L.blockD + 0.036 * S, 0.016 * S, { segments: 2, smoothness: 2.4 }));
  for (const [bi, by] of [[1, L.blockH * 0.5 - 0.042 * S], [2, -(L.blockH * 0.5 - 0.042 * S)]]) {
    const bumper = makeMesh(`block_iron_collar_${bi}`, bumperGeo, matIron);
    bumper.position.set(0, by, 0);
    crusherOffset.add(bumper);
  }
  bumperGeo.dispose();

  // Vertical corner iron straps & 1.5x chunky rivets on all 4 corners
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.blockH - 0.04 * S, 0.068 * S, 0.012 * S, { segments: 2, smoothness: 2.5 }));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`block_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrapGeo, matBrass);
      strap.position.set(sx * (L.blockW * 0.5 - 0.018 * S), 0, sz * (L.blockD * 0.5 - 0.018 * S));
      crusherOffset.add(strap);

      for (const [ri, ry] of [[1, L.blockH * 0.34], [2, -L.blockH * 0.34]]) {
        const rivet = makeMesh(`block_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.blockW * 0.5 - 0.012 * S), ry, sz * (L.blockD * 0.5 + 0.018 * S));
        crusherOffset.add(rivet);
      }
    }
  }
  cornerStrapGeo.dispose(); rivetGeo.dispose();

  // Side Guide Rail Slider Shoes (zero gap around vertical rails)
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.14 * S, 0.016 * S, { segments: 2, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const shoe = markNamedPart(makeMesh(`block_slider_shoe_${tag}`, shoeGeo, matIron));
    shoe.position.set(sx * (L.blockW * 0.5 + 0.08 * S), 0, 0);
    crusherOffset.add(shoe);

    const shoePin = makeMesh(`slider_pin_${tag}`, new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.28 * S, 10), matBrass);
    shoePin.position.set(sx * L.railX, 0, 0);
    crusherOffset.add(shoePin);
  }
  shoeGeo.dispose();

  // Front (+Z) Recessed Arcane Guardian Face & Core Pivot
  const frontRecessGeo = makeRecessedPanel(0.50 * S, 0.36 * S, 0.06 * S, 0.042 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('block_front_faceplate', frontRecessGeo, matStoneDark));
  frontRecess.position.set(0, 0.02 * S, L.blockD * 0.5 + 0.008 * S);
  crusherOffset.add(frontRecess);
  frontRecessGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', crusherOffset, [0, 0.02 * S, L.blockD * 0.5 + 0.026 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('crusher_rune_core', coreGeo, matRune, false));
  coreMesh.scale.set(1.0, 1.35, 0.55);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // Glowing angry brow slits flanking the core crystal
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.024 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const brow = makeMesh(`block_eye_rune_${sx > 0 ? 'l' : 'r'}`, browGeo, matRune, false);
    brow.position.set(sx * 0.135 * S, 0.08 * S, L.blockD * 0.5 + 0.020 * S);
    brow.rotation.z = sx * 0.22;
    crusherOffset.add(brow);
  }
  browGeo.dispose();

  // Front carved sigil decal below the recess
  const matFrontSigil = makeCanvasDecal('mat_crusher_front_sigil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8C06A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARD IV', w * 0.5, h * 0.64, w - 40);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('block_front_sigil_decal', blockMesh, matFrontSigil, [0.38 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, -0.22 * S],
    surfaceOffset: 0.005 * S,
    parent: crusherOffset
  });

  // Back (-Z) Maintenance Hatch & Counterweight Bars (back_34 detail)
  const backHatchGeo = makeRecessedPanel(0.46 * S, 0.38 * S, 0.05 * S, 0.04 * S, 0.028 * S, 0.010 * S, { upAxis: '-z' });
  const backHatch = markNamedPart(makeMesh('block_rear_hatch', backHatchGeo, matIron));
  backHatch.position.set(0, 0, -(L.blockD * 0.5 + 0.008 * S));
  crusherOffset.add(backHatch);
  backHatchGeo.dispose();

  const rearRuneStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const rearRuneStrip = makeMesh('block_rear_rune_strip', rearRuneStripGeo, matRune, false);
  rearRuneStrip.position.set(0, 0, -(L.blockD * 0.5 + 0.016 * S));
  crusherOffset.add(rearRuneStrip);
  rearRuneStripGeo.dispose();

  // Twin Vertical Lifting Plunger Rods (stay embedded in crossbeam at all dropAmount values)
  const plungerLen = L.maxStroke + L.beamH + 0.18 * S;
  const rPlunger = 0.026 * S;
  const capLathe = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.024 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * 0.24 * S;
    makeStrutBetween(
      `lift_plunger_${tag}`,
      [px, L.blockH * 0.5 - 0.02 * S, 0],
      [px, L.blockH * 0.5 + plungerLen, 0],
      rPlunger,
      matBrass,
      { embed: 0.01 * S, radialSeg: 10, parent: crusherOffset }
    );
    const cap = makeMesh(`plunger_stopper_${tag}`, capLathe, matIron);
    cap.position.set(px, L.blockH * 0.5 + plungerLen - 0.01 * S, 0);
    crusherOffset.add(cap);
  }
  capLathe.dispose();

  // Structure Knob: Bottom Crushing Spikes vs. Heavy Flat Anvil Studs
  if (hasIronSpikes) {
    const rSpike = 0.062 * S;
    const spikeH = 0.14 * S;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rSpike, spikeH, 4)));
    const washerGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rSpike * 1.18, rSpike * 1.24, 0.026 * S, 8));
    const gridOffsets = [
      [-0.24, -0.20], [0, -0.20], [0.24, -0.20],
      [-0.24,  0.00], [0,  0.00], [0.24,  0.00],
      [-0.24,  0.20], [0,  0.20], [0.24,  0.20]
    ];
    for (let i = 0; i < gridOffsets.length; i++) {
      const [gx, gz] = gridOffsets[i];
      const tilt = (rand() - 0.5) * 0.04;
      const washer = makeMesh(`crush_spike_washer_${i + 1}`, washerGeo, matBrass);
      washer.position.set(gx * S, -(L.blockH * 0.5 + 0.006 * S), gz * S);
      crusherOffset.add(washer);

      const spike = makeMesh(`crush_spike_${i + 1}`, spikeGeo, matIron);
      spike.position.set(gx * S, -(L.blockH * 0.5 + spikeH * 0.5 + 0.006 * S), gz * S);
      spike.rotation.set(Math.PI + tilt, Math.PI * 0.25, tilt);
      crusherOffset.add(spike);
    }
    spikeGeo.dispose(); washerGeo.dispose();
  } else {
    const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.08 * S, 0.042 * S, L.blockD - 0.08 * S, 0.012 * S, { segments: 2, smoothness: 2.5 }));
    const anvilMesh = markNamedPart(makeMesh('crush_flat_anvil', anvilGeo, matIron));
    anvilMesh.position.set(0, -(L.blockH * 0.5 + 0.008 * S), 0);
    crusherOffset.add(anvilMesh);
    anvilGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.winchTopY - 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', crusherOffset, [0, 0.02 * S, L.blockD * 0.5 + 0.045 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_crusher_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_crusher_block',
    type: 'box',
    parentNode: crusherOffset,
    center: [0, -L.spikeDrop * 0.35, 0],
    halfExtents: [L.blockW * 0.52, (L.blockH + L.spikeDrop) * 0.5, L.blockD * 0.52],
    layer: 'mechanism'
  });
  addAutoCollider(beamMesh, {
    name: 'col_overhead_beam',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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