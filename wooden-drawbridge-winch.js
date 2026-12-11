// Asset: wooden_drawbridge_winch | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval gatehouse windlass with A-frame timber cheeks, rotary chain drum, ratchet pawl lever & optional lantern beam.

export const meta = {
  id: 'wooden_drawbridge_winch',
  name: 'Wooden Drawbridge Winch',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'rotary_winch', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'castle', 'drawbridge', 'winch', 'crank', 'mechanism', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front fairlead chain anchor where the drawbridge chain exits toward the gate',
    top_stack: 'Top tie-beam or rear crossbeam shelf for mounting a lantern, crest, or small prop',
    interior_socket: 'Base plinth deck beneath the windlass drum for spare chain coils or oil cans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'castle_oak',
      options: ['castle_oak', 'ironbound_keep', 'mossy_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    winchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.38,
      step: 0.05
    },
    hasOverheadBeam: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankTurn: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Castle Oak Winch',
      values: { colorway: 'castle_oak', accentColor: '', winchWidth: 1.12, hasOverheadBeam: true, crankTurn: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Windlass',
      values: { colorway: 'ironbound_keep', accentColor: '', winchWidth: 0.88, hasOverheadBeam: false, crankTurn: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gatehouse Winch',
      values: { colorway: 'castle_oak', accentColor: '#FF9E2C', winchWidth: 1.38, hasOverheadBeam: true, crankTurn: 0.4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Gatehouse',
      values: { colorway: 'ironbound_keep', accentColor: '#00E5FF', winchWidth: 1.18, hasOverheadBeam: true, crankTurn: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Ruin Field Winch',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', winchWidth: 1.24, hasOverheadBeam: false, crankTurn: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'castle_portcullis_gate',
    'wall_mounted_torch',
    'wooden_dungeon_crate',
    'iron_chain_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['castle_oak', 'ironbound_keep', 'mossy_ruin'], 'castle_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const winchWidth = clamp(options.winchWidth, 0.88, 1.38, 1.12);
  const hasOverheadBeam = options.hasOverheadBeam !== undefined ? Boolean(options.hasOverheadBeam) : true;
  const crankTurn = clamp(options.crankTurn, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, winchWidth, hasOverheadBeam, crankTurn, nightMode, scale: scaleVal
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
    castle_oak:     { wood: '#8E5B32', darkWood: '#633E20', stone: '#78808C', iron: '#3A414C', brass: '#D4A24C', rope: '#C8A872', grip: '#A8323E', glow: '#FF9E2C' },
    ironbound_keep: { wood: '#5D4533', darkWood: '#412F22', stone: '#5F6773', iron: '#2C323C', brass: '#B8C4D0', rope: '#B49B74', grip: '#2F6FD6', glow: '#00E5FF' },
    mossy_ruin:     { wood: '#705A3C', darkWood: '#4E412C', stone: '#68766A', iron: '#3E4348', brass: '#C49A48', rope: '#B8A070', grip: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.castle_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = winchWidth * S;
  const plinthW = frameW + 0.34 * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.06 * S;
  const sillH = 0.11 * S;
  const sillW = 0.13 * S;
  const sillD = plinthD - 0.12 * S;
  const cheekX = frameW * 0.5 - sillW * 0.5;
  const axleY = plinthH + sillH + 0.62 * S;
  const rAxle = 0.044 * S;
  const rDrum = 0.155 * S;
  const drumLen = frameW - sillW * 2.15;
  const rRatchet = 0.22 * S;
  const ratchetX = -(cheekX + sillW * 0.5 + 0.055 * S);
  const crankX = cheekX + sillW * 0.5 + 0.075 * S;
  const crankArmLen = 0.34 * S;
  const topBeamY = axleY + 0.62 * S;
  const fairleadZ = plinthD * 0.5 - 0.11 * S;
  const sm = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, frameW, plinthW, plinthH, plinthD, sillH, sillW, sillD,
    cheekX, axleY, rAxle, rDrum, drumLen, rRatchet, ratchetX,
    crankX, crankArmLen, topBeamY, fairleadZ, sm,
    hasOverheadBeam: hasOverheadBeam ? 1 : 0
  });

  const matWood = makeMat('mat_winch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_winch_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matDrumWood = makeMat('mat_winch_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, aoAxis: 'radial_x'
  });
  const matStone = makeMat('mat_winch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_winch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSpinIron = makeMat('mat_winch_spin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matBrass = makeMat('mat_winch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSpinBrass = makeMat('mat_winch_spin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
  });
  const matRope = makeMat('mat_winch_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matRopeSpin = makeMat('mat_winch_rope_spin', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_x'
  });
  const matGrip = makeMat('mat_winch_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.56, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_winch_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_winch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.castle_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_winch_wood) matByName.mat_winch_wood.color.set(p.wood);
    if (matByName.mat_winch_dark_wood) matByName.mat_winch_dark_wood.color.set(p.darkWood);
    if (matByName.mat_winch_drum_wood) matByName.mat_winch_drum_wood.color.set(p.wood);
    if (matByName.mat_winch_stone) matByName.mat_winch_stone.color.set(p.stone);
    if (matByName.mat_winch_iron) matByName.mat_winch_iron.color.set(p.iron);
    if (matByName.mat_winch_spin_iron) matByName.mat_winch_spin_iron.color.set(p.iron);
    if (matByName.mat_winch_brass) matByName.mat_winch_brass.color.set(p.brass);
    if (matByName.mat_winch_spin_brass) matByName.mat_winch_spin_brass.color.set(p.brass);
    if (matByName.mat_winch_rope) matByName.mat_winch_rope.color.set(p.rope);
    if (matByName.mat_winch_rope_spin) matByName.mat_winch_rope_spin.color.set(p.rope);
    if (matByName.mat_winch_grip) matByName.mat_winch_grip.color.set(p.grip);
    if (matByName.mat_winch_glow) {
      matByName.mat_winch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_winch_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_winch_glow, gHex, 1.65);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, L.sm, 0.96));
  const plinthMesh = markNamedPart(makeMesh('winch_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.8));
  const boltGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const plate = makeMesh(`winch_anchor_plate_${tag}`, cornerPlateGeo, matIron);
      plate.position.set(sx * (L.plinthW * 0.5 - 0.10 * S), L.plinthH + 0.006 * S, sz * (L.plinthD * 0.5 - 0.10 * S));
      animGroup.add(plate);
      const bolt = makeMesh(`winch_anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.10 * S), L.plinthH + 0.018 * S, sz * (L.plinthD * 0.5 - 0.10 * S));
      animGroup.add(bolt);
    }
  }
  cornerPlateGeo.dispose();

  const sillY = L.plinthH - 0.008 * S + L.sillH * 0.5;
  const sillGeo = makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.018 * S, 2, L.sm);
  const crossTieLen = L.frameW - L.sillW * 1.65;
  const crossTieGeo = makeRoundedBox(crossTieLen, L.sillH - 0.020 * S, 0.11 * S, 0.015 * S, 2, L.sm);
  for (const sz of [-1, 1]) {
    const tie = markNamedPart(makeMesh(`winch_floor_tie_${sz > 0 ? 'f' : 'b'}`, crossTieGeo, matDarkWood));
    tie.position.set(0, sillY - 0.004 * S, sz * (L.sillD * 0.34));
    animGroup.add(tie);
  }
  crossTieGeo.dispose();

  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW + 0.044 * S, 0.14 * S, 0.22 * S, 0.022 * S, 2, 2.6));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW + 0.024 * S, 0.055 * S, 0.13 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const legSpreadZ = L.sillD * 0.34;
  const legBotY = sillY + L.sillH * 0.35;
  const legTopY = L.axleY - 0.02 * S;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cx = sx * L.cheekX;

    const sill = markNamedPart(makeMesh(`winch_sill_${side}`, sillGeo, matDarkWood));
    sill.position.set(cx, sillY, 0);
    sill.rotation.z = (rand() - 0.5) * 0.02;
    animGroup.add(sill);

    for (const sz of [-1, 1]) {
      const legName = `winch_aframe_leg_${side}_${sz > 0 ? 'f' : 'b'}`;
      makeStrutBetween(
        legName,
        [cx, legBotY, sz * legSpreadZ],
        [cx, legTopY, sz * 0.042 * S],
        [0.056 * S, 0.048 * S],
        matWood,
        { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
      );
      const footBracket = makeMesh(`winch_foot_strap_${side}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
      footBracket.position.set(cx, sillY + 0.02 * S, sz * legSpreadZ);
      animGroup.add(footBracket);
    }

    const midBraceY = legBotY + (legTopY - legBotY) * 0.42;
    const midBraceGeo = makeRoundedBox(L.sillW - 0.018 * S, 0.082 * S, legSpreadZ * 1.24, 0.014 * S, 2, L.sm);
    const midBrace = makeMesh(`winch_mid_brace_${side}`, midBraceGeo, matDarkWood);
    midBrace.position.set(cx, midBraceY, 0);
    animGroup.add(midBrace);
    midBraceGeo.dispose();

    const pillow = markNamedPart(makeMesh(`winch_bearing_pillow_${side}`, pillowGeo, matIron));
    pillow.position.set(cx, L.axleY, 0);
    animGroup.add(pillow);

    for (const sz of [-1, 1]) {
      const capBolt = makeMesh(`winch_bearing_bolt_${side}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      capBolt.position.set(cx, L.axleY + 0.068 * S, sz * 0.065 * S);
      animGroup.add(capBolt);
    }

    const cheekRivet = makeMesh(`winch_cheek_rivet_${side}`, rivetGeo, matBrass);
    cheekRivet.position.set(cx + sx * (L.sillW * 0.5 + 0.008 * S), midBraceY, 0);
    animGroup.add(cheekRivet);
  }
  sillGeo.dispose();
  pillowGeo.dispose();
  strapGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
    role: 'winch_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: crankTurn
  }));
  const drumOffset = makeOffsetGroup(gearPivot, 'winch_drum_turn_offset', { rot: [crankTurn * Math.PI * 2, 0, 0] });

  const axleSpan = Math.abs(L.ratchetX) + L.crankX + 0.08 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5],
    [L.rAxle, -axleSpan * 0.5],
    [L.rAxle, axleSpan * 0.5],
    [0, axleSpan * 0.5]
  ], 12);
  axleGeo.rotateZ(-Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('winch_main_axle', axleGeo, matSpinIron));
  axleMesh.position.set((L.crankX + L.ratchetX) * 0.5, 0, 0);
  drumOffset.add(axleMesh);
  axleGeo.dispose();

  const halfDrum = L.drumLen * 0.5;
  const drumGeo = makeLatheProfile([
    [0, -halfDrum],
    [L.rDrum * 1.24, -halfDrum],
    [L.rDrum * 1.24, -halfDrum + 0.045 * S],
    [L.rDrum * 0.96, -halfDrum + 0.055 * S],
    [L.rDrum * 1.03, 0],
    [L.rDrum * 0.96, halfDrum - 0.055 * S],
    [L.rDrum * 1.24, halfDrum - 0.045 * S],
    [L.rDrum * 1.24, halfDrum],
    [0, halfDrum]
  ], 16);
  drumGeo.rotateZ(-Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('winch_drum_barrel', drumGeo, matDrumWood));
  drumOffset.add(drumMesh);
  drumGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rDrum * 1.24, 0.016 * S, 8, 18);
  hoopGeo.rotateY(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hoop = makeMesh(`winch_drum_hoop_${sx > 0 ? 'l' : 'r'}`, hoopGeo, matSpinIron);
    hoop.position.set(sx * (halfDrum - 0.022 * S), 0, 0);
    drumOffset.add(hoop);
  }
  hoopGeo.dispose();

  const rRope = 0.028 * S;
  const coilCount = 6;
  const coilSpan = L.drumLen - 0.16 * S;
  for (let i = 0; i < coilCount; i++) {
    const u = coilCount > 1 ? i / (coilCount - 1) : 0.5;
    const cx = -coilSpan * 0.5 + u * coilSpan;
    const rCoil = L.rDrum * 1.01 + rRope * (0.82 + 0.12 * Math.sin(u * Math.PI));
    const coilGeo = new THREE.TorusGeometry(rCoil, rRope, 8, 18);
    coilGeo.rotateY(Math.PI * 0.5);
    const coilMesh = makeMesh(`winch_rope_coil_${i + 1}`, coilGeo, matRopeSpin);
    coilMesh.position.set(cx, 0, 0);
    drumOffset.add(coilMesh);
    coilGeo.dispose();
  }

  const cogPts = makeCogPoints(12, L.rRatchet, L.rRatchet * 0.78, 0.44);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.056 * S, 0.008 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const ratchetMesh = markNamedPart(makeMesh('winch_ratchet_gear', ratchetGeo, matSpinIron));
  ratchetMesh.position.set(L.ratchetX, 0, 0);
  drumOffset.add(ratchetMesh);
  ratchetGeo.dispose();

  const ratchetHubGeo = makeLatheProfile([
    [0, -0.044 * S], [0.075 * S, -0.044 * S], [0.075 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  ratchetHubGeo.rotateZ(-Math.PI * 0.5);
  const ratchetHub = makeMesh('winch_ratchet_hub', ratchetHubGeo, matSpinBrass);
  ratchetHub.position.set(L.ratchetX, 0, 0);
  drumOffset.add(ratchetHub);
  ratchetHubGeo.dispose();

  const crankHubGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.11 * S, 0.016 * S, 2, 2.6);
  const crankHub = makeMesh('winch_crank_hub', crankHubGeo, matSpinBrass);
  crankHub.position.set(L.crankX, 0, 0);
  drumOffset.add(crankHub);
  crankHubGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.crankArmLen + 0.06 * S, 0.068 * S, 0.012 * S, 2, 2.6));
  const crankArm = markNamedPart(makeMesh('winch_crank_arm', crankArmGeo, matSpinIron));
  crankArm.position.set(L.crankX + 0.012 * S, L.crankArmLen * 0.5, 0);
  drumOffset.add(crankArm);
  crankArmGeo.dispose();

  const handleLen = 0.21 * S;
  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.022 * S],
    [0.034 * S, 0.045 * S],
    [0.038 * S, handleLen * 0.55],
    [0.030 * S, handleLen - 0.025 * S],
    [0.036 * S, handleLen - 0.010 * S],
    [0, handleLen]
  ], 12);
  handleGeo.rotateZ(-Math.PI * 0.5);
  const handleMesh = markNamedPart(makeMesh('winch_crank_handle', handleGeo, matDrumWood));
  handleMesh.position.set(L.crankX + 0.020 * S, L.crankArmLen, 0);
  drumOffset.add(handleMesh);
  handleGeo.dispose();

  const pawlPivotY = L.axleY + L.rRatchet + 0.055 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ratchetX, pawlPivotY, -0.075 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 18] },
    defaultOpenRatio: crankTurn > 0 ? 0.35 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_engage_offset', {
    rot: [crankTurn > 0 ? -0.32 : 0, 0, 0]
  });

  const pawlBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.16 * S, 0.010 * S, 2, 2.6));
  const pawlBody = markNamedPart(makeMesh('winch_pawl_dog', pawlBodyGeo, matIron));
  pawlBody.position.set(0, -0.018 * S, 0.052 * S);
  leverOffset.add(pawlBody);
  pawlBodyGeo.dispose();

  const leverBarLen = 0.34 * S;
  makeStrutBetween('winch_brake_lever_bar', [0, 0, 0], [0, leverBarLen, -0.10 * S], [0.018 * S, 0.015 * S], matIron, {
    embed: 0.018 * S, radialSeg: 8, parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.045 * S], [0.030 * S, 0.125 * S], [0.022 * S, 0.145 * S], [0, 0.150 * S]
  ], 10);
  const leverGrip = markNamedPart(makeMesh('winch_lever_grip', gripGeo, matGrip));
  leverGrip.position.set(0, leverBarLen - 0.03 * S, -0.092 * S);
  leverGrip.rotation.x = -0.28;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const pawlMount = makeMesh('winch_pawl_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.095 * S, 0.014 * S, 2, 2.6)), matIron);
  pawlMount.position.set(-L.cheekX - 0.04 * S, pawlPivotY, -0.075 * S);
  animGroup.add(pawlMount);

  const lockGem = markNamedPart(makeMesh('winch_lock_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGlow, false));
  lockGem.position.set(L.ratchetX - 0.032 * S, pawlPivotY, -0.075 * S);
  animGroup.add(lockGem);

  const fairleadY = L.plinthH + L.sillH + 0.06 * S;
  const fairleadPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.088 * S, 0.012 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const fPost = makeMesh(`winch_fairlead_post_${sx > 0 ? 'l' : 'r'}`, fairleadPostGeo, matIron);
    fPost.position.set(sx * 0.15 * S, L.plinthH + 0.075 * S, L.fairleadZ);
    animGroup.add(fPost);
  }
  fairleadPostGeo.dispose();

  const rollerGeo = makeLatheProfile([[0, -0.15 * S], [0.042 * S, -0.15 * S], [0.042 * S, 0.15 * S], [0, 0.15 * S]], 12);
  rollerGeo.rotateZ(-Math.PI * 0.5);
  const fairleadRoller = markNamedPart(makeMesh('winch_fairlead_roller', rollerGeo, matBrass));
  fairleadRoller.position.set(0, fairleadY, L.fairleadZ);
  animGroup.add(fairleadRoller);
  rollerGeo.dispose();

  makeStrutBetween(
    'winch_lead_rope',
    [0, L.axleY + L.rDrum * 0.92, 0.04 * S],
    [0, fairleadY + 0.036 * S, L.fairleadZ + 0.08 * S],
    [rRope * 0.88, rRope * 0.88],
    matRope,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const shackleGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 14);
  const shackle = makeMesh('winch_front_shackle', shackleGeo, matIron);
  shackle.position.set(0, fairleadY + 0.025 * S, L.fairleadZ + 0.11 * S);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const rearAnchor = markNamedPart(makeMesh('winch_rear_anchor', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.14 * S, 0.018 * S, 2, L.sm)), matDarkWood));
  rearAnchor.position.set(0, L.plinthH + 0.075 * S, -L.plinthD * 0.38);
  animGroup.add(rearAnchor);

  const spareCoilGeo = new THREE.TorusGeometry(0.095 * S, 0.026 * S, 8, 16);
  spareCoilGeo.rotateX(Math.PI * 0.5);
  for (let c = 0; c < 2; c++) {
    const sc = makeMesh(`winch_spare_coil_${c + 1}`, spareCoilGeo, matRope);
    sc.position.set(0.24 * S, L.plinthH + 0.024 * S + c * 0.044 * S, -L.plinthD * 0.34);
    animGroup.add(sc);
  }
  spareCoilGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_winch_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATE #2 · 4T', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.32 });
  mountSurfaceDecal('winch_rear_spec_plate', rearAnchor, matRearPlate, [0.24 * S, 0.10 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasOverheadBeam) {
    const extH = L.topBeamY - L.axleY - 0.04 * S;
    const extGeo = makeRoundedBox(L.sillW * 0.86, extH, L.sillW * 0.86, 0.016 * S, 2, L.sm);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const extPost = markNamedPart(makeMesh(`winch_upper_post_${side}`, extGeo, matWood));
      extPost.position.set(sx * L.cheekX, L.axleY + 0.05 * S + extH * 0.5, 0);
      animGroup.add(extPost);

      makeStrutBetween(
        `winch_knee_brace_${side}`,
        [sx * L.cheekX, L.topBeamY - 0.24 * S, 0],
        [sx * (L.cheekX - 0.22 * S), L.topBeamY - 0.02 * S, 0],
        [0.032 * S, 0.032 * S],
        matDarkWood,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }
    extGeo.dispose();

    const beamW = L.frameW + 0.28 * S;
    const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.13 * S, 0.16 * S, 0.022 * S, 2, L.sm));
    const topBeam = markNamedPart(makeMesh('winch_overhead_beam', topBeamGeo, matDarkWood));
    topBeam.position.set(0, L.topBeamY, 0);
    animGroup.add(topBeam);
    topBeamGeo.dispose();

    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.12 * S, 0.11 * S], [0.12 * S, 0.11 * S], [0.105 * S, -0.04 * S], [0, -0.14 * S], [-0.105 * S, -0.04 * S]],
      0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const crestPlaque = markNamedPart(makeMesh('winch_crest_plaque', shieldGeo, matBrass));
    crestPlaque.position.set(0, L.topBeamY - 0.01 * S, 0.088 * S);
    animGroup.add(crestPlaque);
    shieldGeo.dispose();

    const matHeraldry = makeCanvasDecal('mat_winch_heraldry', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: '#3B2314',
        primaryColor: pal.brass,
        accentColor: glowHex,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('winch_crest_decal', crestPlaque, matHeraldry, [0.14 * S, 0.14 * S], {
      face: '+z',
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const lanternX = -(L.frameW * 0.5 + 0.10 * S);
    const lanternY = L.topBeamY - 0.21 * S;
    makeStrutBetween('winch_lantern_chain', [lanternX, L.topBeamY - 0.02 * S, 0.04 * S], [lanternX, lanternY + 0.08 * S, 0.04 * S], [0.010 * S, 0.010 * S], matIron, {
      embed: 0.016 * S, radialSeg: 6, parent: animGroup
    });
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.056 * S, 0.048 * S], [0.016 * S, 0.072 * S], [0, 0.080 * S]], 8);
    const lanternCap = markNamedPart(makeMesh('winch_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(lanternX, lanternY + 0.042 * S, 0.04 * S);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlass = makeMesh('winch_lantern_glass', makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.016 * S, 1, 2.6), matGlass, false);
    lanternGlass.position.set(lanternX, lanternY - 0.016 * S, 0.04 * S);
    animGroup.add(lanternGlass);

    const lanternCore = makeMesh('winch_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), matGlow, false);
    lanternCore.position.set(lanternX, lanternY - 0.018 * S, 0.04 * S);
    animGroup.add(lanternCore);

    const lanternBase = makeMesh('winch_lantern_base', makeRoundedBox(0.12 * S, 0.028 * S, 0.12 * S, 0.008 * S, 1, 2.8), matIron);
    lanternBase.position.set(lanternX, lanternY - 0.082 * S, 0.04 * S);
    animGroup.add(lanternBase);
  }

  boltGeo.dispose();
  rivetGeo.dispose();

  addSocket('slot_1', animGroup, [0, fairleadY + 0.025 * S, L.fairleadZ + 0.13 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    hasOverheadBeam ? [0, L.topBeamY + 0.065 * S, 0] : [0, L.plinthH + 0.155 * S, -L.plinthD * 0.38],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_winch_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_winch_body',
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