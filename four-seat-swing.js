// Asset: four_seat_swing | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: 3-A-frame four-seat playground swing with articulated pendulum seats, rubber grips, park lanterns, and optional sun-shade canopy.

export const meta = {
  id: 'four_seat_swing',
  name: 'Four-Seat Playground Swing',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'multi_seat_swing', 'articulated_pendulum', 'customizable_colorway'],
  sceneTags: ['playground', 'swing', 'campus', 'park', 'seating', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Far-left swinging seat anchor for a seated character or small prop',
    seat_point_2: 'Inner-left swinging seat anchor for a seated character or small prop',
    seat_point_3: 'Inner-right swinging seat anchor for a seated character or small prop',
    seat_point_4: 'Far-right swinging seat anchor for a seated character or small prop',
    top_stack: 'Top center apex mount for park banners, birds, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_primary',
      options: ['campus_primary', 'park_timber', 'sunset_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 4.4,
      min: 3.8,
      max: 5.2,
      step: 0.2
    },
    hasOverheadCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      label: 'Campus Primary Swing',
      values: { colorway: 'campus_primary', accentColor: '', frameWidth: 4.4, hasOverheadCanopy: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Timber Swing',
      values: { colorway: 'park_timber', accentColor: '', frameWidth: 3.8, hasOverheadCanopy: false, swingAngle: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Recess Swing',
      values: { colorway: 'campus_primary', accentColor: '', frameWidth: 5.2, hasOverheadCanopy: true, swingAngle: 0.6, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Evening Park Lanterns',
      values: { colorway: 'sunset_pastel', accentColor: '#FF9E2C', frameWidth: 4.6, hasOverheadCanopy: true, swingAngle: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Sky Park Frame',
      values: { colorway: 'park_timber', accentColor: '#00E5FF', frameWidth: 4.8, hasOverheadCanopy: false, swingAngle: -0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campus_playground_slide',
    'park_timber_seesaw',
    'schoolyard_merry_go_round',
    'campus_wooden_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_primary', 'park_timber', 'sunset_pastel'], 'campus_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 3.8, 5.2, 4.4);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasOverheadCanopy, swingAngle, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    campus_primary: {
      frame: '#2F6FD6',
      seatA: '#C93B4B',
      seatB: '#E6A72E',
      canopy: '#FFF6E5',
      canopyTrim: '#2F6FD6',
      metal: '#B8C4D0',
      darkMetal: '#3A414A',
      footing: '#7A828E',
      grip: '#2E333B',
      glow: '#FF9E2C'
    },
    park_timber: {
      frame: '#8C5B32',
      seatA: '#3B8C5A',
      seatB: '#D4A24C',
      canopy: '#56A846',
      canopyTrim: '#6E4726',
      metal: '#C2B28F',
      darkMetal: '#3D352E',
      footing: '#787F87',
      grip: '#362B22',
      glow: '#FFE082'
    },
    sunset_pastel: {
      frame: '#4E7A9E',
      seatA: '#E86A78',
      seatB: '#48A9A6',
      canopy: '#FFF2E0',
      canopyTrim: '#E86A78',
      metal: '#C8D2DC',
      darkMetal: '#3E4652',
      footing: '#868D98',
      grip: '#343B44',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = frameWidth * S;
  const endHalfX = frameW * 0.5;
  const beamY = 2.48 * S;
  const aFrameHalfZ = 0.96 * S;
  const braceY = 0.88 * S;
  const braceHalfZ = aFrameHalfZ * (1 - braceY / beamY);
  const footH = 0.11 * S;
  const seatY = 0.48 * S;
  const seatW = 0.46 * S;
  const seatD = 0.24 * S;
  const seatThick = 0.044 * S;
  const chainLen = beamY - (seatY + 0.02 * S);
  const chainHalfW = seatW * 0.45;
  const rLeg = 0.052 * S;
  const rBeam = 0.058 * S;
  const rBrace = 0.032 * S;
  const rChain = 0.011 * S;
  const rGrip = 0.019 * S;
  const canopyArchY = beamY + 0.42 * S;

  const L = strictLayout({
    S, frameW, endHalfX, beamY, aFrameHalfZ, braceY, braceHalfZ,
    footH, seatY, seatW, seatD, seatThick, chainLen, chainHalfW,
    rLeg, rBeam, rBrace, rChain, rGrip, canopyArchY
  });

  const isTimber = colorway === 'park_timber';
  const matFrame = makeMat('mat_swing_frame', isTimber ? 'wood_natural' : 'primary_surface', {
    color: pal.frame,
    roughness: isTimber ? 0.72 : 0.44,
    metalness: isTimber ? 0.02 : 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matSeatA = makeMat('mat_swing_seat_a', 'cloth_accent', {
    color: pal.seatA, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matSeatB = makeMat('mat_swing_seat_b', 'secondary_trim', {
    color: pal.seatB, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matCanopy = makeMat('mat_swing_canopy', 'cloth_accent', {
    color: pal.canopy, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCanopyTrim = makeMat('mat_swing_canopy_trim', 'secondary_trim', {
    color: pal.canopyTrim, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_swing_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_swing_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFooting = makeMat('mat_swing_footing', 'stone_mineral', {
    color: pal.footing, roughness: 0.88, metalness: 0.02
  });
  const matGrip = makeMat('mat_swing_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_swing_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_swing_frame) matByName.mat_swing_frame.color.set(p.frame);
    if (matByName.mat_swing_seat_a) matByName.mat_swing_seat_a.color.set(p.seatA);
    if (matByName.mat_swing_seat_b) matByName.mat_swing_seat_b.color.set(p.seatB);
    if (matByName.mat_swing_canopy) matByName.mat_swing_canopy.color.set(p.canopy);
    if (matByName.mat_swing_canopy_trim) matByName.mat_swing_canopy_trim.color.set(p.canopyTrim);
    if (matByName.mat_swing_metal) matByName.mat_swing_metal.color.set(p.metal);
    if (matByName.mat_swing_dark_metal) matByName.mat_swing_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_swing_footing) matByName.mat_swing_footing.color.set(p.footing);
    if (matByName.mat_swing_grip) matByName.mat_swing_grip.color.set(p.grip);
    if (matByName.mat_swing_glow) {
      matByName.mat_swing_glow.color.set(gHex);
      setDayEmissive(matByName.mat_swing_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_swing_glow, gHex, 1.45);
    }
  });

  // Top horizontal crossbar + decorative finials
  const crossbar = markNamedPart(makeStrutBetween(
    'swing_top_crossbar',
    [-L.endHalfX - 0.15 * S, L.beamY, 0],
    [L.endHalfX + 0.15 * S, L.beamY, 0],
    L.rBeam, matFrame, { parent: animGroup, embed: 0.01 * S, radialSeg: 14 }
  ));

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rBeam * 1.18, 0], [L.rBeam * 1.24, 0.03 * S],
    [L.rBeam * 0.92, 0.07 * S], [L.rBeam * 0.56, 0.11 * S], [0, 0.125 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const fin = makeMesh(`swing_beam_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matMetal);
    fin.position.set(sgn * (L.endHalfX + 0.145 * S), L.beamY, 0);
    fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // 3 A-frame supports (left, center, right) with concrete footings, collars, mid-braces, gussets, and apex hubs
  const aFrameXs = [-L.endHalfX, 0, L.endHalfX];
  const aFrameTags = ['r', 'c', 'l'];
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.footH, 0.26 * S, 0.022 * S, 2, 2.5, 0.88));
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rLeg * 1.55, 0], [L.rLeg * 1.55, 0.032 * S],
    [L.rLeg * 1.25, 0.055 * S], [L.rLeg * 1.18, 0.10 * S], [0, 0.10 * S]
  ], 10);
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.22 * S, 0.028 * S, 2, 2.4));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 6);
  const braceCollarGeo = makeLatheProfile([
    [0, -0.045 * S], [L.rLeg * 1.28, -0.045 * S], [L.rLeg * 1.32, 0],
    [L.rLeg * 1.28, 0.045 * S], [0, 0.045 * S]
  ], 10);

  for (let ai = 0; ai < aFrameXs.length; ai++) {
    const ax = aFrameXs[ai];
    const tag = aFrameTags[ai];

    const hub = markNamedPart(makeMesh(`swing_apex_hub_${tag}`, hubGeo, matDarkMetal));
    hub.position.set(ax, L.beamY, 0);
    animGroup.add(hub);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`swing_footing_${tag}_${zTag}`, footGeo, matFooting);
      foot.position.set(ax, L.footH * 0.5, sz * L.aFrameHalfZ);
      animGroup.add(foot);

      const collar = makeMesh(`swing_base_collar_${tag}_${zTag}`, collarGeo, matDarkMetal);
      collar.position.set(ax, L.footH - 0.01 * S, sz * L.aFrameHalfZ);
      animGroup.add(collar);

      makeStrutBetween(
        `swing_leg_${tag}_${zTag}`,
        [ax, L.footH * 0.65, sz * L.aFrameHalfZ],
        [ax, L.beamY, 0],
        L.rLeg, matFrame, { parent: animGroup, embed: 0.025 * S, radialSeg: 12 }
      );

      const bCollar = makeMesh(`swing_brace_collar_${tag}_${zTag}`, braceCollarGeo, matDarkMetal);
      bCollar.position.set(ax, L.braceY, sz * L.braceHalfZ);
      bCollar.rotation.x = sz * Math.atan2(L.aFrameHalfZ, L.beamY);
      animGroup.add(bCollar);

      const hubBolt = makeMesh(`swing_hub_bolt_${tag}_${zTag}`, boltGeo, matMetal);
      hubBolt.rotation.x = Math.PI * 0.5;
      hubBolt.position.set(ax, L.beamY, sz * 0.112 * S);
      animGroup.add(hubBolt);
    }

    makeStrutBetween(
      `swing_mid_brace_${tag}`,
      [ax, L.braceY, -L.braceHalfZ],
      [ax, L.braceY, L.braceHalfZ],
      L.rBrace, matDarkMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 }
    );

    // Upper diagonal gussets bracing A-frames to the top crossbar
    const gussetY = L.beamY - 0.44 * S;
    const gussetZ = L.aFrameHalfZ * (1 - gussetY / L.beamY);
    if (ax <= 0) {
      makeStrutBetween(`swing_gusset_${tag}_pos`, [ax, gussetY, gussetZ * 0.15], [ax + 0.34 * S, L.beamY, 0], L.rBrace * 0.85, matMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    }
    if (ax >= 0) {
      makeStrutBetween(`swing_gusset_${tag}_neg`, [ax, gussetY, -gussetZ * 0.15], [ax - 0.34 * S, L.beamY, 0], L.rBrace * 0.85, matMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    }
  }
  footGeo.dispose(); collarGeo.dispose(); hubGeo.dispose(); boltGeo.dispose(); braceCollarGeo.dispose();

  // Solar park post lanterns on left & right apex hubs (localized nightMode emissive)
  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.056 * S, 0.035 * S], [0.044 * S, 0.065 * S], [0, 0.065 * S]
  ], 10);
  const lanternLensGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.054 * S, 0.045 * S], [0.046 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.058 * S, 0.025 * S], [0.024 * S, 0.052 * S], [0, 0.062 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * L.endHalfX;
    const ly = L.beamY + 0.095 * S;
    const lBase = makeMesh(`swing_lantern_base_${tag}`, lanternBaseGeo, matDarkMetal);
    lBase.position.set(lx, ly, 0);
    const lLens = markNamedPart(makeMesh(`swing_lantern_lens_${tag}`, lanternLensGeo, matGlow, false));
    lLens.position.set(lx, ly + 0.06 * S, 0);
    const lCap = makeMesh(`swing_lantern_cap_${tag}`, lanternCapGeo, matDarkMetal);
    lCap.position.set(lx, ly + 0.152 * S, 0);
    animGroup.add(lBase, lLens, lCap);
  }
  lanternBaseGeo.dispose(); lanternLensGeo.dispose(); lanternCapGeo.dispose();

  // Center A-frame safety plaque + canvas decal (front & back visibility)
  const plaqueFrame = markNamedPart(makeMesh(
    'swing_safety_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
    matDarkMetal
  ));
  plaqueFrame.position.set(0, L.braceY + 0.11 * S, L.braceHalfZ * 0.72);
  animGroup.add(plaqueFrame);
  makeStrutBetween('swing_plaque_post', [0, L.braceY - 0.01 * S, L.braceHalfZ * 0.72], [0, L.braceY + 0.05 * S, L.braceHalfZ * 0.72], 0.016 * S, matMetal, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });

  const matPlaqueDecal = makeCanvasDecal('mat_swing_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLAY ZONE', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('4-SEAT SWING', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.05, transparent: false });
  mountSurfaceDecal('swing_plaque_face', plaqueFrame, matPlaqueDecal, [0.28 * S, 0.13 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Optional overhead sun-shade canopy (mounted cleanly above beamY so swings never clip)
  if (hasOverheadCanopy) {
    const canopySpanZ = 0.58 * S;
    for (let ci = 0; ci < aFrameXs.length; ci++) {
      const cx = aFrameXs[ci];
      const tag = aFrameTags[ci];
      const bowPts = [
        [cx, L.beamY + 0.06 * S, -canopySpanZ],
        [cx, L.beamY + 0.32 * S, -canopySpanZ * 0.55],
        [cx, L.canopyArchY, 0],
        [cx, L.beamY + 0.32 * S, canopySpanZ * 0.55],
        [cx, L.beamY + 0.06 * S, canopySpanZ]
      ];
      const bowGeo = makeTaperedTube(bowPts, 0.022 * S, 14, 8);
      const bowMesh = makeMesh(`swing_canopy_bow_${tag}`, bowGeo, matMetal);
      animGroup.add(bowMesh);
      bowGeo.dispose();

      makeStrutBetween(`swing_canopy_riser_${tag}`, [cx, L.beamY + 0.06 * S, 0], [cx, L.canopyArchY - 0.01 * S, 0], 0.024 * S, matDarkMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    }

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `swing_canopy_purlin_${sz > 0 ? 'f' : 'b'}`,
        [-L.endHalfX, L.beamY + 0.27 * S, sz * canopySpanZ * 0.68],
        [L.endHalfX, L.beamY + 0.27 * S, sz * canopySpanZ * 0.68],
        0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
      );
    }

    const shadeGeo = makeSubdividedSheet(L.frameW + 0.16 * S, canopySpanZ * 2.08, 0.022 * S, {
      segX: 14, segY: 8, curveZ: -0.18 * S, pleatAmp: 0.016 * S, pleatCount: 6, centered: true
    });
    const shadeMesh = markNamedPart(makeMesh('swing_overhead_canopy', shadeGeo, matCanopy));
    shadeMesh.rotation.x = Math.PI * 0.5;
    shadeMesh.position.set(0, L.canopyArchY - 0.06 * S, 0);
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const valanceGeo = makeRoundedBox(L.frameW + 0.16 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
      const val = makeMesh(`swing_canopy_valance_${sz > 0 ? 'f' : 'b'}`, valanceGeo, matCanopyTrim);
      val.position.set(0, L.beamY + 0.12 * S, sz * (canopySpanZ + 0.01 * S));
      animGroup.add(val);
    }
    valanceGeo.dispose();
  }

  // 4 articulated pendulum swing seats (2 per bay, zeroed rest pose, staggered preview in offset groups)
  const seatXs = [
    -L.endHalfX * 0.69,
    -L.endHalfX * 0.31,
    L.endHalfX * 0.31,
    L.endHalfX * 0.69
  ];
  const seatPhases = [1.0, -0.65, 0.85, -0.50];

  const hangerGeo = makeLatheProfile([
    [0, -0.032 * S], [L.rBeam * 1.24, -0.032 * S], [L.rBeam * 1.28, 0],
    [L.rBeam * 1.24, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const gripGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.85, 0], [L.rGrip, 0.03 * S], [L.rGrip * 1.05, 0.22 * S],
    [L.rGrip, 0.41 * S], [L.rGrip * 0.85, 0.44 * S], [0, 0.44 * S]
  ], 10);
  const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.018 * S, 2, 2.3));
  const seatPadGeo = makeRoundedBox(L.seatW * 0.78, 0.012 * S, L.seatD * 0.72, 0.006 * S, 1, 2.5);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const linkBeadGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);

  for (let si = 0; si < 4; si++) {
    const idx = si + 1;
    const sx = seatXs[si];
    const seatMat = si % 2 === 0 ? matSeatA : matSeatB;
    const previewRad = swingAngle * 0.58 * seatPhases[si];

    const swingPivot = markNamedPart(mountPivotAtLocal(`swing_${idx}_pivot`, animGroup, [sx, L.beamY, 0], {
      role: 'swing_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 55] },
      defaultOpenRatio: Math.abs(swingAngle)
    }));
    const swingOff = makeOffsetGroup(swingPivot, `swing_${idx}_offset`, { rot: [previewRad, 0, 0] });

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const cx = sgn * L.chainHalfW;

      const hanger = makeMesh(`swing_${idx}_hanger_${sideTag}`, hangerGeo, matDarkMetal);
      hanger.rotation.z = Math.PI * 0.5;
      hanger.position.set(cx, 0, 0);
      swingOff.add(hanger);

      makeStrutBetween(
        `swing_${idx}_chain_${sideTag}`,
        [cx, -L.rBeam * 0.6, 0],
        [cx, -L.chainLen + 0.01 * S, 0],
        L.rChain, matMetal, { parent: swingOff, embed: 0.015 * S, radialSeg: 8 }
      );

      const grip = makeMesh(`swing_${idx}_grip_${sideTag}`, gripGeo, matGrip);
      grip.position.set(cx, -L.chainLen + 0.14 * S, 0);
      swingOff.add(grip);

      const clevis = makeMesh(`swing_${idx}_clevis_${sideTag}`, clevisGeo, matDarkMetal);
      clevis.position.set(cx, -L.chainLen + 0.015 * S, 0);
      swingOff.add(clevis);

      for (let bi = 1; bi <= 3; bi++) {
        const bead = makeMesh(`swing_${idx}_link_${sideTag}_${bi}`, linkBeadGeo, matMetal);
        bead.position.set(cx, -0.26 * S * bi, 0);
        swingOff.add(bead);
      }
    }

    const seatMesh = markNamedPart(makeMesh(`swing_${idx}_seat`, seatGeo, seatMat));
    seatMesh.position.set(0, -L.chainLen - L.seatThick * 0.45, 0);
    swingOff.add(seatMesh);

    const padMesh = makeMesh(`swing_${idx}_pad`, seatPadGeo, matGrip);
    padMesh.position.set(0, -L.chainLen + 0.004 * S, 0);
    swingOff.add(padMesh);

    addSocket(`seat_point_${idx}`, swingOff, [0, -L.chainLen + 0.012 * S, 0], [0, 0, 0], {
      accepts: ['character_rider', 'prop_small']
    });
  }
  hangerGeo.dispose(); gripGeo.dispose(); seatGeo.dispose();
  seatPadGeo.dispose(); clevisGeo.dispose(); linkBeadGeo.dispose();

  addSocket('top_stack', animGroup, [0, hasOverheadCanopy ? L.canopyArchY + 0.02 * S : L.beamY + L.rBeam + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // 4 analytical colliders (3 A-frames + top crossbar) so characters can pass cleanly through swing bays
  for (let ai = 0; ai < aFrameXs.length; ai++) {
    addCollider({
      name: `col_aframe_${aFrameTags[ai]}`,
      type: 'box',
      parentNode: animGroup,
      center: [aFrameXs[ai], L.beamY * 0.5, 0],
      halfExtents: [0.16 * S, L.beamY * 0.5, L.aFrameHalfZ + 0.12 * S],
      layer: 'prop'
    });
  }
  addCollider({
    name: 'col_top_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, hasOverheadCanopy ? L.beamY + 0.16 * S : L.beamY, 0],
    halfExtents: [L.endHalfX + 0.22 * S, hasOverheadCanopy ? 0.28 * S : 0.14 * S, hasOverheadCanopy ? 0.62 * S : 0.16 * S],
    layer: 'prop'
  });

  void crossbar;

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