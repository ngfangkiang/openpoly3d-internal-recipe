// Asset: barricaded_wooden_door | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'barricaded_wooden_door',
  name: 'Barricaded Wooden Door',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_door', 'destructible_barricade', 'customizable_colorway'],
  sceneTags: ['door', 'barricade', 'wooden', 'survival', 'dungeon', 'destructible', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of timber lintel for lanterns, signs, or alarm beacons',
    slot_1: 'Front handle and lock mount for padlocks, chains, or interaction prompts',
    slot_2: 'Rear doorway mount for breach charges, traps, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'fortified_pine', 'charred_ironwood']
    },
    doorWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    plankCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasSecurityBar: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Barricaded Oak Door',
      values: { colorway: 'weathered_oak', doorWidth: 1.10, plankCount: 3, hasSecurityBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Planked Entry',
      values: { colorway: 'fortified_pine', doorWidth: 0.85, plankCount: 1, hasSecurityBar: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Fortified Gate',
      values: { colorway: 'charred_ironwood', doorWidth: 1.35, plankCount: 4, hasSecurityBar: true, openAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Quarantine',
      values: { colorway: 'charred_ironwood', doorWidth: 1.15, plankCount: 3, hasSecurityBar: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cleared Open Doorway',
      values: { colorway: 'fortified_pine', doorWidth: 1.25, plankCount: 0, hasSecurityBar: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_barricade_plank_pile',
    'rusted_crowbar_tool',
    'caged_bulkhead_lantern',
    'reinforced_wooden_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'fortified_pine', 'charred_ironwood'], 'weathered_oak');
  const doorWidth = clamp(options.doorWidth, 0.85, 1.35, 1.10);
  const plankCount = clampInt(options.plankCount, 0, 4, 3);
  const hasSecurityBar = options.hasSecurityBar !== undefined ? Boolean(options.hasSecurityBar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, doorWidth, plankCount, hasSecurityBar, openAmount, nightMode, scale: scaleVal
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
    weathered_oak:    { doorWood: '#8A5B36', frameWood: '#644125', plankWood: '#B5834B', stone: '#6E7580', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    fortified_pine:   { doorWood: '#9C6F42', frameWood: '#724E2D', plankWood: '#C99B63', stone: '#7C828B', iron: '#464E59', brass: '#CFA052', glow: '#FFB84D' },
    charred_ironwood: { doorWood: '#524136', frameWood: '#3A2E27', plankWood: '#8C6846', stone: '#58606B', iron: '#2D333B', brass: '#B88940', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const openW = doorWidth * S;
  const openH = 2.02 * S;
  const threshH = 0.085 * S;
  const jambW = 0.16 * S;
  const frameD = 0.24 * S;
  const lintelH = 0.20 * S;
  const frameW = openW + jambW * 2;
  const lintelY = threshH + openH + lintelH * 0.5;
  const leafGap = 0.012 * S;
  const leafW = openW - leafGap * 2;
  const leafH = openH - 0.014 * S;
  const leafD = 0.068 * S;
  const hingeX = -openW * 0.5 + leafGap;
  const hingeY = threshH + 0.008 * S;
  const hingeZ = -leafD * 0.5;

  const L = strictLayout({
    S, smoothVal, openW, openH, threshH, jambW, frameD, lintelH,
    frameW, lintelY, leafGap, leafW, leafH, leafD, hingeX, hingeY, hingeZ,
    plankCount, hasSecurityBar
  });

  const matDoorWood = makeMat('mat_door_wood', 'wood_natural', { color: pal.doorWood, roughness: 0.76, metalness: 0.03, weathering: 'subtle' });
  const matFrameWood = makeMat('mat_frame_wood', 'wood_natural', { color: pal.frameWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
  const matPlankWood = makeMat('mat_barricade_wood', 'wood_natural', { color: pal.plankWood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
  const matStone = makeMat('mat_stone_base', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.doorWood);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frameWood);
    if (matByName.mat_barricade_wood) matByName.mat_barricade_wood.color.set(p.plankWood);
    if (matByName.mat_stone_base) matByName.mat_stone_base.color.set(p.stone);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.45);
    }
  });

  // 1. Primary Timber Frame & Stone Threshold
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.14 * S, L.threshH, L.frameD + 0.10 * S, 0.015 * S, 2, L.smoothVal));
  const threshMesh = markNamedPart(makeMesh('door_threshold', threshGeo, matStone));
  threshMesh.position.set(0, L.threshH * 0.5, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const jambH = L.openH + 0.03 * S;
  const jambGeo = makeRoundedBox(L.jambW, jambH, L.frameD, 0.014 * S, 2, L.smoothVal);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW + 0.028 * S, 0.14 * S, L.frameD + 0.028 * S, 0.012 * S, 1, 2.6));
  const jambL = markNamedPart(makeMesh('frame_jamb_l', jambGeo, matFrameWood));
  const jambR = markNamedPart(makeMesh('frame_jamb_r', jambGeo, matFrameWood));
  for (const [sideTag, sx, jambMesh] of [['l', -1, jambL], ['r', 1, jambR]]) {
    const jx = sx * (L.openW * 0.5 + L.jambW * 0.5);
    jambMesh.position.set(jx, L.threshH - 0.012 * S + jambH * 0.5, 0);
    animGroup.add(jambMesh);

    const collar = makeMesh(`jamb_foot_${sideTag}`, footCollarGeo, matStone);
    collar.position.set(jx, L.threshH + 0.062 * S, 0);
    animGroup.add(collar);
  }
  jambGeo.dispose();
  footCollarGeo.dispose();

  const lintelW = L.frameW + 0.18 * S;
  const lintelGeo = makeRoundedBox(lintelW, L.lintelH, L.frameD + 0.024 * S, 0.016 * S, 2, L.smoothVal);
  const lintelMesh = markNamedPart(makeMesh('frame_lintel', lintelGeo, matFrameWood));
  lintelMesh.position.set(0, L.lintelY, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.lintelH + 0.018 * S, L.frameD + 0.044 * S, 0.010 * S, 1, 2.8));
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.12 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const cap = makeMesh(`frame_lintel_cap_${sideTag}`, capGeo, matIron);
    cap.position.set(sx * (lintelW * 0.5 - 0.022 * S), L.lintelY, 0);
    animGroup.add(cap);

    for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
      const cPlate = makeMesh(`frame_bracket_${sideTag}_${fzTag}`, cornerPlateGeo, matIron);
      cPlate.position.set(sx * (L.openW * 0.5 + L.jambW * 0.5), L.threshH + L.openH - 0.02 * S, sz * (L.frameD * 0.5 + 0.008 * S));
      animGroup.add(cPlate);

      const rv = makeMesh(`frame_bracket_rivet_${sideTag}_${fzTag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.openW * 0.5 + L.jambW * 0.5), L.threshH + L.openH - 0.02 * S, sz * (L.frameD * 0.5 + 0.016 * S));
      animGroup.add(rv);
    }
  }
  capGeo.dispose();
  cornerPlateGeo.dispose();

  // 2. Articulated Hinged Door Leaf (opens inward -Z around +Y, zero clip with front barricade)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.48, 0] });

  const vertPlankCount = 5;
  const singlePlankW = (L.leafW - 0.006 * S * (vertPlankCount - 1)) / vertPlankCount;
  const leafPlankBaseGeo = makeRoundedBox(singlePlankW, L.leafH, L.leafD, 0.008 * S, 1, L.smoothVal);
  let heroDoorPlank = null;
  for (let i = 0; i < vertPlankCount; i++) {
    const px = singlePlankW * 0.5 + i * (singlePlankW + 0.006 * S);
    const zJitter = (rand() - 0.5) * 0.004 * S;
    const pMesh = makeMesh(`door_leaf_plank_${i}`, leafPlankBaseGeo, matDoorWood);
    pMesh.position.set(px, L.leafH * 0.5, L.leafD * 0.5 + zJitter);
    doorOffset.add(pMesh);
    if (i === 2) heroDoorPlank = pMesh;
  }
  leafPlankBaseGeo.dispose();

  // Front & rear horizontal battens + rear diagonal Z-brace
  const battenGeo = makeRoundedBox(L.leafW - 0.04 * S, 0.13 * S, 0.024 * S, 0.007 * S, 1, L.smoothVal);
  const battenYs = [L.leafH * 0.18, L.leafH * 0.80];
  for (const [bIdx, by] of battenYs.entries()) {
    const bf = makeMesh(`door_batten_f_${bIdx}`, battenGeo, matFrameWood);
    bf.position.set(L.leafW * 0.5, by, L.leafD + 0.008 * S);
    doorOffset.add(bf);

    const bb = makeMesh(`door_batten_b_${bIdx}`, battenGeo, matFrameWood);
    bb.position.set(L.leafW * 0.5, by, -0.008 * S);
    doorOffset.add(bb);

    for (const [rIdx, rxFrac] of [0.14, 0.50, 0.86].entries()) {
      const rvf = makeMesh(`door_batten_rivet_f_${bIdx}_${rIdx}`, rivetGeo, matIron);
      rvf.position.set(L.leafW * rxFrac, by, L.leafD + 0.021 * S);
      doorOffset.add(rvf);
    }
  }
  battenGeo.dispose();

  const zBrace = makeStrutBetween(
    'door_rear_z_brace',
    [0.08 * S, battenYs[0] + 0.04 * S, -0.012 * S],
    [L.leafW - 0.08 * S, battenYs[1] - 0.04 * S, -0.012 * S],
    0.036 * S,
    matFrameWood,
    { embed: 0.015 * S, radialSeg: 8, parent: doorOffset }
  );
  zBrace.scale.set(1, 1, 0.45);

  // Recessed vision slit / peephole with iron bars
  const peepW = 0.24 * S;
  const peepH = 0.18 * S;
  const peepY = L.leafH * 0.72;
  const peepGeo = bakeConvexEdgeHighlight(makeRecessedPanel(peepW, peepH, 0.032 * S, 0.028 * S, 0.018 * S, 0.006 * S, { face: '+z' }));
  const peepMesh = markNamedPart(makeMesh('door_peep_frame', peepGeo, matIron));
  peepMesh.position.set(L.leafW * 0.5, peepY, L.leafD + 0.010 * S);
  doorOffset.add(peepMesh);
  peepGeo.dispose();

  const peepBarGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, peepH - 0.036 * S, 8);
  for (const [gbIdx, gxOff] of [-0.042 * S, 0.042 * S].entries()) {
    const bar = makeMesh(`door_peep_bar_${gbIdx}`, peepBarGeo, matIron);
    bar.position.set(L.leafW * 0.5 + gxOff, peepY, L.leafD + 0.018 * S);
    doorOffset.add(bar);
  }
  peepBarGeo.dispose();

  // Forged iron strap hinges & knuckles anchored on pivot axis
  const strapLen = Math.min(L.leafW * 0.46, 0.48 * S);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.072 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const rKnuckle = 0.022 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.12 * S, 10);
  for (const [hIdx, hy] of [L.leafH * 0.18, L.leafH * 0.80].entries()) {
    const strapF = markNamedPart(makeMesh(`door_hinge_strap_f_${hIdx}`, strapGeo, matIron));
    strapF.position.set(strapLen * 0.5, hy, L.leafD + 0.022 * S);
    doorOffset.add(strapF);

    const strapB = makeMesh(`door_hinge_strap_b_${hIdx}`, strapGeo, matIron);
    strapB.position.set(strapLen * 0.5, hy, -0.022 * S);
    doorOffset.add(strapB);

    const knuckle = makeMesh(`door_hinge_knuckle_${hIdx}`, knuckleGeo, matBrass);
    knuckle.position.set(0, hy, 0);
    doorOffset.add(knuckle);
  }
  strapGeo.dispose();
  knuckleGeo.dispose();

  // Lock escutcheon, front/rear handles & glowing lock status pin
  const handleX = L.leafW - 0.13 * S;
  const handleY = L.leafH * 0.47;
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.095 * S], [0.048 * S, 0.095 * S], [0.040 * S, -0.085 * S], [0, -0.115 * S], [-0.040 * S, -0.085 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlateF = markNamedPart(makeMesh('door_lock_plate_f', lockPlateGeo, matIron));
  lockPlateF.position.set(handleX, handleY, L.leafD + 0.006 * S);
  doorOffset.add(lockPlateF);
  const lockPlateB = makeMesh('door_lock_plate_b', lockPlateGeo, matIron);
  lockPlateB.position.set(handleX, handleY, -0.006 * S);
  doorOffset.add(lockPlateB);
  lockPlateGeo.dispose();

  const rHandle = 0.048 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 16);
  const handleF = markNamedPart(makeMesh('door_handle_f', handleRingGeo, matBrass));
  handleF.position.set(handleX, handleY - 0.025 * S, L.leafD + 0.032 * S);
  handleF.rotation.x = 0.25;
  doorOffset.add(handleF);
  const handleB = makeMesh('door_handle_b', handleRingGeo, matBrass);
  handleB.position.set(handleX, handleY - 0.025 * S, -0.032 * S);
  handleB.rotation.x = -0.25;
  doorOffset.add(handleB);
  handleRingGeo.dispose();

  const lockGlowGeo = new THREE.OctahedronGeometry(0.016 * S, 0);
  const lockGlow = makeMesh('door_lock_indicator', lockGlowGeo, matGlow, false);
  lockGlow.position.set(handleX, handleY + 0.045 * S, L.leafD + 0.022 * S);
  doorOffset.add(lockGlow);
  lockGlowGeo.dispose();

  // 3. Nailed-On Barricade Planks (0..4, front +Z frame face, staggered Z to prevent Z-fighting)
  const plankPresets = [
    { yFrac: 0.54, tiltDeg: -7.5, lenScale: 1.06, w: 0.145 * S, zTier: 0 },
    { yFrac: 0.34, tiltDeg: 5.8,  lenScale: 1.02, w: 0.135 * S, zTier: 1 },
    { yFrac: 0.72, tiltDeg: 8.5,  lenScale: 1.04, w: 0.130 * S, zTier: 2 },
    { yFrac: 0.20, tiltDeg: -4.2, lenScale: 1.00, w: 0.125 * S, zTier: 3 }
  ];
  const rNailHead = 0.014 * S;
  const nailShaftGeo = new THREE.CylinderGeometry(0.006 * S, 0.005 * S, 0.055 * S, 6);
  const nailHeadGeo = new THREE.CylinderGeometry(rNailHead, rNailHead * 0.85, 0.010 * S, 8);
  let heroBarricadePlank = null;

  for (let pIdx = 0; pIdx < L.plankCount; pIdx++) {
    const cfg = plankPresets[pIdx];
    const pLen = (L.openW + L.jambW * 1.45) * cfg.lenScale;
    const pThick = 0.030 * S;
    const pGeo = makeRoundedBox(pLen, cfg.w, pThick, 0.007 * S, 1, 2.5, 0.97);
    const pMesh = markNamedPart(makeMesh(`barricade_plank_${pIdx}`, pGeo, matPlankWood));
    const py = L.threshH + L.openH * cfg.yFrac;
    const pz = L.frameD * 0.5 + 0.014 * S + cfg.zTier * 0.036 * S;
    const tiltRad = (cfg.tiltDeg * Math.PI) / 180;
    pMesh.position.set(0, py, pz);
    pMesh.rotation.z = tiltRad;
    animGroup.add(pMesh);
    pGeo.dispose();

    if (pIdx === 0) heroBarricadePlank = pMesh;

    const jambSpanX = L.openW * 0.5 + L.jambW * 0.45;
    for (const [nTag, sx] of [['l', -1], ['r', 1]]) {
      const nx = sx * jambSpanX;
      const ny = py + Math.tan(tiltRad) * nx;
      const nShaft = makeMesh(`barricade_nail_shaft_${pIdx}_${nTag}`, nailShaftGeo, matIron);
      nShaft.rotation.x = Math.PI * 0.5;
      nShaft.position.set(nx, ny, pz - 0.004 * S);
      animGroup.add(nShaft);

      const nHead = makeMesh(`barricade_nail_head_${pIdx}_${nTag}`, nailHeadGeo, matIron);
      nHead.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.14;
      nHead.position.set(nx, ny, pz + pThick * 0.5 + 0.007 * S);
      animGroup.add(nHead);
    }
  }
  nailShaftGeo.dispose();
  nailHeadGeo.dispose();

  // Warning stencil decal on hero barricade plank (or door leaf if cleared)
  const matStencilDecal = makeCanvasDecal('mat_barricade_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#24292F';
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 20, 0);
      ctx2d.lineTo(sx - 12, h);
      ctx2d.lineTo(sx - 32, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#24292F';
    ctx2d.fillRect(28, 16, w - 56, h - 32);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(32, 20, w - 64, h - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.52, w - 84);
  }, { width: 512, height: 128, roughness: 0.62, metalness: 0.04 });

  if (heroBarricadePlank) {
    mountSurfaceDecal('barricade_warning_decal', heroBarricadePlank, matStencilDecal, [0.46 * S, 0.105 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else if (heroDoorPlank) {
    mountSurfaceDecal('barricade_warning_decal', doorOffset.children[2], matStencilDecal, [0.16 * S, 0.045 * S], {
      face: '+z',
      offsetUV: [0, 0.06 * S],
      surfaceOffset: 0.0045 * S,
      parent: doorOffset
    });
  }

  // 4. Optional Security Header Bar, Bulkhead Lantern & Padlock
  if (L.hasSecurityBar) {
    const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.06 * S, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.8));
    for (const [hzTag, sz] of [['f', 1], ['b', -1]]) {
      const hBar = markNamedPart(makeMesh(`security_header_bar_${hzTag}`, headerBarGeo, matIron));
      hBar.position.set(0, L.lintelY, sz * (L.frameD * 0.5 + 0.022 * S));
      animGroup.add(hBar);
    }
    headerBarGeo.dispose();

    for (const [gTag, sx] of [['l', -1], ['r', 1]]) {
      makeStrutBetween(
        `security_gusset_${gTag}`,
        [sx * (L.openW * 0.5 + L.jambW * 0.5), L.threshH + L.openH - 0.28 * S, L.frameD * 0.5 + 0.012 * S],
        [sx * (L.openW * 0.5 - 0.22 * S), L.lintelY - 0.02 * S, L.frameD * 0.5 + 0.012 * S],
        0.018 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Asymmetric caged bulkhead warning lantern on upper-right lintel (+Z)
    const lx = L.openW * 0.32;
    const ly = L.lintelY + 0.01 * S;
    const lz = L.frameD * 0.5 + 0.065 * S;
    const rLantern = 0.048 * S;

    const lBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.16 * S, 0.030 * S, 0.008 * S, 1, 2.8));
    const lBack = markNamedPart(makeMesh('security_lantern_mount', lBackGeo, matIron));
    lBack.position.set(lx, ly, L.frameD * 0.5 + 0.028 * S);
    animGroup.add(lBack);
    lBackGeo.dispose();

    const lCoreGeo = new THREE.CylinderGeometry(rLantern * 0.55, rLantern * 0.55, 0.088 * S, 12);
    const lCore = makeMesh('security_lantern_core', lCoreGeo, matGlow, false);
    lCore.position.set(lx, ly, lz);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    const lGlassGeo = new THREE.CylinderGeometry(rLantern, rLantern, 0.115 * S, 14);
    const lGlass = markNamedPart(makeMesh('security_lantern_glass', lGlassGeo, matGlass, false));
    lGlass.position.set(lx, ly, lz);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCapGeo = new THREE.CylinderGeometry(rLantern * 1.18, rLantern * 1.18, 0.022 * S, 12);
    for (const [cTag, sy] of [['top', 1], ['bot', -1]]) {
      const lCap = makeMesh(`security_lantern_cap_${cTag}`, lCapGeo, matBrass);
      lCap.position.set(lx, ly + sy * 0.064 * S, lz);
      animGroup.add(lCap);
    }
    lCapGeo.dispose();

    // Heavy padlock mounted on door leaf beneath handle
    const padBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.074 * S, 0.032 * S, 0.010 * S, 1, 2.6));
    const padBody = markNamedPart(makeMesh('security_padlock_body', padBodyGeo, matBrass));
    padBody.position.set(handleX, handleY - 0.135 * S, L.leafD + 0.026 * S);
    doorOffset.add(padBody);
    padBodyGeo.dispose();

    const padShackleGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12, Math.PI);
    const padShackle = makeMesh('security_padlock_shackle', padShackleGeo, matIron);
    padShackle.position.set(handleX, handleY - 0.098 * S, L.leafD + 0.026 * S);
    doorOffset.add(padShackle);
    padShackleGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.threshH + L.openH + L.lintelH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', doorOffset, [handleX, handleY, L.leafD + 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.threshH + L.openH * 0.52, -L.frameD * 0.5 - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(jambL, { name: 'col_jamb_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(jambR, { name: 'col_jamb_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(lintelMesh, { name: 'col_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOffset, { name: 'col_door_leaf', type: 'box', parentNode: doorOffset, layer: 'prop' });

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