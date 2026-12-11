// Asset: dungeon_stone_crusher | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Kinetic dungeon stone crusher trap with prismatic drop block, overhead winch gear, and side trip lever.
export const meta = {
  id: 'dungeon_stone_crusher',
  name: 'Dungeon Stone Crusher',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'crusher', 'stone', 'hazard', 'mechanism', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed impact anvil plate beneath the stone crusher block',
    top_stack: 'Top center of the overhead stone lintel for banners, braziers, or small props',
    slot_1: 'Bottom impact point on the moving stone crusher block for slam VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_crypt',
      options: ['mossy_crypt', 'obsidian_forge', 'sandstone_tomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.85,
      max: 2.95,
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
      label: 'Mossy Crypt Crusher',
      values: { colorway: 'mossy_crypt', accentColor: '', frameHeight: 2.35, hasIronSpikes: true, dropAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tomb Press',
      values: { colorway: 'sandstone_tomb', accentColor: '', frameHeight: 1.85, hasIronSpikes: false, dropAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Guillotine',
      values: { colorway: 'obsidian_forge', accentColor: '', frameHeight: 2.95, hasIronSpikes: true, dropAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Armed Crusher',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', frameHeight: 2.45, hasIronSpikes: true, dropAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slammed Sandstone Monolith',
      values: { colorway: 'sandstone_tomb', accentColor: '#FF9E2C', frameHeight: 2.15, hasIronSpikes: false, dropAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_mounted_torch',
    'spiked_floor_grate',
    'iron_dungeon_portcullis'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_crypt', 'obsidian_forge', 'sandstone_tomb'], 'mossy_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.85, 2.95, 2.35);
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
    mossy_crypt:    { stone: '#767E8A', stoneDark: '#4F5763', iron: '#383F48', brass: '#D4A24C', wood: '#7A5230', rune: '#FF9E2C' },
    obsidian_forge: { stone: '#4B505C', stoneDark: '#313640', iron: '#2A2F38', brass: '#C98A3A', wood: '#5B3A24', rune: '#FF3B6B' },
    sandstone_tomb: { stone: '#C4A57B', stoneDark: '#967752', iron: '#433D39', brass: '#E2B44F', wood: '#875B34', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const frameW = 1.62 * S;
  const frameD = 0.78 * S;
  const frameH = frameHeight * S;
  const plinthH = 0.15 * S;
  const anvilH = 0.065 * S;
  const anvilTopY = plinthH + anvilH;
  const pillarW = 0.28 * S;
  const pillarD = 0.54 * S;
  const pillarX = frameW * 0.5 - pillarW * 0.5;
  const pillarInnerX = pillarX - pillarW * 0.5;
  const clearSpan = pillarInnerX * 2;
  const lintelH = 0.30 * S;
  const lintelBotY = frameH - lintelH;
  const lintelTopY = frameH;
  const blockW = clearSpan - 0.12 * S;
  const blockH = 0.66 * S;
  const blockD = frameD + 0.08 * S;
  const spikeH = hasIronSpikes ? 0.14 * S : 0.0;
  const topClearance = 0.08 * S;
  const blockRestY = lintelBotY - topClearance - blockH * 0.5;
  const blockMinY = anvilTopY + 0.025 * S + spikeH + blockH * 0.5;
  const maxStroke = Math.max(0.18 * S, blockRestY - blockMinY);
  const blockCurrentY = blockRestY - dropAmount * maxStroke;
  const winchY = lintelTopY + 0.24 * S;
  const leverX = frameW * 0.5 + 0.30 * S;
  const leverPedH = 0.34 * S;
  const leverY = leverPedH + 0.02 * S;
  const leverZ = 0.12 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, frameW, frameD, frameH, plinthH, anvilH, anvilTopY,
    pillarW, pillarD, pillarX, pillarInnerX, clearSpan,
    lintelH, lintelBotY, lintelTopY,
    blockW, blockH, blockD, spikeH, topClearance,
    blockRestY, blockMinY, maxStroke, blockCurrentY,
    winchY, leverX, leverPedH, leverY, leverZ, smooth, hasIronSpikes
  });

  const matStone = makeMat('mat_crusher_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_crusher_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crusher_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crusher_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_crusher_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRuneCore = makeMat('mat_crusher_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_crusher_stone) matByName.mat_crusher_stone.color.set(p.stone);
    if (matByName.mat_crusher_stone_dark) matByName.mat_crusher_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_crusher_iron) matByName.mat_crusher_iron.color.set(p.iron);
    if (matByName.mat_crusher_brass) matByName.mat_crusher_brass.color.set(p.brass);
    if (matByName.mat_crusher_wood) matByName.mat_crusher_wood.color.set(p.wood);
    if (matByName.mat_crusher_rune) {
      matByName.mat_crusher_rune.color.set(rCol);
      setDayEmissive(matByName.mat_crusher_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_crusher_rune, rCol, 1.45);
    }
  });

  // 1. Stepped Stone Base Plinth & Recessed Impact Anvil
  const frameGroup = makeGroup('crusher_frame_group');
  animGroup.add(frameGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.30 * S, L.plinthH, L.frameD + 0.32 * S, 0.022 * S, { segments: 2, smoothness: L.smooth, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('crusher_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  frameGroup.add(plinthMesh);
  plinthGeo.dispose();

  const anvilGeo = makeRecessedPanel(L.clearSpan - 0.04 * S, L.anvilH, L.frameD + 0.06 * S, 0.075 * S, 0.024 * S, 0.010 * S, { upAxis: '+y' });
  const anvilMesh = markNamedPart(makeMesh('crusher_impact_anvil', anvilGeo, matStone));
  anvilMesh.position.set(0, L.plinthH + L.anvilH * 0.5 - 0.008 * S, 0);
  frameGroup.add(anvilMesh);
  anvilGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_crusher_plate_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.moveTo(w * 0.16, h * 0.5);
    ctx2d.lineTo(w * 0.84, h * 0.5);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.36, metalness: 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('crusher_anvil_rune_plate', anvilMesh, matPlateDecal, [L.clearSpan * 0.64, L.frameD * 0.64], {
    face: '+y', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.0045 * S, parent: frameGroup
  });

  // 2. Twin Monolithic Pillars, Iron Bands, Capitals & Inner Guide Rails
  const pillarSpanH = L.lintelBotY - L.plinthH + 0.04 * S;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, pillarSpanH, L.pillarD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 0.95 }));
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.07 * S, 0.12 * S, L.pillarD + 0.07 * S, 0.018 * S, { segments: 2, smoothness: L.smooth }));
  const capCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.08 * S, 0.13 * S, L.pillarD + 0.08 * S, 0.018 * S, { segments: 2, smoothness: L.smooth }));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.032 * S, 0.068 * S, L.pillarD + 0.032 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, pillarSpanH - 0.06 * S, 0.085 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;
    const pillar = markNamedPart(makeMesh(`crusher_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(px, L.plinthH + pillarSpanH * 0.5 - 0.02 * S, 0);
    frameGroup.add(pillar);

    const baseCollar = makeMesh(`crusher_pillar_base_${tag}`, footCollarGeo, matStoneDark);
    baseCollar.position.set(px, L.plinthH + 0.055 * S, 0);
    frameGroup.add(baseCollar);

    const capCollar = makeMesh(`crusher_pillar_cap_${tag}`, capCollarGeo, matStoneDark);
    capCollar.position.set(px, L.lintelBotY - 0.055 * S, 0);
    frameGroup.add(capCollar);

    for (const [bIdx, frac] of [0.34, 0.66].entries()) {
      const by = L.plinthH + pillarSpanH * frac;
      const band = makeMesh(`crusher_pillar_band_${tag}_${bIdx + 1}`, bandGeo, matIron);
      band.position.set(px, by, 0);
      frameGroup.add(band);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`crusher_pillar_rivet_${tag}_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px, by, sz * (L.pillarD * 0.5 + 0.018 * S));
        frameGroup.add(riv);
      }
    }

    const rail = markNamedPart(makeMesh(`crusher_guide_rail_${tag}`, railGeo, matIron));
    rail.position.set(sx * (L.pillarInnerX - 0.018 * S), L.plinthH + pillarSpanH * 0.5 - 0.01 * S, 0);
    frameGroup.add(rail);
  }
  pillarGeo.dispose(); footCollarGeo.dispose(); capCollarGeo.dispose(); bandGeo.dispose(); railGeo.dispose();

  // 3. Overhead Lintel Crown & Stepped Cap
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.24 * S, L.lintelH, L.pillarD + 0.14 * S, 0.024 * S, { segments: 2, smoothness: L.smooth }));
  const lintelMesh = markNamedPart(makeMesh('crusher_lintel', lintelGeo, matStone));
  lintelMesh.position.set(0, L.lintelBotY + L.lintelH * 0.5, 0);
  frameGroup.add(lintelMesh);
  lintelGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.34 * S, 0.09 * S, L.pillarD + 0.22 * S, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 }));
  const crownMesh = markNamedPart(makeMesh('crusher_lintel_crown', crownGeo, matStoneDark));
  crownMesh.position.set(0, L.lintelTopY - 0.025 * S, 0);
  frameGroup.add(crownMesh);
  crownGeo.dispose();

  const lintelBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.lintelH + 0.024 * S, L.pillarD + 0.17 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    const lBand = makeMesh(`crusher_lintel_strap_${sx > 0 ? 'l' : 'r'}`, lintelBandGeo, matIron);
    lBand.position.set(sx * (L.pillarX * 0.92), L.lintelBotY + L.lintelH * 0.5, 0);
    frameGroup.add(lBand);
  }
  lintelBandGeo.dispose();

  // 4. Overhead Winch Stanchions & Articulated Winch Gear Pivot
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.14 * S, 0], [0.065 * S, 0.28 * S], [-0.065 * S, 0.28 * S]],
    0.055 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const st = makeMesh(`crusher_winch_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matIron);
    st.position.set(sx * 0.26 * S, L.lintelTopY - 0.01 * S, 0);
    frameGroup.add(st);
  }
  stanchionGeo.dispose();

  const winchPivot = markNamedPart(mountPivotAtLocal('winch_gear_pivot', animGroup, [0, L.winchY, 0], {
    role: 'winch_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: dropAmount
  }));
  const winchOffset = makeOffsetGroup(winchPivot, 'winch_rot_offset', { rot: [dropAmount * Math.PI * 1.4, 0, 0] });

  const rDrum = 0.082 * S;
  const drumGeo = makeLatheProfile([
    [0, -0.22 * S], [rDrum, -0.22 * S], [rDrum * 1.08, -0.18 * S],
    [rDrum, -0.14 * S], [rDrum, 0.14 * S],
    [rDrum * 1.08, 0.18 * S], [rDrum, 0.22 * S], [0, 0.22 * S]
  ], 14);
  const drumMesh = markNamedPart(makeMesh('crusher_winch_drum', drumGeo, matWood));
  drumMesh.rotation.z = Math.PI * 0.5;
  winchOffset.add(drumMesh);
  drumGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -0.34 * S], [0.032 * S, -0.34 * S], [0.032 * S, 0.34 * S], [0, 0.34 * S]
  ], 10);
  const axleMesh = makeMesh('crusher_winch_axle', axleGeo, matIron);
  axleMesh.rotation.z = Math.PI * 0.5;
  winchOffset.add(axleMesh);
  axleGeo.dispose();

  const rCogOuter = 0.19 * S;
  const rCogInner = 0.135 * S;
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rCogOuter, rCogInner, 0.45), 0.038 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cog = makeMesh(`crusher_winch_cog_${sx > 0 ? 'l' : 'r'}`, cogGeo, matBrass);
    cog.position.set(sx * 0.18 * S, 0, 0);
    winchOffset.add(cog);
  }
  cogGeo.dispose();

  // Ratchet pawl on left stanchion for silhouette asymmetry
  const pawlMesh = makeStrutBetween('crusher_winch_pawl', [0.18 * S, L.lintelTopY + 0.08 * S, -0.16 * S], [0.18 * S, L.winchY - 0.12 * S, -0.13 * S], [0.018 * S, 0.014 * S], matIron, { embed: 0.015 * S, parent: frameGroup });
  pawlMesh.rotation.z += 0.02;

  // 5. Moving Stone Crusher Block (Prismatic Slide Pivot)
  const crusherPivot = markNamedPart(mountPivotAtLocal('crusher_slide_pivot', animGroup, [0, L.blockRestY, 0], {
    role: 'crusher_drop',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.maxStroke, 0] },
    defaultOpenRatio: dropAmount
  }));
  const crusherOffset = makeOffsetGroup(crusherPivot, 'crusher_drop_offset', { rot: [0, 0, 0], pos: [0, -dropAmount * L.maxStroke, 0] });

  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.036 * S, { segments: 2, smoothness: L.smooth, taper: 1.04 }));
  const blockMesh = markNamedPart(makeMesh('crusher_stone_block', blockGeo, matStone));
  crusherOffset.add(blockMesh);
  blockGeo.dispose();

  // Iron harness bands & corner bumpers on crusher block
  const blockBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.028 * S, 0.075 * S, L.blockD + 0.028 * S, 0.012 * S, { segments: 1, smoothness: 2.8 }));
  for (const [bIdx, by] of [-L.blockH * 0.34, L.blockH * 0.34].entries()) {
    const bBand = makeMesh(`crusher_block_band_${bIdx + 1}`, blockBandGeo, matIron);
    bBand.position.set(0, by, 0);
    crusherOffset.add(bBand);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bRiv = makeMesh(`crusher_block_rivet_${bIdx + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        bRiv.position.set(sx * (L.blockW * 0.42), by, sz * (L.blockD * 0.5 + 0.016 * S));
        crusherOffset.add(bRiv);
      }
    }
  }
  blockBandGeo.dispose();

  // Bronze side guide shoes riding the pillar rails
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.15 * S, 0.012 * S, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    for (const [sIdx, sy] of [-L.blockH * 0.28, L.blockH * 0.28].entries()) {
      const shoe = makeMesh(`crusher_guide_shoe_${sx > 0 ? 'l' : 'r'}_${sIdx + 1}`, shoeGeo, matBrass);
      shoe.position.set(sx * (L.blockW * 0.5 + 0.014 * S), sy, 0);
      crusherOffset.add(shoe);
    }
  }
  shoeGeo.dispose();

  // Front (+Z) & Back (-Z) sculpted keystone relief faces + glowing rune eyes
  const faceFrameGeoF = makeRecessedPanel(L.blockW * 0.62, L.blockH * 0.48, 0.044 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const faceFrameF = markNamedPart(makeMesh('crusher_face_front', faceFrameGeoF, matStoneDark));
  faceFrameF.position.set(0, 0, L.blockD * 0.5 + 0.012 * S);
  crusherOffset.add(faceFrameF);
  faceFrameGeoF.dispose();

  const faceFrameGeoB = makeRecessedPanel(L.blockW * 0.62, L.blockH * 0.48, 0.044 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const faceFrameB = makeMesh('crusher_face_back', faceFrameGeoB, matStoneDark);
  faceFrameB.position.set(0, 0, -L.blockD * 0.5 - 0.012 * S);
  crusherOffset.add(faceFrameB);
  faceFrameGeoB.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`crusher_rune_eye_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matRuneCore, false);
      eye.scale.set(1.25, 0.72, 0.65);
      eye.position.set(sx * 0.14 * S, 0.03 * S, sz * (L.blockD * 0.5 + 0.024 * S));
      crusherOffset.add(eye);
    }
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.50, 0.052 * S, 0.036 * S, 0.010 * S, { segments: 1, smoothness: 2.6 }));
    const brow = makeMesh(`crusher_brow_${sz > 0 ? 'f' : 'b'}`, browGeo, matIron);
    brow.position.set(0, 0.10 * S, sz * (L.blockD * 0.5 + 0.026 * S));
    crusherOffset.add(brow);
    browGeo.dispose();
  }
  eyeGeo.dispose();

  // Front & back warning sigil decal mounted inside the recessed stone face
  const matSigilDecal = makeCanvasDecal('mat_crusher_sigil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.35, metalness: 0.28 });
  mountSurfaceDecal('crusher_front_sigil', faceFrameF, matSigilDecal, [L.blockW * 0.42, 0.095 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.022 * S, offsetUV: [0, -0.08 * S], surfaceOffset: 0.0045 * S, parent: crusherOffset
  });

  // Top chain shackle on crusher block + continuous lifting chain/rod to overhead winch
  const shackleGeo = new THREE.TorusGeometry(0.056 * S, 0.016 * S, 8, 14);
  const shackleMesh = makeMesh('crusher_top_shackle', shackleGeo, matIron);
  shackleMesh.position.set(0, L.blockH * 0.5 + 0.028 * S, 0);
  crusherOffset.add(shackleMesh);
  shackleGeo.dispose();

  const chainStartY = L.blockCurrentY + L.blockH * 0.5 + 0.03 * S;
  const chainEndY = L.winchY;
  makeStrutBetween('crusher_lift_rod', [0, chainStartY, 0], [0, chainEndY, 0], [0.022 * S, 0.022 * S], matIron, { embed: 0.02 * S, parent: animGroup });

  const rChain = 0.036 * S;
  const linkGeo = new THREE.TorusGeometry(rChain, 0.011 * S, 7, 12);
  const chainLen = Math.max(0.12 * S, chainEndY - chainStartY);
  const linkCount = Math.max(2, Math.min(10, Math.floor(chainLen / (0.075 * S))));
  for (let i = 0; i < linkCount; i++) {
    const t = (i + 0.5) / linkCount;
    const link = makeMesh(`crusher_chain_link_${i + 1}`, linkGeo, matIron);
    link.position.set(0, chainStartY + t * chainLen, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    animGroup.add(link);
  }
  linkGeo.dispose();

  // Optional forged iron spikes along underside of crusher block (structure knob)
  if (hasIronSpikes) {
    const rSpike = 0.044 * S;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [rSpike * 1.18, 0.012 * S], [rSpike, 0.028 * S],
      [rSpike * 0.52, -L.spikeH * 0.55], [0, -L.spikeH]
    ], 6)));
    const spikeXs = [-L.blockW * 0.30, 0, L.blockW * 0.30];
    const spikeZs = [-L.blockD * 0.24, L.blockD * 0.24];
    let sIdx = 0;
    for (const sx of spikeXs) {
      for (const sz of spikeZs) {
        sIdx++;
        const spike = makeMesh(`crusher_iron_spike_${sIdx}`, spikeGeo, matIron);
        spike.position.set(sx, -L.blockH * 0.5 + 0.012 * S, sz);
        spike.rotation.y = (rand() - 0.5) * 0.25;
        crusherOffset.add(spike);
      }
    }
    spikeGeo.dispose();
  }

  // 6. Asymmetric Side Trip Lever Pedestal (+X) & Articulated Lever Pivot
  const leverGroup = makeGroup('crusher_lever_station');
  animGroup.add(leverGroup);

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.leverPedH, 0.32 * S, 0.020 * S, { segments: 2, smoothness: L.smooth, taper: 0.88 }));
  const pedMesh = markNamedPart(makeMesh('crusher_lever_pedestal', pedGeo, matStoneDark));
  pedMesh.position.set(L.leverX, L.leverPedH * 0.5, L.leverZ);
  leverGroup.add(pedMesh);
  pedGeo.dispose();

  // Physical iron conduit bridging pedestal to main plinth (zero floating)
  makeStrutBetween('crusher_lever_conduit', [L.frameW * 0.5 + 0.06 * S, 0.08 * S, L.leverZ], [L.leverX - 0.08 * S, 0.08 * S, L.leverZ], [0.028 * S, 0.028 * S], matIron, { embed: 0.03 * S, parent: leverGroup });

  const slotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.045 * S, 0.22 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const slotMesh = makeMesh('crusher_lever_housing', slotGeo, matIron);
  slotMesh.position.set(L.leverX, L.leverPedH + 0.012 * S, L.leverZ);
  leverGroup.add(slotMesh);
  slotGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trip_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: dropAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-0.45 + dropAmount * 0.90, 0, 0] });

  const leverLen = 0.42 * S;
  const shaftGeo = makeLatheProfile([
    [0, -0.02 * S], [0.022 * S, -0.02 * S], [0.018 * S, leverLen], [0, leverLen]
  ], 10);
  const shaftMesh = markNamedPart(makeMesh('crusher_lever_arm', shaftGeo, matIron));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const rKnob = 0.052 * S;
  const knobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rKnob, 1)));
  const knobMesh = makeMesh('crusher_lever_knob', knobGeo, matRuneCore, false);
  knobMesh.position.set(0, leverLen + rKnob * 0.65, 0);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.030 * S, 0.009 * S, 7, 12);
  const collarMesh = makeMesh('crusher_lever_collar', collarGeo, matBrass);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, leverLen - 0.015 * S, 0);
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  rivetGeo.dispose();

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.anvilTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.lintelTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', crusherOffset, [0, -L.blockH * 0.5 - L.spikeH, 0], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider(frameGroup, {
    name: 'col_crusher_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(crusherOffset, {
    name: 'col_crusher_block',
    type: 'box',
    parentNode: crusherOffset,
    layer: 'mechanism'
  });
  addAutoCollider(leverGroup, {
    name: 'col_trip_lever',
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