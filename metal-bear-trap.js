// Asset: metal_bear_trap | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Articulated forged-metal bear trap with interlocking staggered jaws, twin leaf springs, pressure pan trigger, and optional anchor chain.
// Rig: hinge_mechanism (lid_pivot rear jaw, jaw_front_pivot front jaw, lever_pivot trigger pan)

export const meta = {
  id: 'metal_bear_trap',
  name: 'Metal Bear Trap',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'armed_or_sprung', 'customizable_colorway'],
  sceneTags: ['trap', 'bear_trap', 'metal', 'trigger', 'hazard', 'dungeon', 'hunting', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center pressure pan anchor for bait, lure pickups, or hazard status VFX',
    top_stack: 'Upper trap jaw clearance anchor for overhead warning or impact VFX',
    slot_1: 'Anchor chain swivel loop for tethering to terrain or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_hunter', 'brass_steampunk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.04
    },
    hasAnchorChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerRatio: {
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
      label: 'Armed Forged Iron Trap',
      values: { colorway: 'forged_iron', accentColor: '', trapWidth: 0.58, hasAnchorChain: true, triggerRatio: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unchained Snare',
      values: { colorway: 'rusted_hunter', accentColor: '', trapWidth: 0.46, hasAnchorChain: false, triggerRatio: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Brass Bear Trap',
      values: { colorway: 'brass_steampunk', accentColor: '', trapWidth: 0.74, hasAnchorChain: true, triggerRatio: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Armed Arcane Hazard Trap',
      values: { colorway: 'forged_iron', accentColor: '#FF3B6B', trapWidth: 0.62, hasAnchorChain: true, triggerRatio: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sprung Rusted Jaw Trap',
      values: { colorway: 'rusted_hunter', accentColor: '#FF9E2C', trapWidth: 0.66, hasAnchorChain: false, triggerRatio: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_floor_pressure_plate',
    'wooden_tripwire_post',
    'iron_spiked_caltrop',
    'hunter_lantern_stake'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_hunter', 'brass_steampunk'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapWidth = clamp(options.trapWidth, 0.46, 0.74, 0.58);
  const hasAnchorChain = options.hasAnchorChain !== undefined ? Boolean(options.hasAnchorChain) : true;
  const triggerRatio = clamp(options.triggerRatio, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapWidth, hasAnchorChain, triggerRatio, nightMode, scale: scaleVal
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
    forged_iron:     { iron: '#3A414A', steel: '#A8B5C4', brass: '#D4A24C', grip: '#4A433D', wood: '#6E4726', hazard: '#FF3B6B' },
    rusted_hunter:   { iron: '#4D3B32', steel: '#8B7D72', brass: '#B87A3E', grip: '#3B342E', wood: '#5C3A21', hazard: '#FF9E2C' },
    brass_steampunk: { iron: '#2F3640', steel: '#C2CDD8', brass: '#E2B14C', grip: '#46382E', wood: '#7D4F2A', hazard: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const hazardHex = resolveHex(accentColor, pal.hazard);

  const S = scaleVal;
  const rJaw = trapWidth * 0.5 * S;
  const footH = 0.016 * S;
  const baseBarH = 0.032 * S;
  const baseBarD = 0.056 * S;
  const crossBarH = 0.026 * S;
  const crossBarW = 0.052 * S;
  const crossBarD = rJaw * 1.88;
  const hingeX = rJaw;
  const springSpanX = rJaw + 0.19 * S;
  const baseSpanX = springSpanX * 2.0;
  const yokeH = 0.068 * S;
  const hingeY = footH + baseBarH + yokeH * 0.56;
  const rPin = 0.013 * S;
  const jawTubeW = 0.028 * S;
  const jawTubeH = 0.020 * S;
  const rPan = rJaw * 0.44;
  const panH = 0.024 * S;
  const panRestY = footH + baseBarH + 0.044 * S;
  const panPivotZ = -rJaw * 0.62;
  const rLink = 0.026 * S;
  const rStake = 0.034 * S;
  const stakeX = springSpanX + 0.24 * S;
  const stakeZ = 0.16 * S;
  const jawSnapRad = triggerRatio * 1.34;
  const panDropRad = triggerRatio * 0.20;

  const L = strictLayout({
    S, rJaw, footH, baseBarH, baseBarD, crossBarH, crossBarW, crossBarD,
    hingeX, springSpanX, baseSpanX, yokeH, hingeY, rPin, jawTubeW, jawTubeH,
    rPan, panH, panRestY, panPivotZ, rLink, rStake, stakeX, stakeZ,
    jawSnapRad, panDropRad, hasAnchorChain
  });

  const matIron = makeMat('mat_trap_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matMattePad = makeMat('mat_trap_grip_pad', 'stone_mineral', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matWoodStake = makeMat('mat_trap_stake_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matHazardCore = makeMat('mat_trap_hazard_core', 'emissive_core', {
    color: hazardHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: hazardHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: hazardHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: hazardHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const hHex = rHex(applied.accentColor, p.hazard);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_grip_pad) matByName.mat_trap_grip_pad.color.set(p.grip);
    if (matByName.mat_trap_stake_wood) matByName.mat_trap_stake_wood.color.set(p.wood);
    if (matByName.mat_trap_hazard_core) {
      matByName.mat_trap_hazard_core.color.set(hHex);
      setDayEmissive(matByName.mat_trap_hazard_core, hHex, 0.22);
      setNightEmissive(matByName.mat_trap_hazard_core, hHex, 1.45);
    }
  });

  // 1. Primary Base Cross-Frame & Ground Pads
  const mainBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseSpanX, L.baseBarH, L.baseBarD, 0.008 * S, 2, 2.45));
  const mainBarMesh = markNamedPart(makeMesh('trap_base_spine', mainBarGeo, matIron));
  mainBarMesh.position.set(0, L.footH + L.baseBarH * 0.5, 0);
  animGroup.add(mainBarMesh);
  mainBarGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossBarW, L.crossBarH, L.crossBarD, 0.007 * S, 2, 2.45));
  const crossBarMesh = markNamedPart(makeMesh('trap_cross_bar', crossBarGeo, matIron));
  crossBarMesh.position.set(0, L.footH + L.crossBarH * 0.5 - 0.003 * S, 0);
  animGroup.add(crossBarMesh);
  crossBarGeo.dispose();

  const footPadGeo = makeRoundedBox(0.068 * S, L.footH + 0.006 * S, 0.072 * S, 0.007 * S, 1, 2.6);
  const footPositions = [
    ['l', L.hingeX, 0],
    ['r', -L.hingeX, 0],
    ['f', 0, L.crossBarD * 0.44],
    ['b', 0, -L.crossBarD * 0.44]
  ];
  for (const [tag, fx, fz] of footPositions) {
    const pad = makeMesh(`trap_foot_pad_${tag}`, footPadGeo, matMattePad);
    pad.position.set(fx, (L.footH + 0.006 * S) * 0.5, fz);
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const centerHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.052 * S, 0.018 * S],
    [0.036 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14));
  const centerHub = markNamedPart(makeMesh('trap_center_hub', centerHubGeo, matBrass));
  centerHub.position.set(0, L.footH + L.baseBarH - 0.004 * S, 0);
  animGroup.add(centerHub);
  centerHubGeo.dispose();

  // 2. Twin Jaw Hinge Yokes, Brass Pins & U-Bent Leaf Springs
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.yokeH, 0.064 * S, 0.009 * S, 2, 2.4));
  const pinGeo = makeLatheProfile([
    [0, -0.044 * S],
    [L.rPin, -0.044 * S],
    [L.rPin, 0.044 * S],
    [0, 0.044 * S]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const springCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.072 * S, 0.006 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const yoke = markNamedPart(makeMesh(`trap_hinge_yoke_${sideTag}`, yokeGeo, matIron));
    yoke.position.set(sx * L.hingeX, L.footH + L.baseBarH + L.yokeH * 0.42, 0);
    animGroup.add(yoke);

    const pin = makeMesh(`trap_hinge_pin_${sideTag}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.hingeX, L.hingeY, 0);
    animGroup.add(pin);

    const springRise = triggerRatio * 0.022 * S;
    const springPts = [
      [sx * (L.hingeX + 0.028 * S), L.footH + L.baseBarH * 0.72, 0],
      [sx * (L.springSpanX - 0.042 * S), L.footH + L.baseBarH * 0.80, 0],
      [sx * (L.springSpanX + 0.012 * S), L.footH + L.baseBarH + 0.022 * S, 0],
      [sx * (L.springSpanX - 0.012 * S), L.hingeY + 0.016 * S + springRise, 0],
      [sx * (L.hingeX + 0.052 * S), L.hingeY + 0.012 * S + springRise, 0],
      [sx * (L.hingeX + 0.014 * S), L.hingeY + springRise * 0.5, 0]
    ];
    const springGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      springPts,
      [0.018 * S, 0.017 * S, 0.016 * S, 0.016 * S, 0.017 * S, 0.018 * S],
      18,
      8,
      { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }
    ));
    const springMesh = markNamedPart(makeMesh(`trap_leaf_spring_${sideTag}`, springGeo, matSteel));
    animGroup.add(springMesh);
    springGeo.dispose();

    const springCollar = makeMesh(`trap_spring_collar_${sideTag}`, springCollarGeo, matBrass);
    springCollar.position.set(sx * (L.hingeX + 0.072 * S), L.footH + L.baseBarH * 0.92, 0);
    animGroup.add(springCollar);

    const bolt = makeMesh(`trap_spring_rivet_${sideTag}`, rivetGeo, matBrass);
    bolt.position.set(sx * (L.hingeX + 0.072 * S), L.footH + L.baseBarH + 0.015 * S, 0);
    animGroup.add(bolt);
  }
  yokeGeo.dispose();
  pinGeo.dispose();
  springCollarGeo.dispose();

  // Rear Dog-Latch Bracket (holds rear jaw armed)
  const dogBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.042 * S, 0.007 * S, 1, 2.6));
  const dogBracket = markNamedPart(makeMesh('trap_dog_latch_bracket', dogBracketGeo, matIron));
  dogBracket.position.set(0, L.footH + L.crossBarH + 0.018 * S, -L.crossBarD * 0.46);
  animGroup.add(dogBracket);
  dogBracketGeo.dispose();

  const dogPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.074 * S, 0.004 * S, 1, 2.5));
  const dogPin = makeMesh('trap_dog_latch_bar', dogPinGeo, matBrass);
  dogPin.position.set(0, L.footH + L.crossBarH + 0.036 * S, -L.crossBarD * 0.42);
  dogPin.rotation.x = triggerRatio * 0.45;
  animGroup.add(dogPin);
  dogPinGeo.dispose();

  // 3. Articulated Interlocking Jaws (Rear Jaw = lid_pivot, Front Jaw = jaw_front_pivot)
  const buildJawArchPts = (zSign) => {
    const pts = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const ang = (i / steps) * Math.PI;
      const x = Math.cos(ang) * (L.rJaw - 0.018 * S);
      const z = zSign * Math.sin(ang) * (L.rJaw - 0.012 * S);
      pts.push([x, 0, z]);
    }
    return pts;
  };

  const toothShape = [
    [-0.015 * S, -0.006 * S],
    [0.015 * S, -0.006 * S],
    [0.006 * S, 0.022 * S],
    [0, 0.044 * S],
    [-0.006 * S, 0.022 * S]
  ];
  const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothShape, 0.016 * S, 0.0035 * S, {
    axis: 'z',
    cornerRadius: 0.002 * S,
    bevelSegments: 1
  }));
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.034 * S, 0.036 * S, 0.006 * S, 1, 2.4));

  // Rear Jaw (lid_pivot at Z <= baseCenter.z, swings +X upward toward +Y when triggered)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, -0.008 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 82] },
    defaultOpenRatio: triggerRatio
  }));
  const rearJawOffset = makeOffsetGroup(lidPivot, 'rear_jaw_offset', { rot: [L.jawSnapRad, 0, 0] });

  const rearArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    buildJawArchPts(-1),
    L.jawTubeW * 0.56,
    20,
    8,
    { profile: 'rect', aspect: L.jawTubeH / L.jawTubeW, normalHint: [0, 1, 0] }
  ));
  const rearArchMesh = markNamedPart(makeMesh('trap_jaw_rear_arch', rearArchGeo, matSteel));
  rearJawOffset.add(rearArchMesh);
  rearArchGeo.dispose();

  for (const sx of [-1, 1]) {
    const ear = makeMesh(`trap_jaw_rear_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
    ear.position.set(sx * (L.hingeX - 0.024 * S), 0, 0.004 * S);
    rearJawOffset.add(ear);
  }

  // 7 teeth on rear jaw (angles: 22..158 deg)
  const rearToothAngles = [24, 46, 68, 90, 112, 134, 156];
  for (const [idx, deg] of rearToothAngles.entries()) {
    const rad = (deg * Math.PI) / 180;
    const tx = Math.cos(rad) * (L.rJaw - 0.018 * S);
    const tz = -Math.sin(rad) * (L.rJaw - 0.012 * S);
    const tooth = makeMesh(`trap_jaw_rear_tooth_${idx + 1}`, toothGeo, matSteel);
    tooth.position.set(tx, L.jawTubeH * 0.42, tz);
    tooth.rotation.y = Math.atan2(tx, -tz);
    rearJawOffset.add(tooth);
  }

  // Front Jaw (jaw_front_pivot at +Z, swings -X upward toward +Y when triggered)
  const frontJawPivot = markNamedPart(mountPivotAtLocal('jaw_front_pivot', animGroup, [0, L.hingeY, 0.008 * S], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: triggerRatio
  }));
  const frontJawOffset = makeOffsetGroup(frontJawPivot, 'front_jaw_offset', { rot: [-L.jawSnapRad, 0, 0] });

  const frontArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    buildJawArchPts(1),
    L.jawTubeW * 0.56,
    20,
    8,
    { profile: 'rect', aspect: L.jawTubeH / L.jawTubeW, normalHint: [0, 1, 0] }
  ));
  const frontArchMesh = markNamedPart(makeMesh('trap_jaw_front_arch', frontArchGeo, matSteel));
  frontJawOffset.add(frontArchMesh);
  frontArchGeo.dispose();

  for (const sx of [-1, 1]) {
    const ear = makeMesh(`trap_jaw_front_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
    ear.position.set(sx * (L.hingeX + 0.024 * S), 0, -0.004 * S);
    frontJawOffset.add(ear);
  }

  // 6 staggered teeth on front jaw (interlocking cleanly with the 7 rear teeth!)
  const frontToothAngles = [35, 57, 79, 101, 123, 145];
  for (const [idx, deg] of frontToothAngles.entries()) {
    const rad = (deg * Math.PI) / 180;
    const tx = Math.cos(rad) * (L.rJaw - 0.018 * S);
    const tz = Math.sin(rad) * (L.rJaw - 0.012 * S);
    const tooth = makeMesh(`trap_jaw_front_tooth_${idx + 1}`, toothGeo, matSteel);
    tooth.position.set(tx, L.jawTubeH * 0.42, tz);
    tooth.rotation.y = Math.atan2(tx, tz);
    frontJawOffset.add(tooth);
  }
  toothGeo.dispose();
  earGeo.dispose();

  // 4. Central Pressure Pan & Trigger Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.panRestY - 0.012 * S, L.panPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 18] },
    defaultOpenRatio: triggerRatio
  }));
  const panOffset = makeOffsetGroup(leverPivot, 'pan_trigger_offset', { rot: [L.panDropRad, 0, 0] });

  const panArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, Math.abs(L.panPivotZ) + 0.032 * S, 0.004 * S, 1, 2.5));
  const panArm = makeMesh('trap_trigger_arm', panArmGeo, matBrass);
  panArm.position.set(0, 0, Math.abs(L.panPivotZ) * 0.5);
  panOffset.add(panArm);
  panArmGeo.dispose();

  const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPan * 0.88, 0],
    [L.rPan, 0.008 * S],
    [L.rPan * 0.96, L.panH],
    [L.rPan * 0.82, L.panH],
    [L.rPan * 0.78, L.panH - 0.004 * S],
    [0, L.panH - 0.004 * S]
  ], 18));
  const panMesh = markNamedPart(makeMesh('trap_pressure_pan', panGeo, matIron));
  panMesh.position.set(0, 0.004 * S, Math.abs(L.panPivotZ));
  panOffset.add(panMesh);
  panGeo.dispose();

  const panBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rPan * 0.34, 0],
    [L.rPan * 0.30, 0.010 * S],
    [0, 0.010 * S]
  ], 12);
  const panBezel = makeMesh('trap_pan_bezel', panBezelGeo, matBrass);
  panBezel.position.set(0, L.panH, Math.abs(L.panPivotZ));
  panOffset.add(panBezel);
  panBezelGeo.dispose();

  const hazardCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const hazardCore = markNamedPart(makeMesh('trap_hazard_core', hazardCoreGeo, matHazardCore, false));
  hazardCore.scale.set(1.0, 0.55, 1.0);
  hazardCore.position.set(0, L.panH + 0.012 * S, Math.abs(L.panPivotZ));
  panOffset.add(hazardCore);
  hazardCoreGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const pr = makeMesh(`trap_pan_rivet_${i + 1}`, rivetGeo, matBrass);
    pr.position.set(
      Math.cos(ang) * L.rPan * 0.88,
      L.panH + 0.004 * S,
      Math.abs(L.panPivotZ) + Math.sin(ang) * L.rPan * 0.88
    );
    panOffset.add(pr);
  }
  rivetGeo.dispose();

  const matPanDecal = makeCanvasDecal('mat_trap_pan_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * h * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.37, cy + Math.sin(a) * h * 0.37);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAP', cx, h * 0.82, w * 0.44);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.30, clipCircle: true });

  const decalDiam = L.rPan * 1.56;
  mountSurfaceDecal('trap_pan_warning_decal', panMesh, matPanDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: panOffset
  });

  // 5. Optional Asymmetric Forged Anchor Chain & Ground Stake (structure knob)
  const stakeGroupNodes = [];
  if (L.hasAnchorChain) {
    const swivelGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
    const swivel = markNamedPart(makeMesh('trap_chain_swivel', swivelGeo, matBrass));
    swivel.rotation.x = Math.PI * 0.5;
    swivel.position.set(L.springSpanX + 0.026 * S, L.footH + L.baseBarH * 0.65, 0.008 * S);
    animGroup.add(swivel);
    swivelGeo.dispose();

    const linkPts = [
      [-L.rLink, 0, -L.rLink * 0.52],
      [L.rLink, 0, -L.rLink * 0.52],
      [L.rLink * 1.22, 0, 0],
      [L.rLink, 0, L.rLink * 0.52],
      [-L.rLink, 0, L.rLink * 0.52],
      [-L.rLink * 1.22, 0, 0]
    ];
    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, 0.0075 * S, 14, 7, { closed: true }));
    const linkCount = 5;
    for (let i = 0; i < linkCount; i++) {
      const t = (i + 0.5) / linkCount;
      const lx = L.springSpanX + 0.042 * S + t * (L.stakeX - (L.springSpanX + 0.042 * S) - 0.022 * S);
      const lz = t * (L.stakeZ - 0.012 * S) + Math.sin(t * Math.PI) * 0.024 * S;
      const ly = i % 2 === 0 ? 0.014 * S : 0.020 * S;
      const link = makeMesh(`trap_chain_link_${i + 1}`, linkGeo, matIron);
      link.position.set(lx, ly, lz);
      link.rotation.set(i % 2 === 0 ? 0.08 : Math.PI * 0.44, -0.58 + (rand() - 0.5) * 0.08, 0);
      animGroup.add(link);
    }
    linkGeo.dispose();

    const stakeIronGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rStake * 0.92, 0],
      [L.rStake * 1.05, 0.026 * S],
      [L.rStake * 0.88, 0.095 * S],
      [L.rStake * 0.96, 0.112 * S],
      [0, 0.112 * S]
    ], 12));
    const stakeIron = markNamedPart(makeMesh('trap_anchor_stake_base', stakeIronGeo, matIron));
    stakeIron.position.set(L.stakeX, 0, L.stakeZ);
    animGroup.add(stakeIron);
    stakeGroupNodes.push(stakeIron);
    stakeIronGeo.dispose();

    const stakeWoodGeo = makeLatheProfile([
      [0, 0],
      [L.rStake * 0.82, 0],
      [L.rStake * 0.86, 0.058 * S],
      [L.rStake * 0.68, 0.074 * S],
      [0, 0.076 * S]
    ], 12);
    const stakeWood = markNamedPart(makeMesh('trap_anchor_stake_cap', stakeWoodGeo, matWoodStake));
    stakeWood.position.set(L.stakeX, 0.104 * S, L.stakeZ);
    animGroup.add(stakeWood);
    stakeGroupNodes.push(stakeWood);
    stakeWoodGeo.dispose();

    const stakeRingGeo = new THREE.TorusGeometry(L.rStake * 1.02, 0.007 * S, 8, 14);
    const stakeRing = makeMesh('trap_anchor_stake_ring', stakeRingGeo, matBrass);
    stakeRing.rotation.x = Math.PI * 0.5;
    stakeRing.position.set(L.stakeX, 0.042 * S, L.stakeZ);
    animGroup.add(stakeRing);
    stakeRingGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', panOffset, [0, L.panH + 0.016 * S, Math.abs(L.panPivotZ)], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hingeY + L.rJaw * 0.95, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status', 'vfx_impact']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasAnchorChain ? [L.stakeX, 0.18 * S, L.stakeZ] : [L.springSpanX + 0.02 * S, L.footH + L.baseBarH, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider([mainBarMesh, crossBarMesh, rearArchMesh, frontArchMesh, panMesh], {
    name: 'col_trap_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasAnchorChain && stakeGroupNodes.length > 0) {
    addAutoCollider(stakeGroupNodes, {
      name: 'col_anchor_stake',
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