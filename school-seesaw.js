// Asset: school_seesaw | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'school_seesaw',
  name: 'School Playground Seesaw',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_fixture', 'rocking_mechanism', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'playground', 'seesaw', 'teeter_totter', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Left seesaw seat center for seated rider facing the fulcrum',
    seat_point_2: 'Right seesaw seat center for seated rider facing the fulcrum',
    tabletop_center: 'Center fulcrum top cap for small playground props or mascots'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_primary',
      options: ['campus_primary', 'classic_timber', 'pastel_playground']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 2.80,
      min: 2.20,
      max: 3.40,
      step: 0.20
    },
    hasSafetyBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.25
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campus Primary Seesaw',
      values: { colorway: 'campus_primary', accentColor: '', beamLength: 2.80, hasSafetyBumpers: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Junior Seesaw',
      values: { colorway: 'pastel_playground', accentColor: '', beamLength: 2.20, hasSafetyBumpers: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Timber Seesaw',
      values: { colorway: 'classic_timber', accentColor: '', beamLength: 3.40, hasSafetyBumpers: true, tiltAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Twilight Reflector Seesaw',
      values: { colorway: 'campus_primary', accentColor: '#FF9E2C', beamLength: 2.60, hasSafetyBumpers: true, tiltAmount: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Open Beam',
      values: { colorway: 'classic_timber', accentColor: '#00E5FF', beamLength: 3.00, hasSafetyBumpers: false, tiltAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'school_swing_set',
    'campus_park_bench',
    'school_slide_tower',
    'playground_spring_rider'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_primary', 'classic_timber', 'pastel_playground'], 'campus_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 2.20, 3.40, 2.80);
  const hasSafetyBumpers = options.hasSafetyBumpers !== undefined ? Boolean(options.hasSafetyBumpers) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, hasSafetyBumpers, tiltAmount, nightMode, scale: S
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
    campus_primary:    { beam: '#F2B83B', frame: '#2F6FD6', hardware: '#B8C4D0', seatA: '#C93B4B', seatB: '#3B8C5A', rubber: '#2E333B', glow: '#FF9E2C' },
    classic_timber:    { beam: '#9C6B3F', frame: '#3B6E4C', hardware: '#D4A24C', seatA: '#C93B4B', seatB: '#C93B4B', rubber: '#333840', glow: '#FF9E2C' },
    pastel_playground: { beam: '#FFF1D6', frame: '#4C9ED9', hardware: '#C4CFD9', seatA: '#FF7A85', seatB: '#5CC6A2', rubber: '#404752', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const beamW = beamLength * S;
  const beamHalf = beamW * 0.5;
  const beamH = 0.068 * S;
  const beamD = 0.24 * S;
  const fulcrumY = 0.44 * S;
  const basePlateW = 0.64 * S;
  const basePlateH = 0.036 * S;
  const basePlateD = 0.62 * S;
  const frameHalfZ = 0.19 * S;
  const bumperH = 0.105 * S;
  const seatX = beamHalf - 0.30 * S;
  const seatW = 0.32 * S;
  const seatH = 0.044 * S;
  const seatD = 0.27 * S;
  const seatRiserH = 0.022 * S;
  const seatTopLocalY = beamH * 0.5 + seatRiserH + seatH;
  const handleX = seatX - 0.34 * S;
  const seatClearanceY = hasSafetyBumpers ? (bumperH + 0.016 * S) : (0.065 * S);
  const maxDropY = Math.max(0.11 * S, fulcrumY - beamH * 0.5 - seatClearanceY);
  const maxTiltRad = Math.min(0.24, Math.asin(Math.min(0.95, maxDropY / Math.max(0.45 * S, beamHalf - 0.14 * S))));
  const maxTiltDeg = Math.max(6, Math.round((maxTiltRad * 180) / Math.PI));

  const L = strictLayout({
    S, beamW, beamHalf, beamH, beamD, fulcrumY,
    basePlateW, basePlateH, basePlateD, frameHalfZ, bumperH,
    seatX, seatW, seatH, seatD, seatRiserH, seatTopLocalY, handleX,
    maxTiltRad, maxTiltDeg,
    rAxle: 0.028 * S, rBolt: 0.015 * S, rHandle: 0.016 * S, rTire: 0.135 * S, rTireTube: 0.046 * S
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matBeam = makeMat('mat_seesaw_beam', 'wood_natural', {
    color: pal.beam, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_seesaw_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_seesaw_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSeatA = makeMat('mat_seesaw_seat_a', 'primary_surface', {
    color: pal.seatA, roughness: 0.44, metalness: 0.04
  });
  const matSeatB = makeMat('mat_seesaw_seat_b', 'secondary_trim', {
    color: pal.seatB, roughness: 0.44, metalness: 0.04
  });
  const matRubber = makeMat('mat_seesaw_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_seesaw_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_primary;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_seesaw_beam) matByName.mat_seesaw_beam.color.set(p.beam);
    if (matByName.mat_seesaw_frame) matByName.mat_seesaw_frame.color.set(p.frame);
    if (matByName.mat_seesaw_hardware) matByName.mat_seesaw_hardware.color.set(p.hardware);
    if (matByName.mat_seesaw_seat_a) matByName.mat_seesaw_seat_a.color.set(p.seatA);
    if (matByName.mat_seesaw_seat_b) matByName.mat_seesaw_seat_b.color.set(p.seatB);
    if (matByName.mat_seesaw_rubber) matByName.mat_seesaw_rubber.color.set(p.rubber);
    if (matByName.mat_seesaw_glow) {
      matByName.mat_seesaw_glow.color.set(g);
      setDayEmissive(matByName.mat_seesaw_glow, g, 0.16);
      setNightEmissive(matByName.mat_seesaw_glow, g, 1.35);
    }
  });

  // 1. Ground Anchor Base & A-Frame Fulcrum
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.014 * S, { segments: 2, smoothness: smoothVal, flatAxes: ['y'] }));
  const basePlate = markNamedPart(makeMesh('seesaw_base_plate', basePlateGeo, matRubber));
  basePlate.position.set(0, L.basePlateH * 0.5, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const innerAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW - 0.10 * S, 0.022 * S, L.basePlateD - 0.10 * S, 0.008 * S, 2, smoothVal));
  const innerAnchor = markNamedPart(makeMesh('seesaw_anchor_plate', innerAnchorGeo, matFrame));
  innerAnchor.position.set(0, L.basePlateH + 0.008 * S, 0);
  animGroup.add(innerAnchor);
  innerAnchorGeo.dispose();

  const hexBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.020 * S, 6);
  const footX = L.basePlateW * 0.34;
  const footZ = L.basePlateD * 0.34;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bolt = makeMesh(`seesaw_anchor_bolt_${tag}`, hexBoltGeo, matHardware);
      bolt.position.set(sx * (L.basePlateW * 0.40), L.basePlateH + 0.018 * S, sz * (L.basePlateD * 0.40));
      animGroup.add(bolt);

      makeStrutBetween(
        `seesaw_aframe_leg_${tag}`,
        [sx * footX, L.basePlateH + 0.010 * S, sz * footZ],
        [sx * 0.032 * S, L.fulcrumY - 0.012 * S, sz * L.frameHalfZ],
        [0.026 * S, 0.022 * S],
        matFrame,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
      );
    }
  }

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    makeStrutBetween(
      `seesaw_tie_bar_${fTag}`,
      [-footX * 0.72, L.fulcrumY * 0.42, sz * (footZ * 0.68 + L.frameHalfZ * 0.32)],
      [footX * 0.72, L.fulcrumY * 0.42, sz * (footZ * 0.68 + L.frameHalfZ * 0.32)],
      0.018 * S,
      matFrame,
      { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
    );
  }
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `seesaw_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * footX * 0.78, L.fulcrumY * 0.36, -footZ * 0.78],
      [sx * footX * 0.78, L.fulcrumY * 0.36, footZ * 0.78],
      0.016 * S,
      matHardware,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
  }

  // Front and Rear Campus Sign Plaques on the A-Frame
  const matPlaqueDecal = makeCanvasDecal('mat_seesaw_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMPUS PLAY', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SEESAW · 01', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  for (const sz of [1, -1]) {
    const face = sz > 0 ? '+z' : '-z';
    const tag = sz > 0 ? 'front' : 'rear';
    const plaqueZ = sz * (footZ * 0.56 + L.frameHalfZ * 0.44);
    const plaque = markNamedPart(makeMesh(`seesaw_plaque_${tag}`, plaqueGeo, matHardware));
    plaque.position.set(0, L.fulcrumY * 0.42, plaqueZ);
    animGroup.add(plaque);
    mountSurfaceDecal(`seesaw_plaque_decal_${tag}`, plaque, matPlaqueDecal, [0.24 * S, 0.105 * S], {
      face, surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // Pillow-Block Bearing Housings & Through-Axle
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.105 * S, 0.056 * S, 0.016 * S, 2, smoothVal));
  const reflectorGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const bearing = markNamedPart(makeMesh(`seesaw_bearing_${fTag}`, bearingGeo, matFrame));
    bearing.position.set(0, L.fulcrumY, sz * L.frameHalfZ);
    animGroup.add(bearing);

    const stud = makeMesh(`seesaw_fulcrum_reflector_${fTag}`, reflectorGeo, matGlow, false);
    stud.position.set(0, L.fulcrumY, sz * (L.frameHalfZ + 0.028 * S));
    animGroup.add(stud);
  }
  bearingGeo.dispose();

  const axleHalfL = L.frameHalfZ + 0.032 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfL], [L.rAxle * 1.15, -axleHalfL], [L.rAxle * 1.15, -axleHalfL + 0.018 * S],
    [L.rAxle, -axleHalfL + 0.018 * S], [L.rAxle, axleHalfL - 0.018 * S],
    [L.rAxle * 1.15, axleHalfL - 0.018 * S], [L.rAxle * 1.15, axleHalfL], [0, axleHalfL]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('seesaw_axle_pin', axleGeo, matHardware));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.fulcrumY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Optional Rubber Shock Bumpers under both ends
  if (hasSafetyBumpers) {
    const padGeo = makeLatheProfile([
      [0, 0], [0.22 * S, 0], [0.21 * S, 0.024 * S], [0.16 * S, 0.030 * S], [0, 0.030 * S]
    ], 16);
    const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 10, 18);
    const hubCapGeo = makeLatheProfile([
      [0, 0.015 * S], [0.065 * S, 0.015 * S], [0.055 * S, 0.048 * S], [0, 0.054 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.seatX;
      const pad = markNamedPart(makeMesh(`seesaw_bumper_pad_${sTag}`, padGeo, matRubber));
      pad.position.set(bx, 0, 0);
      const tire = markNamedPart(makeMesh(`seesaw_bumper_tire_${sTag}`, tireGeo, matRubber));
      tire.rotation.x = Math.PI * 0.5;
      tire.position.set(bx, L.rTireTube + 0.012 * S, 0);
      const hub = makeMesh(`seesaw_bumper_hub_${sTag}`, hubCapGeo, matHardware);
      hub.position.set(bx, 0, 0);
      animGroup.add(pad, tire, hub);
    }
    padGeo.dispose();
    tireGeo.dispose();
    hubCapGeo.dispose();
  }

  // 2. Articulated Rocking Beam (Zeroed Rest Pose Pivot + Offset Group)
  const beamPivot = markNamedPart(mountPivotAtLocal('beam_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'seesaw_rock',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxTiltDeg, L.maxTiltDeg] },
    defaultOpenRatio: tiltAmount
  }));
  const beamOffset = makeOffsetGroup(beamPivot, 'beam_tilt_offset', { rot: [0, 0, tiltAmount * L.maxTiltRad] });

  const plankGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.020 * S, 2, smoothVal);
  const plankMesh = markNamedPart(makeMesh('seesaw_beam_plank', plankGeo, matBeam));
  plankMesh.position.set(0, 0, 0);
  beamOffset.add(plankMesh);
  plankGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.18 * S, 0.036 * S, 0.088 * S, 0.008 * S, 1, 2.5));
  const spineMesh = markNamedPart(makeMesh('seesaw_spine_rail', spineGeo, matFrame));
  spineMesh.position.set(0, -L.beamH * 0.5 - 0.010 * S, 0);
  beamOffset.add(spineMesh);
  spineGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.beamH + 0.044 * S, L.beamD + 0.036 * S, 0.012 * S, 2, smoothVal));
  const saddleMesh = markNamedPart(makeMesh('seesaw_center_saddle', saddleGeo, matHardware));
  saddleMesh.position.set(0, -0.008 * S, 0);
  beamOffset.add(saddleMesh);
  saddleGeo.dispose();

  const centerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, L.beamD * 0.72, 0.008 * S, 1, 2.5));
  const centerCap = makeMesh('seesaw_center_cap', centerCapGeo, matFrame);
  centerCap.position.set(0, L.beamH * 0.5 + 0.012 * S, 0);
  beamOffset.add(centerCap);
  centerCapGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`seesaw_saddle_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hexBoltGeo, matHardware);
      bolt.position.set(sx * 0.068 * S, L.beamH * 0.5 + 0.024 * S, sz * (L.beamD * 0.24));
      beamOffset.add(bolt);
    }
  }
  hexBoltGeo.dispose();

  // End Caps, Tip Reflectors, Contoured Seats, Grab Handles, & Strike Pads
  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.beamH + 0.012 * S, L.beamD + 0.016 * S, 0.016 * S, 2, smoothVal));
  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.68, L.seatRiserH, L.seatD * 0.72, 0.006 * S, 1, 2.5));
  const seatGeo = makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.022 * S, 2, 2.25);
  const backrestGeo = makeCurvedPatch(L.seatD * 0.88, 0.115 * S, 0.026 * S, 0.22, 0.06, { segX: 10, segY: 4, oval: 0.25 });
  const strikePadGeo = makeRoundedBox(0.22 * S, 0.028 * S, 0.16 * S, 0.008 * S, 1, 2.4);
  const collarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.022 * S], [0, 0.022 * S]], 10);
  const gripGeo = makeLatheProfile([
    [0, -0.072 * S], [L.rHandle * 1.38, -0.072 * S], [L.rHandle * 1.48, -0.055 * S],
    [L.rHandle * 1.42, 0], [L.rHandle * 1.48, 0.055 * S], [L.rHandle * 1.38, 0.072 * S], [0, 0.072 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const seatMat = sx > 0 ? matSeatA : matSeatB;

    const tipCap = markNamedPart(makeMesh(`seesaw_tip_cap_${sTag}`, tipCapGeo, matFrame));
    tipCap.position.set(sx * (L.beamHalf - 0.012 * S), 0, 0);
    beamOffset.add(tipCap);

    const tipGlow = makeMesh(`seesaw_tip_reflector_${sTag}`, reflectorGeo, matGlow, false);
    tipGlow.position.set(sx * (L.beamHalf + 0.016 * S), 0, 0);
    beamOffset.add(tipGlow);

    const riser = makeMesh(`seesaw_seat_riser_${sTag}`, riserGeo, matHardware);
    riser.position.set(sx * L.seatX, L.beamH * 0.5 + L.seatRiserH * 0.5 - 0.004 * S, 0);
    beamOffset.add(riser);

    const seat = markNamedPart(makeMesh(`seesaw_seat_${sTag}`, seatGeo, seatMat));
    seat.position.set(sx * L.seatX, L.beamH * 0.5 + L.seatRiserH + L.seatH * 0.5 - 0.006 * S, 0);
    beamOffset.add(seat);

    const backrest = makeMesh(`seesaw_seat_back_${sTag}`, backrestGeo, seatMat);
    backrest.rotation.set(0, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0);
    backrest.position.set(sx * (L.seatX + L.seatW * 0.44), L.seatTopLocalY + 0.036 * S, 0);
    beamOffset.add(backrest);

    const strikePad = makeMesh(`seesaw_strike_pad_${sTag}`, strikePadGeo, matRubber);
    strikePad.position.set(sx * L.seatX, -L.beamH * 0.5 - 0.016 * S, 0);
    beamOffset.add(strikePad);

    makeStrutBetween(
      `seesaw_under_gusset_${sTag}`,
      [sx * 0.10 * S, -L.beamH * 0.5 - 0.022 * S, 0],
      [sx * (L.beamHalf * 0.55), -L.beamH * 0.5 - 0.006 * S, 0],
      0.014 * S,
      matHardware,
      { parent: beamOffset, embed: 0.018 * S, radialSeg: 8 }
    );

    const hBaseY = L.beamH * 0.5 - 0.006 * S;
    const hTopY = L.beamH * 0.5 + 0.21 * S;
    const hHalfZ = 0.095 * S;
    const hx = sx * L.handleX;
    const handlePts = [
      [hx, hBaseY, -hHalfZ],
      [hx, hTopY - 0.04 * S, -hHalfZ],
      [hx, hTopY, -hHalfZ * 0.65],
      [hx, hTopY, hHalfZ * 0.65],
      [hx, hTopY - 0.04 * S, hHalfZ],
      [hx, hBaseY, hHalfZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 18, 10, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`seesaw_handle_${sTag}`, handleGeo, matHardware));
    beamOffset.add(handleMesh);
    handleGeo.dispose();

    const gripMesh = makeMesh(`seesaw_handle_grip_${sTag}`, gripGeo, matRubber);
    gripMesh.rotation.x = Math.PI * 0.5;
    gripMesh.position.set(hx, hTopY, 0);
    beamOffset.add(gripMesh);

    for (const sz of [-1, 1]) {
      const collar = makeMesh(`seesaw_handle_collar_${sTag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matFrame);
      collar.position.set(hx, L.beamH * 0.5 - 0.002 * S, sz * hHalfZ);
      beamOffset.add(collar);
    }
  }
  reflectorGeo.dispose();
  tipCapGeo.dispose();
  riserGeo.dispose();
  seatGeo.dispose();
  backrestGeo.dispose();
  strikePadGeo.dispose();
  collarGeo.dispose();
  gripGeo.dispose();

  // 3. Sockets & Colliders
  addSocket('seat_point_1', beamOffset, [L.seatX, L.seatTopLocalY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', beamOffset, [-L.seatX, L.seatTopLocalY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('tabletop_center', beamOffset, [0, L.beamH * 0.5 + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([basePlate, innerAnchor, axleMesh], {
    name: 'col_seesaw_fulcrum',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(beamOffset, {
    name: 'col_seesaw_beam',
    type: 'box',
    parentNode: beamOffset,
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