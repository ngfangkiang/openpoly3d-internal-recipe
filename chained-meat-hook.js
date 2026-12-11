// Asset: chained_meat_hook | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy dungeon overhead timber-beam hoist with ratchet lever, forged iron chain, swivel collar, optional spreader bar, and stylized curved meat hook.

export const meta = {
  id: 'chained_meat_hook',
  name: 'Chained Meat Hook',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'kinetic_trap_trigger', 'hang_anchor', 'customizable_colorway'],
  sceneTags: ['dungeon', 'hook', 'chain', 'butcher', 'hoist', 'prop', 'fantasy', 'iron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inner cradle of the primary meat hook for hanging loot, lanterns, or props',
    top_stack: 'Top center of the overhead mounting beam for stacking or ceiling alignment',
    slot_1: 'Left spreader hook cradle when the twin-hook spreader bar is active',
    slot_2: 'Right spreader hook cradle when the twin-hook spreader bar is active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'gilded_butcher']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainLinks: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 9,
      step: 1
    },
    hasSpreaderBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -0.5,
      max: 0.5,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Dungeon Hook',
      values: { colorway: 'forged_iron', accentColor: '', chainLinks: 6, hasSpreaderBar: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Single Hook',
      values: { colorway: 'rusted_crypt', accentColor: '', chainLinks: 4, hasSpreaderBar: false, swingAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Butcher Hoist',
      values: { colorway: 'gilded_butcher', accentColor: '', chainLinks: 9, hasSpreaderBar: true, swingAngle: 0.2, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Ember Crypt Hook',
      values: { colorway: 'rusted_crypt', accentColor: '#FF9E2C', chainLinks: 7, hasSpreaderBar: true, swingAngle: -0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Single Meat Hook',
      values: { colorway: 'gilded_butcher', accentColor: '#00E5FF', chainLinks: 8, hasSpreaderBar: false, swingAngle: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackle',
    'butcher_chopping_block',
    'hanging_iron_brazier',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'gilded_butcher'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainLinks = clampInt(options.chainLinks, 4, 9, 6);
  const hasSpreaderBar = options.hasSpreaderBar !== undefined ? Boolean(options.hasSpreaderBar) : true;
  const swingAngle = clamp(options.swingAngle, -0.5, 0.5, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainLinks, hasSpreaderBar, swingAngle, nightMode, scale: scaleVal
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
    forged_iron:    { wood: '#6E4726', leather: '#5A3A22', iron: '#3A414A', steel: '#9BA7B5', brass: '#D4A24C', rune: '#FF9E2C' },
    rusted_crypt:   { wood: '#4D3628', leather: '#472E20', iron: '#4B3A35', steel: '#847B78', brass: '#B67B43', rune: '#FF3B6B' },
    gilded_butcher: { wood: '#875730', leather: '#663820', iron: '#2F343D', steel: '#B8C4D0', brass: '#E2B44F', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const hookDrop = 0.44 * S;
  const swivelH = 0.14 * S;
  const linkHalfH = 0.068 * S;
  const linkHalfW = 0.036 * S;
  const rLink = 0.013 * S;
  const linkStep = 0.095 * S;
  const chainLen = (chainLinks - 1) * linkStep + linkHalfH * 1.15;
  const shackleDrop = 0.12 * S;
  const winchH = 0.22 * S;
  const beamW = 0.68 * S;
  const beamH = 0.16 * S;
  const beamD = 0.20 * S;
  const drumHalfW = 0.13 * S;
  const rDrum = 0.065 * S;
  const rRivet = 0.012 * S;
  const spreaderHalfW = 0.24 * S;

  const hookBottomY = 0.04 * S;
  const hookPivotY = hookBottomY + hookDrop + swivelH;
  const shacklePinY = hookPivotY + chainLen;
  const winchY = shacklePinY + shackleDrop + winchH * 0.45;
  const beamCenterY = winchY + winchH * 0.55 + beamH * 0.48;
  const beamTopY = beamCenterY + beamH * 0.5;

  const L = strictLayout({
    S, chainLinks, hasSpreaderBar,
    hookDrop, swivelH, linkHalfH, linkHalfW, rLink, linkStep, chainLen,
    shackleDrop, winchH, beamW, beamH, beamD, drumHalfW, rDrum, rRivet, spreaderHalfW,
    hookBottomY, hookPivotY, shacklePinY, winchY, beamCenterY, beamTopY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matWood = makeMat('mat_beam_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_grip_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bright_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matRune = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const cRune = rHex(applied.accentColor, p.rune);
    if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.wood);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_bright_steel) matByName.mat_bright_steel.color.set(p.steel);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(cRune);
      setDayEmissive(matByName.mat_rune_core, cRune, 0.20);
      setNightEmissive(matByName.mat_rune_core, cRune, 1.40);
    }
  });

  // 1. Overhead Timber Beam & Forged Mounting Saddle
  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.022 * S, 2, smooth);
  const beamMesh = markNamedPart(makeMesh('mount_timber_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamCenterY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.beamH + 0.022 * S, L.beamD + 0.024 * S, 0.010 * S, 2, 2.5));
  const topLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`beam_iron_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sx * (L.beamW * 0.34), L.beamCenterY, 0);
    animGroup.add(strap);

    const topLug = makeMesh(`beam_top_lug_${tag}`, topLugGeo, matBrass);
    topLug.position.set(sx * (L.beamW * 0.34), L.beamTopY + 0.012 * S, 0);
    animGroup.add(topLug);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`beam_strap_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.beamW * 0.34), L.beamCenterY, sz * (L.beamD * 0.5 + 0.013 * S));
      animGroup.add(rv);
    }
  }
  strapGeo.dispose();
  topLugGeo.dispose();

  const saddlePts = [
    [-0.105 * S, 0.115 * S], [0.105 * S, 0.115 * S],
    [0.095 * S, -0.02 * S], [0.068 * S, -0.115 * S],
    [-0.068 * S, -0.115 * S], [-0.095 * S, -0.02 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.032 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`winch_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron));
    cheek.position.set(sx * (L.drumHalfW + 0.004 * S), L.winchY + 0.015 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const frontBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drumHalfW * 2 + 0.05 * S, 0.085 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const frontBridge = markNamedPart(makeMesh('winch_front_bridge', frontBridgeGeo, matIron));
  frontBridge.position.set(0, L.winchY + 0.055 * S, 0.088 * S);
  animGroup.add(frontBridge);

  const rearBridge = makeMesh('winch_rear_bridge', frontBridgeGeo, matIron);
  rearBridge.position.set(0, L.winchY + 0.055 * S, -0.088 * S);
  animGroup.add(rearBridge);
  frontBridgeGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_foundry_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8C068';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON HOIST IV', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('winch_foundry_plate', frontBridge, matFoundryDecal, [0.18 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drumProfile = [
    [0, -L.drumHalfW],
    [L.rDrum * 1.18, -L.drumHalfW],
    [L.rDrum * 1.18, -L.drumHalfW * 0.78],
    [L.rDrum * 0.86, -L.drumHalfW * 0.72],
    [L.rDrum * 0.86, L.drumHalfW * 0.72],
    [L.rDrum * 1.18, L.drumHalfW * 0.78],
    [L.rDrum * 1.18, L.drumHalfW],
    [0, L.drumHalfW]
  ];
  const drumGeo = makeLatheProfile(drumProfile, 18);
  const drumMesh = markNamedPart(makeMesh('winch_drum', drumGeo, matSteel));
  drumMesh.rotation.z = Math.PI * 0.5;
  drumMesh.position.set(0, L.winchY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const gearPts = makeCogPoints(12, L.rDrum * 1.32, L.rDrum * 0.96, 0.44);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.026 * S, 0.004 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const gearMesh = markNamedPart(makeMesh('winch_ratchet_gear', gearGeo, matBrass));
  gearMesh.position.set(L.drumHalfW + 0.028 * S, L.winchY, 0);
  animGroup.add(gearMesh);
  gearGeo.dispose();

  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const pawlMesh = makeMesh('winch_ratchet_pawl', pawlGeo, matSteel);
  pawlMesh.position.set(L.drumHalfW + 0.028 * S, L.winchY + 0.078 * S, -0.045 * S);
  pawlMesh.rotation.x = 0.42;
  animGroup.add(pawlMesh);
  pawlGeo.dispose();

  const runeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const runeBezel = makeMesh('winch_rune_bezel', runeBezelGeo, matBrass);
  runeBezel.position.set(0, L.winchY + 0.055 * S, -0.105 * S);
  animGroup.add(runeBezel);
  runeBezelGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const winchRuneGem = markNamedPart(makeMesh('winch_rune_gem', runeGemGeo, matRune, false));
  winchRuneGem.position.set(0, L.winchY + 0.055 * S, -0.118 * S);
  animGroup.add(winchRuneGem);

  // 2. Articulated Ratchet Release Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.drumHalfW + 0.044 * S, L.winchY, 0], {
    role: 'ratchet_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [swingAngle * 0.5, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.018 * S], [0.032 * S, -0.018 * S], [0.036 * S, 0.012 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const leverHub = makeMesh('lever_hub_cap', leverHubGeo, matIron);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.02 * S], [0.018 * S, -0.02 * S], [0.014 * S, 0.16 * S], [-0.014 * S, 0.16 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('lever_arm', leverArmGeo, matSteel));
  leverArm.position.set(0.016 * S, 0, 0);
  leverArm.rotation.x = 0.58;
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.006 * S], [0.026 * S, 0.045 * S], [0.024 * S, 0.095 * S], [0.028 * S, 0.115 * S], [0, 0.122 * S]
  ], 14);
  const leverGrip = makeMesh('lever_leather_grip', gripGeo, matLeather);
  leverGrip.position.set(0.016 * S, 0.128 * S, 0.084 * S);
  leverGrip.rotation.x = 0.58;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 3. Clevis Shackle Bridge (Winch -> Chain)
  const shacklePts = [
    [-0.046 * S, L.winchY - 0.03 * S, 0],
    [-0.046 * S, L.shacklePinY + 0.055 * S, 0],
    [-0.036 * S, L.shacklePinY - 0.008 * S, 0],
    [0.036 * S, L.shacklePinY - 0.008 * S, 0],
    [0.046 * S, L.shacklePinY + 0.055 * S, 0],
    [0.046 * S, L.winchY - 0.03 * S, 0]
  ];
  const shackleBowGeo = makeTaperedTube(shacklePts, 0.015 * S, 18, 8, { profile: 'round' });
  const shackleBow = markNamedPart(makeMesh('winch_clevis_shackle', shackleBowGeo, matIron));
  animGroup.add(shackleBow);
  shackleBowGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.068 * S], [0.022 * S, -0.068 * S], [0.022 * S, -0.052 * S],
    [0.014 * S, -0.048 * S], [0.014 * S, 0.048 * S],
    [0.022 * S, 0.052 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const shacklePin = makeMesh('winch_shackle_pin', pinGeo, matBrass);
  shacklePin.rotation.z = Math.PI * 0.5;
  shacklePin.position.set(0, L.shacklePinY, 0);
  animGroup.add(shacklePin);
  pinGeo.dispose();

  // 4. Swinging Chain Assembly (chain_pivot)
  const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', animGroup, [0, L.shacklePinY, 0], {
    role: 'chain_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-35, 35] },
    idleMotion: { swayAmpDeg: 4, swayHz: 0.45 }
  }));
  const chainOffset = makeOffsetGroup(chainPivot, 'chain_offset', { rot: [0, 0, swingAngle] });

  const linkLoopPts = [];
  const linkSamples = 16;
  for (let s = 0; s < linkSamples; s++) {
    const a = (s / linkSamples) * Math.PI * 2;
    const lx = Math.cos(a) * L.linkHalfW;
    const ly = Math.sin(a) * L.linkHalfH;
    linkLoopPts.push([lx, ly, 0]);
  }
  const linkGeo = makeTaperedTube(linkLoopPts, L.rLink, 16, 7, { closed: true, profile: 'round' });

  for (let i = 0; i < L.chainLinks; i++) {
    const linkMesh = makeMesh(`chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matIron : matSteel);
    linkMesh.position.set(0, -(L.linkHalfH * 0.72) - i * L.linkStep, 0);
    linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5);
    chainOffset.add(linkMesh);
  }
  linkGeo.dispose();

  // 5. Swivel Collar & Stylized Forged Meat Hook (hook_pivot)
  const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', chainOffset, [0, -L.chainLen, 0], {
    role: 'hook_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-25, 25] }
  }));
  const hookOffset = makeOffsetGroup(hookPivot, 'hook_offset', { rot: [0, 0, -swingAngle * 0.35] });

  const eyeLoopPts = [];
  for (let s = 0; s < 14; s++) {
    const a = (s / 14) * Math.PI * 2;
    eyeLoopPts.push([Math.cos(a) * 0.032 * S, Math.sin(a) * 0.044 * S, 0]);
  }
  const swivelEyeGeo = makeTaperedTube(eyeLoopPts, 0.012 * S, 14, 7, { closed: true, profile: 'round' });
  const swivelEye = makeMesh('hook_swivel_eye', swivelEyeGeo, matIron);
  swivelEye.position.set(0, -0.012 * S, 0);
  swivelEye.rotation.y = (L.chainLinks % 2) * (Math.PI * 0.5);
  hookOffset.add(swivelEye);
  swivelEyeGeo.dispose();

  const swivelProfile = [
    [0, -L.swivelH],
    [0.030 * S, -L.swivelH],
    [0.044 * S, -L.swivelH * 0.78],
    [0.044 * S, -L.swivelH * 0.56],
    [0.032 * S, -L.swivelH * 0.45],
    [0.038 * S, -L.swivelH * 0.25],
    [0.024 * S, -0.025 * S],
    [0, -0.025 * S]
  ];
  const swivelGeo = makeLatheProfile(swivelProfile, 16);
  const swivelMesh = markNamedPart(makeMesh('hook_swivel_housing', swivelGeo, matIron));
  hookOffset.add(swivelMesh);
  swivelGeo.dispose();

  const bearingGeo = makeLatheProfile([
    [0, -L.swivelH * 0.76],
    [0.050 * S, -L.swivelH * 0.76],
    [0.050 * S, -L.swivelH * 0.58],
    [0, -L.swivelH * 0.58]
  ], 16);
  const bearingMesh = makeMesh('hook_brass_collar', bearingGeo, matBrass);
  hookOffset.add(bearingMesh);
  bearingGeo.dispose();

  // Localized glowing forge-rune tag mounted on swivel front
  const tagPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.036 * S], [0.032 * S, 0.036 * S], [0.026 * S, -0.032 * S], [0, -0.052 * S], [-0.026 * S, -0.032 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const tagPlate = markNamedPart(makeMesh('hook_rune_tag', tagPlateGeo, matBrass));
  tagPlate.position.set(0, -L.swivelH * 0.68, 0.048 * S);
  hookOffset.add(tagPlate);
  tagPlateGeo.dispose();

  const tagGem = makeMesh('hook_rune_gem', runeGemGeo, matRune, false);
  tagGem.position.set(0, -L.swivelH * 0.68, 0.060 * S);
  tagGem.scale.setScalar(0.82);
  hookOffset.add(tagGem);
  runeGemGeo.dispose();

  // Primary Heavy J-Curved Forged Meat Hook
  const hTop = -L.swivelH + 0.018 * S;
  const hookPts = [
    [0, hTop, 0],
    [0, hTop - 0.095 * S, 0.005 * S],
    [0, hTop - 0.195 * S, -0.022 * S],
    [0, hTop - 0.295 * S, -0.065 * S],
    [0, hTop - 0.378 * S, -0.050 * S],
    [0, hTop - 0.422 * S, 0.015 * S],
    [0, hTop - 0.415 * S, 0.098 * S],
    [0, hTop - 0.362 * S, 0.155 * S],
    [0, hTop - 0.286 * S, 0.168 * S],
    [0, hTop - 0.222 * S, 0.132 * S]
  ];
  const hookRadii = [
    0.023 * S, 0.022 * S, 0.024 * S, 0.026 * S, 0.025 * S,
    0.023 * S, 0.020 * S, 0.016 * S, 0.011 * S, 0.004 * S
  ];
  const mainHookGeo = makeTaperedTube(hookPts, hookRadii, 26, 10, { profile: 'round' });
  const mainHookMesh = markNamedPart(makeMesh('meat_hook_primary', mainHookGeo, matIron));
  hookOffset.add(mainHookMesh);
  mainHookGeo.dispose();

  const barbCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.6));
  const barbCollar = makeMesh('meat_hook_spine_band', barbCollarGeo, matBrass);
  barbCollar.position.set(0, hTop - 0.245 * S, -0.044 * S);
  barbCollar.rotation.x = 0.36;
  hookOffset.add(barbCollar);
  barbCollarGeo.dispose();

  const barbPts = [
    [0, hTop - 0.258 * S, 0.155 * S],
    [0, hTop - 0.285 * S, 0.118 * S],
    [0, hTop - 0.268 * S, 0.140 * S]
  ];
  const barbGeo = makeTaperedTube(barbPts, [0.012 * S, 0.005 * S, 0.009 * S], 8, 7, { profile: 'round' });
  const barbMesh = makeMesh('meat_hook_barb', barbGeo, matSteel);
  hookOffset.add(barbMesh);
  barbGeo.dispose();

  // 6. Optional Twin-Hook Spreader Crossbar (hasSpreaderBar structure knob)
  if (L.hasSpreaderBar) {
    const yokeY = -L.swivelH * 0.88;
    const yokePts = [
      [-L.spreaderHalfW, yokeY - 0.042 * S, 0],
      [-L.spreaderHalfW * 0.55, yokeY - 0.012 * S, 0],
      [0, yokeY, 0],
      [L.spreaderHalfW * 0.55, yokeY - 0.012 * S, 0],
      [L.spreaderHalfW, yokeY - 0.042 * S, 0]
    ];
    const yokeGeo = makeTaperedTube(yokePts, [0.016 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.016 * S], 18, 8, {
      profile: 'rect', aspect: 1.25
    });
    const yokeMesh = markNamedPart(makeMesh('spreader_crossbar', yokeGeo, matIron));
    hookOffset.add(yokeMesh);
    yokeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.052 * S, 0.008 * S, 1, 2.5));
    const sideHookPts = [
      [0, 0.015 * S, 0],
      [0, -0.055 * S, -0.012 * S],
      [0, -0.125 * S, -0.026 * S],
      [0, -0.168 * S, 0.014 * S],
      [0, -0.155 * S, 0.068 * S],
      [0, -0.108 * S, 0.082 * S],
      [0, -0.075 * S, 0.062 * S]
    ];
    const sideHookRadii = [0.014 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.011 * S, 0.008 * S, 0.0035 * S];
    const sideHookGeo = makeTaperedTube(sideHookPts, sideHookRadii, 18, 8, { profile: 'round' });

    for (const [idx, sx] of [[-1, -1], [1, 1]].entries()) {
      const sideTag = sx[0] > 0 ? 'l' : 'r';
      const xPos = sx[0] * L.spreaderHalfW;
      const clampMesh = makeMesh(`spreader_end_clamp_${sideTag}`, clampGeo, matBrass);
      clampMesh.position.set(xPos, yokeY - 0.044 * S, 0);
      hookOffset.add(clampMesh);

      const sHook = markNamedPart(makeMesh(`side_meat_hook_${sideTag}`, sideHookGeo, matSteel));
      sHook.position.set(xPos, yokeY - 0.055 * S, 0);
      sHook.rotation.y = sx[0] * 0.35;
      hookOffset.add(sHook);

      addSocket(`slot_${idx + 1}`, hookOffset, [xPos, yokeY - 0.195 * S, 0.022 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
      });
    }
    clampGeo.dispose();
    sideHookGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', hookOffset, [0, hTop - 0.365 * S, 0.048 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([beamMesh, frontBridge, drumMesh], {
    name: 'col_hoist_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chainOffset, {
    name: 'col_chain_column',
    type: 'capsule',
    parentNode: chainOffset,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(hookOffset, {
    name: 'col_meat_hook',
    type: 'box',
    parentNode: hookOffset,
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