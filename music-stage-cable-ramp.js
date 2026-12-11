// Asset: music_stage_cable_ramp | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'music_stage_cable_ramp',
  name: 'Music Stage Cable Ramp',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cable_management', 'customizable_colorway'],
  sceneTags: ['music_stage', 'concert', 'cable_ramp', 'cable_protector', 'audio', 'industrial', 'stage_gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hinged safety lid for placing small stage gear or gaffer tape',
    interior_socket: 'Center cable channel trough for dropping signal boosters or status markers',
    pipe_port_l: 'Right (+X) interlocking modular coupler port for chaining adjacent cable ramps',
    pipe_port_r: 'Left (-X) interlocking modular coupler port for chaining adjacent cable ramps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'festival_orange', 'stealth_tour']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampLength: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    channelCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    hasStageCables: {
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
    }
  },
  presets: {
    default_hero: {
      label: '5-Channel Yellow Jacket',
      values: { colorway: 'hazard_yellow', accentColor: '', rampLength: 1.00, channelCount: 5, hasStageCables: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty 3-Channel',
      values: { colorway: 'stealth_tour', accentColor: '', rampLength: 0.75, channelCount: 3, hasStageCables: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Long Festival Open Service',
      values: { colorway: 'festival_orange', accentColor: '', rampLength: 1.35, channelCount: 5, hasStageCables: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Concert LED Guide',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', rampLength: 1.05, channelCount: 5, hasStageCables: true, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stealth Tour 3-Ch Open',
      values: { colorway: 'stealth_tour', accentColor: '#FF9E2C', rampLength: 1.15, channelCount: 3, hasStageCables: true, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_floor_monitor',
    'concert_truss_tower',
    'stage_audio_mixer_desk',
    'dj_flight_case_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'festival_orange', 'stealth_tour'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampLength = clamp(options.rampLength, 0.75, 1.35, 1.00);
  const channelCount = clampInt(options.channelCount, 3, 5, 5);
  const hasStageCables = options.hasStageCables !== undefined ? Boolean(options.hasStageCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rampLength, channelCount, hasStageCables, openAmount, nightMode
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
    hazard_yellow:   { rubber: '#262A30', lid: '#F2B824', steel: '#B8C4D0', darkMetal: '#3A414A', cableA: '#2F6FD6', cableB: '#C93B4B', cableC: '#3B8C5A', led: '#FF9E2C' },
    festival_orange: { rubber: '#2A2D33', lid: '#EA6B24', steel: '#C2CDD8', darkMetal: '#373D46', cableA: '#00A8C6', cableB: '#D4A24C', cableC: '#7D4EAB', led: '#FFF2A6' },
    stealth_tour:    { rubber: '#22262C', lid: '#454D59', steel: '#AEB9C6', darkMetal: '#2F353E', cableA: '#2F6FD6', cableB: '#C93B4B', cableC: '#D4A24C', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const rampLen = rampLength;
  const halfLen = rampLen * 0.5;
  const rampD = 0.54;
  const halfD = rampD * 0.5;
  const crownD = 0.28;
  const crownHalfD = crownD * 0.5;
  const slopeD = halfD - crownHalfD;
  const rampH = 0.074;
  const lidThick = 0.015;
  const baseCrownH = rampH - lidThick;
  const floorLift = 0.004;
  const floorThick = 0.014;
  const troughFloorY = floorLift + floorThick;
  const wallH = baseCrownH - troughFloorY - 0.002;
  const slopeEdgeH = 0.014;
  const slopeAng = Math.atan2(baseCrownH - slopeEdgeH, slopeD - 0.012);
  const wallThick = 0.012;
  const troughSpanZ = crownD - 0.028;
  const channelPitch = troughSpanZ / channelCount;
  const rCableBase = Math.min(0.0135, (channelPitch - wallThick) * 0.36);
  const lidHingeY = baseCrownH;
  const lidHingeZ = -crownHalfD;

  const L = strictLayout({
    rampLen, halfLen, rampD, halfD, crownD, crownHalfD, slopeD,
    rampH, lidThick, baseCrownH, floorLift, floorThick, troughFloorY,
    wallH, slopeEdgeH, slopeAng, wallThick, troughSpanZ, channelPitch,
    rCableBase, lidHingeY, lidHingeZ, channelCount, hasStageCables
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const matRubber = makeMat('mat_ramp_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
  });
  const matLid = makeMat('mat_ramp_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_ramp_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matCablePower = makeMat('mat_cable_power', 'secondary_trim', {
    color: '#2E333B', roughness: 0.54, metalness: 0.04, microKind: 'rubber'
  });
  const matCableA = makeMat('mat_cable_audio_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.56, metalness: 0.03
  });
  const matCableB = makeMat('mat_cable_audio_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.56, metalness: 0.03
  });
  const matCableC = makeMat('mat_cable_audio_c', 'cloth_accent', {
    color: pal.cableC, roughness: 0.54, metalness: 0.04
  });
  const matLed = makeMat('mat_ramp_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
    if (matByName.mat_ramp_lid) matByName.mat_ramp_lid.color.set(p.lid);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
    if (matByName.mat_ramp_dark_metal) matByName.mat_ramp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_cable_audio_a) matByName.mat_cable_audio_a.color.set(p.cableA);
    if (matByName.mat_cable_audio_b) matByName.mat_cable_audio_b.color.set(p.cableB);
    if (matByName.mat_cable_audio_c) matByName.mat_cable_audio_c.color.set(p.cableC);
    if (matByName.mat_ramp_led) {
      matByName.mat_ramp_led.color.set(lHex);
      setDayEmissive(matByName.mat_ramp_led, lHex, 0.22);
      setNightEmissive(matByName.mat_ramp_led, lHex, 1.45);
    }
  });

  // 1. Central Trough Floor & Front/Rear Sloped Approach Ramps
  const floorGeo = makeRoundedBox(L.rampLen - 0.016, L.floorThick, L.crownD + 0.036, 0.004, 1, smooth);
  const floorMesh = markNamedPart(makeMesh('ramp_base_floor', floorGeo, matRubber));
  floorMesh.position.set(0, L.floorLift + L.floorThick * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const frontSlopePts = [
    [L.crownHalfD, 0.0],
    [L.halfD, 0.0],
    [L.halfD, L.slopeEdgeH],
    [L.crownHalfD + 0.012, L.baseCrownH],
    [L.crownHalfD, L.baseCrownH]
  ];
  const frontSlopeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontSlopePts, L.rampLen, 0.003, {
    axis: 'x', cornerRadius: 0.004, bevelSegments: 2
  }));
  const frontSlope = markNamedPart(makeMesh('ramp_slope_front', frontSlopeGeo, matRubber));
  animGroup.add(frontSlope);
  frontSlopeGeo.dispose();

  const rearSlopePts = [
    [-L.halfD, 0.0],
    [-L.crownHalfD, 0.0],
    [-L.crownHalfD, L.baseCrownH],
    [-L.crownHalfD - 0.012, L.baseCrownH],
    [-L.halfD, L.slopeEdgeH]
  ];
  const rearSlopeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearSlopePts, L.rampLen, 0.003, {
    axis: 'x', cornerRadius: 0.004, bevelSegments: 2
  }));
  const rearSlope = markNamedPart(makeMesh('ramp_slope_rear', rearSlopeGeo, matRubber));
  animGroup.add(rearSlope);
  rearSlopeGeo.dispose();

  // 2. Internal Cable Channel Divider Walls
  const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampLen - 0.008, L.wallH + 0.006, L.wallThick, 0.003, 1, smooth));
  for (let i = 0; i <= L.channelCount; i++) {
    const wz = -L.troughSpanZ * 0.5 + i * L.channelPitch;
    const wall = makeMesh(`channel_divider_${i + 1}`, wallGeo, matRubber);
    wall.position.set(0, L.troughFloorY + L.wallH * 0.5 - 0.003, wz);
    animGroup.add(wall);
  }
  wallGeo.dispose();

  // 3. Front & Rear Molded Traction Treads + Recessed Carry Grips
  const treadCount = Math.max(4, Math.round(L.rampLen / 0.17));
  const treadW = (L.rampLen - 0.16) / treadCount - 0.022;
  const treadGeo = makeRoundedBox(treadW, 0.005, L.slopeD * 0.62, 0.002, 1, 2.5);
  const slopeMidZ = L.crownHalfD + L.slopeD * 0.52;
  const slopeMidY = L.slopeEdgeH + (L.baseCrownH - L.slopeEdgeH) * 0.48 + 0.002;
  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    for (let ti = 0; ti < treadCount; ti++) {
      const tx = -L.halfLen + 0.08 + (ti + 0.5) * ((L.rampLen - 0.16) / treadCount);
      const tread = makeMesh(`ramp_tread_${sideTag}_${ti + 1}`, treadGeo, matRubber);
      tread.position.set(tx, slopeMidY, sz * slopeMidZ);
      tread.rotation.x = sz * L.slopeAng;
      animGroup.add(tread);
    }
    const gripFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.009, 0.036, 0.003, 1, 2.5));
    const gripFrame = markNamedPart(makeMesh(`ramp_carry_grip_${sideTag}`, gripFrameGeo, matDarkMetal));
    gripFrame.position.set(0, L.slopeEdgeH + 0.011, sz * (L.halfD - 0.038));
    gripFrame.rotation.x = sz * L.slopeAng;
    animGroup.add(gripFrame);
    gripFrameGeo.dispose();
  }
  treadGeo.dispose();

  // 4. Interlocking Dog-Bone Modular Connectors (+X Male Lugs, -X Female Couplers)
  const lugPts = [
    [-0.018, -0.014], [0.024, -0.014], [0.024, -0.028], [0.056, -0.028],
    [0.056, 0.028], [0.024, 0.028], [0.024, 0.014], [-0.018, 0.014]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.034, 0.003, {
    axis: 'y', cornerRadius: 0.005, bevelSegments: 2
  }));
  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.036, 0.072, 0.005, 1, 2.5));
  const pinGeo = makeLatheProfile([[0, 0], [0.008, 0], [0.008, 0.044], [0, 0.044]], 10);

  for (const [ci, cz] of [[-L.crownHalfD - 0.042], [L.crownHalfD + 0.042]].map((arr, idx) => [idx + 1, arr[0]])) {
    const maleLug = markNamedPart(makeMesh(`connector_male_${ci}`, lugGeo, matRubber));
    maleLug.position.set(L.halfLen - 0.002, 0.020, cz);
    animGroup.add(maleLug);

    const femaleCoupler = markNamedPart(makeMesh(`connector_female_${ci}`, couplerGeo, matDarkMetal));
    femaleCoupler.position.set(-L.halfLen - 0.008, 0.022, cz);
    animGroup.add(femaleCoupler);

    const lockPin = makeMesh(`connector_pin_${ci}`, pinGeo, matSteel);
    lockPin.position.set(-L.halfLen - 0.012, 0.004, cz);
    animGroup.add(lockPin);
  }
  lugGeo.dispose();
  couplerGeo.dispose();
  pinGeo.dispose();

  // 5. Recessed LED Safety Guide Pods (4 Corners — Localized Emissive Accent)
  const podBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.012, 0.024, 0.003, 1, 2.5));
  const ledStripGeo = makeRoundedBox(0.058, 0.007, 0.012, 0.002, 1, 2.4);
  const podXOff = L.halfLen - 0.068;
  const podZOff = L.crownHalfD + 0.034;
  const podY = L.baseCrownH - 0.011;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bezel = makeMesh(`led_bezel_${pTag}`, podBezelGeo, matDarkMetal);
      bezel.position.set(sx * podXOff, podY, sz * podZOff);
      bezel.rotation.x = sz * L.slopeAng;
      animGroup.add(bezel);

      const ledBar = makeMesh(`led_guide_${pTag}`, ledStripGeo, matLed, false);
      ledBar.position.set(sx * podXOff, podY + 0.0045, sz * (podZOff + 0.002));
      ledBar.rotation.x = sz * L.slopeAng;
      animGroup.add(ledBar);
    }
  }
  podBezelGeo.dispose();
  ledStripGeo.dispose();

  // 6. Front Base Latch Strikers
  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.012, 0.018, 0.003, 1, 2.6));
  for (const [si, sx] of [[-1, -L.halfLen * 0.56], [1, L.halfLen * 0.56]]) {
    const striker = makeMesh(`base_latch_striker_${si > 0 ? 'l' : 'r'}`, strikerGeo, matSteel);
    striker.position.set(sx, L.baseCrownH - 0.004, L.crownHalfD + 0.008);
    animGroup.add(striker);
  }
  strikerGeo.dispose();

  // 7. Routed Multi-Channel Stage Cables (Structure Knob)
  if (L.hasStageCables) {
    const cableMats = [matCablePower, matCableA, matCablePower, matCableB, matCableC];
    const collarGeo = makeLatheProfile([
      [0, 0], [L.rCableBase * 1.45, 0], [L.rCableBase * 1.45, 0.056],
      [L.rCableBase * 1.15, 0.068], [0, 0.068]
    ], 10);
    const bandGeo = makeLatheProfile([
      [0, 0], [L.rCableBase * 1.52, 0], [L.rCableBase * 1.52, 0.012], [0, 0.012]
    ], 10);

    for (let ci = 0; ci < L.channelCount; ci++) {
      const cz = -L.troughSpanZ * 0.5 + (ci + 0.5) * L.channelPitch;
      const rCable = L.rCableBase * (ci === 0 ? 1.08 : (ci % 2 === 0 ? 0.96 : 0.88));
      const cY = L.troughFloorY + rCable + 0.002;
      const sway = (ci % 2 === 0 ? 1 : -1) * 0.014;
      const pts = [
        [-L.halfLen - 0.13, rCable + 0.002, cz + sway * 1.3],
        [-L.halfLen - 0.04, cY * 0.78, cz + sway * 0.45],
        [-L.halfLen * 0.65, cY, cz],
        [0, cY, cz],
        [L.halfLen * 0.65, cY, cz],
        [L.halfLen + 0.04, cY * 0.78, cz - sway * 0.45],
        [L.halfLen + 0.13, rCable + 0.002, cz - sway * 1.3]
      ];
      const cableGeo = makeTaperedTube(pts, rCable, 20, 8, { profile: 'round', capEnds: true });
      const cableMesh = markNamedPart(makeMesh(`stage_cable_${ci + 1}`, cableGeo, cableMats[ci % cableMats.length]));
      animGroup.add(cableMesh);
      cableGeo.dispose();

      // Asymmetric XLR / PowerCON connector collar on alternating cable ends
      const endSign = ci % 2 === 0 ? 1 : -1;
      const collar = makeMesh(`cable_connector_${ci + 1}`, collarGeo, matDarkMetal);
      collar.rotation.z = endSign > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      collar.position.set(endSign * (L.halfLen + 0.085), rCable + 0.004, cz - endSign * sway * 0.85);
      animGroup.add(collar);

      const collarRing = makeMesh(`cable_ring_${ci + 1}`, bandGeo, matSteel);
      collarRing.rotation.z = collar.rotation.z;
      collarRing.position.set(endSign * (L.halfLen + 0.108), rCable + 0.004, cz - endSign * sway * 1.05);
      animGroup.add(collarRing);
    }
    collarGeo.dispose();
    bandGeo.dispose();
  }

  // 8. Hinged Safety Lid Assembly (Zeroed Rest Pose Pivot + Offset Group)
  const hingePinGeo = makeLatheProfile([[0, -L.halfLen + 0.04], [0.006, -L.halfLen + 0.04], [0.006, L.halfLen - 0.04], [0, L.halfLen - 0.04]], 10);
  const hingePin = markNamedPart(makeMesh('ramp_hinge_pin', hingePinGeo, matSteel));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const knuckleGeo = makeLatheProfile([[0, -0.028], [0.011, -0.028], [0.011, 0.028], [0, 0.028]], 10);
  const knuckleXs = [-L.halfLen * 0.72, -L.halfLen * 0.24, L.halfLen * 0.24, L.halfLen * 0.72];
  for (const [ki, kx] of knuckleXs.entries()) {
    const baseKnuckle = makeMesh(`hinge_base_knuckle_${ki + 1}`, knuckleGeo, matDarkMetal);
    baseKnuckle.rotation.z = -Math.PI * 0.5;
    baseKnuckle.position.set(kx, L.lidHingeY - 0.002, L.lidHingeZ - 0.003);
    animGroup.add(baseKnuckle);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampLen - 0.006, L.lidThick, L.crownD, 0.004, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('ramp_safety_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidThick * 0.5, L.crownHalfD);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Hinge Knuckles (Moving Side)
  for (const [ki, kx] of [-L.halfLen * 0.48, 0, L.halfLen * 0.48].entries()) {
    const lidKnuckle = makeMesh(`hinge_lid_knuckle_${ki + 1}`, knuckleGeo, matLid);
    lidKnuckle.rotation.z = -Math.PI * 0.5;
    lidKnuckle.position.set(kx, 0.002, 0.003);
    lidOffset.add(lidKnuckle);
  }
  knuckleGeo.dispose();

  // Top Anti-Slip Grip Bars on Lid (Left & Right Flanks leaving center clear for Hazard Decal)
  const lidGripGeo = makeRoundedBox(L.rampLen * 0.26, 0.0045, 0.016, 0.0018, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const [gi, gz] of [-0.072, -0.024, 0.024, 0.072].entries()) {
      const grip = makeMesh(`lid_grip_${sx > 0 ? 'l' : 'r'}_${gi + 1}`, lidGripGeo, matLid);
      grip.position.set(sx * (L.halfLen - L.rampLen * 0.16), L.lidThick + 0.002, L.crownHalfD + gz);
      lidOffset.add(grip);
    }
  }
  lidGripGeo.dispose();

  // Front Latch Clips & Center Finger Pull Tab
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.016, 0.018, 0.003, 1, 2.5));
  for (const [li, lx] of [[-1, -L.halfLen * 0.56], [1, L.halfLen * 0.56]]) {
    const latch = makeMesh(`lid_front_latch_${li > 0 ? 'l' : 'r'}`, latchGeo, matDarkMetal);
    latch.position.set(lx, 0.002, L.crownD + 0.004);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.008, 0.024, 0.003, 1, 2.5));
  const pullTab = markNamedPart(makeMesh('lid_pull_tab', pullTabGeo, matDarkMetal));
  pullTab.position.set(0, L.lidThick * 0.65, L.crownD + 0.008);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  // Underside Structural Stiffener Ribs (Visible when lid is open)
  const underRibGeo = makeRoundedBox(L.rampLen - 0.06, 0.007, 0.012, 0.002, 1, 2.5);
  for (const [ri, rz] of [-0.072, 0, 0.072].entries()) {
    const rib = makeMesh(`lid_under_rib_${ri + 1}`, underRibGeo, matDarkMetal);
    rib.position.set(0, -0.0025, L.crownHalfD + rz);
    lidOffset.add(rib);
  }
  underRibGeo.dispose();

  // 9. Top Safety Hazard Stencil Decal (Mounted on Unobstructed Lid Center)
  const matHazardDecal = makeCanvasDecal('mat_lid_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B824';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 36, 36);
      ctx2d.lineTo(x - 36, 36);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 36);
      ctx2d.lineTo(x + stripeW, h - 36);
      ctx2d.lineTo(x + stripeW - 36, h);
      ctx2d.lineTo(x - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 46, w - 28, h - 92);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · STAGE CABLES', w * 0.5, h * 0.44, w - 52);

    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE · WATCH YOUR STEP', w * 0.5, h * 0.65, w - 52);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08 });

  mountSurfaceDecal('lid_top_hazard_decal', lidMesh, matHazardDecal, [L.rampLen * 0.34, L.crownD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // 10. Hardware Interface Sockets & Analytical OBB Ramp Colliders
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004, L.crownHalfD], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.troughFloorY + 0.012, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('pipe_port_l', animGroup, [L.halfLen + 0.04, L.troughFloorY + 0.016, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('pipe_port_r', animGroup, [-L.halfLen - 0.04, L.troughFloorY + 0.016, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });

  addCollider({
    name: 'col_ramp_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rampH * 0.5, 0],
    halfExtents: [L.halfLen, L.rampH * 0.5, L.crownHalfD],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ramp_slope_front',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseCrownH * 0.42, L.crownHalfD + L.slopeD * 0.5],
    rot: [L.slopeAng, 0, 0],
    halfExtents: [L.halfLen, 0.016, L.slopeD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ramp_slope_rear',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseCrownH * 0.42, -(L.crownHalfD + L.slopeD * 0.5)],
    rot: [-L.slopeAng, 0, 0],
    halfExtents: [L.halfLen, 0.016, L.slopeD * 0.52],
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