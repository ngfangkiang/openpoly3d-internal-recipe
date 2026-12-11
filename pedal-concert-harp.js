// Asset: pedal_concert_harp | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Concert grand 7-pedal harp with fluted gilded column, lofted D-profile soundbox, harmonic S-curve neck, color-coded strings, articulated pedals, and optional brass music stand with stage clip-light.
export const meta = {
  id: 'pedal_concert_harp',
  name: 'Pedal Concert Harp',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'articulated_pedals', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'concert', 'harp', 'orchestra', 'classical', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Harpist bench seating anchor positioned behind the knee block',
    top_stack: 'Pedestal top ledge for placing a brass tuning key or rosin pouch',
    slot_1: 'Column crown finial anchor for stage spotlight or magical resonance VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_concert',
      options: ['gilded_concert', 'walnut_classic', 'ebony_modern']
    },
    harpHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.60,
      max: 2.05,
      step: 0.05
    },
    hasOrnateCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMusicStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pedalDepth: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Concert Grand',
      values: { colorway: 'gilded_concert', harpHeight: 1.85, hasOrnateCrown: true, hasMusicStand: true, pedalDepth: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Harp',
      values: { colorway: 'walnut_classic', harpHeight: 1.60, hasOrnateCrown: false, hasMusicStand: false, pedalDepth: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Royal Symphony Harp',
      values: { colorway: 'gilded_concert', harpHeight: 2.05, hasOrnateCrown: true, hasMusicStand: true, pedalDepth: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Recital Ebony',
      values: { colorway: 'ebony_modern', harpHeight: 1.90, hasOrnateCrown: true, hasMusicStand: true, pedalDepth: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Walnut Concert',
      values: { colorway: 'walnut_classic', harpHeight: 1.75, hasOrnateCrown: true, hasMusicStand: false, pedalDepth: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concert_harpist_bench',
    'orchestra_conductor_podium',
    'grand_concert_piano',
    'stage_brass_cello_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_concert', 'walnut_classic', 'ebony_modern'], 'gilded_concert');
  const harpHeight = clamp(options.harpHeight, 1.60, 2.05, 1.85);
  const hasOrnateCrown = options.hasOrnateCrown !== undefined ? Boolean(options.hasOrnateCrown) : true;
  const hasMusicStand = options.hasMusicStand !== undefined ? Boolean(options.hasMusicStand) : true;
  const pedalDepth = clamp(options.pedalDepth, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, harpHeight, hasOrnateCrown, hasMusicStand, pedalDepth, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    gilded_concert: { wood: '#8A522C', board: '#E9CFA3', gilt: '#E0B24C', brass: '#B68634', leather: '#523220', dark: '#271A12', glow: '#FF9E2C' },
    walnut_classic: { wood: '#663D22', board: '#DFC294', gilt: '#C89844', brass: '#9E7332', leather: '#472C1E', dark: '#221712', glow: '#FFB84D' },
    ebony_modern:   { wood: '#2B2F38', board: '#E6D6BC', gilt: '#D4A84E', brass: '#9AA6B4', leather: '#3A3E48', dark: '#17191F', glow: '#FFE082' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_concert;

  const H = harpHeight * S;
  const footH = 0.048 * S;
  const pedestalH = 0.142 * S;
  const pedestalTopY = footH + pedestalH;
  const pedestalW = 0.50 * S;
  const pedestalD = 0.54 * S;
  const pedestalZ = 0.02 * S;
  const colZ = 0.205 * S;
  const colBaseY = pedestalTopY - 0.022 * S;
  const colTopY = H - (hasOrnateCrown ? 0.21 * S : 0.11 * S);
  const sbBotY = pedestalTopY - 0.024 * S;
  const sbBotZ = -0.14 * S;
  const sbTopY = H * 0.675;
  const sbTopZ = -0.50 * S;
  const standX = 0.56 * S;
  const standZ = -0.18 * S;
  const standH = 1.12 * S;

  const L = strictLayout({
    S, H, footH, pedestalH, pedestalTopY, pedestalW, pedestalD, pedestalZ,
    colZ, colBaseY, colTopY, sbBotY, sbBotZ, sbTopY, sbTopZ,
    standX, standZ, standH, hasOrnateCrown, hasMusicStand, pedalDepth
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matWood = makeMat('mat_harp_wood', 'wood_natural', { color: pal.wood, roughness: 0.66, metalness: 0.03 });
  const matBoard = makeMat('mat_harp_soundboard', 'wood_natural', { color: pal.board, roughness: 0.74, metalness: 0.02 });
  const matGilt = makeMat('mat_harp_gilt', 'metal_hardware', { color: pal.gilt, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
  const matBrass = makeMat('mat_harp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matLeather = makeMat('mat_harp_leather', 'secondary_trim', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
  const matCavity = makeMat('mat_harp_cavity', 'secondary_trim', { color: pal.dark, roughness: 0.90, metalness: 0.0 });
  const matStringGold = makeMat('mat_harp_string_gold', 'metal_hardware', { color: '#EAD8AC', roughness: 0.32, metalness: 0.45, hdrMetalness: 0.72 });
  const matStringRed = makeMat('mat_harp_string_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.12 });
  const matStringBlue = makeMat('mat_harp_string_blue', 'cloth_accent', { color: '#2856A8', roughness: 0.42, metalness: 0.12 });
  const matPaper = makeMat('mat_harp_sheet_paper', 'primary_surface', { color: '#FFF7E8', roughness: 0.86, metalness: 0.0 });
  const matGlow = makeMat('mat_harp_stage_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_concert;
    if (matByName.mat_harp_wood) matByName.mat_harp_wood.color.set(p.wood);
    if (matByName.mat_harp_soundboard) matByName.mat_harp_soundboard.color.set(p.board);
    if (matByName.mat_harp_gilt) matByName.mat_harp_gilt.color.set(p.gilt);
    if (matByName.mat_harp_brass) matByName.mat_harp_brass.color.set(p.brass);
    if (matByName.mat_harp_leather) matByName.mat_harp_leather.color.set(p.leather);
    if (matByName.mat_harp_cavity) matByName.mat_harp_cavity.color.set(p.dark);
    if (matByName.mat_harp_stage_glow) {
      matByName.mat_harp_stage_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_harp_stage_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_harp_stage_glow, p.glow, 1.45);
    }
  });

  const evalNeckPoint = (u) => {
    const z = L.colZ + (L.sbTopZ - L.colZ) * u;
    const archPeak = Math.sin(u * Math.PI) * 0.06 * S;
    const sWave = Math.sin(u * Math.PI * 1.85) * 0.095 * S;
    const baseLineY = (L.colTopY - 0.04 * S) * (1 - u) + (L.sbTopY + 0.02 * S) * u;
    const y = baseLineY + archPeak + sWave * (1 - u * 0.35);
    return [0, y, z];
  };

  const evalSoundboardCenter = (u) => {
    const y = L.sbBotY + 0.06 * S + (L.sbTopY - 0.05 * S - (L.sbBotY + 0.06 * S)) * u;
    const z = L.sbBotZ + 0.045 * S + (L.sbTopZ + 0.045 * S - (L.sbBotZ + 0.045 * S)) * u;
    return [0, y, z];
  };

  const pedPts = [
    [-0.17 * S, 0.25 * S], [0.17 * S, 0.25 * S],
    [0.25 * S, 0.08 * S], [0.23 * S, -0.15 * S],
    [0.12 * S, -0.26 * S], [-0.12 * S, -0.26 * S],
    [-0.23 * S, -0.15 * S], [-0.25 * S, 0.08 * S]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, L.pedestalH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const pedMesh = markNamedPart(makeMesh('harp_pedal_box', pedGeo, matWood));
  pedMesh.position.set(0, L.footH + L.pedestalH * 0.5, L.pedestalZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedRimPts = pedPts.map(([px, pz]) => [px * 1.05, pz * 1.05]);
  const pedRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedRimPts, 0.024 * S, 0.007 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 1
  }));
  const pedTopRim = markNamedPart(makeMesh('harp_pedestal_crown_rim', pedRimGeo, matGilt));
  pedTopRim.position.set(0, L.pedestalTopY - 0.006 * S, L.pedestalZ);
  const pedBotRim = makeMesh('harp_pedestal_base_rim', pedRimGeo, matGilt);
  pedBotRim.position.set(0, L.footH + 0.010 * S, L.pedestalZ);
  animGroup.add(pedTopRim, pedBotRim);
  pedRimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.042 * S, 0.018 * S], [0.030 * S, 0.038 * S],
    [0.036 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const [tag, fx, fz] of [
    ['fl', 0.16 * S, 0.22 * S], ['fr', -0.16 * S, 0.22 * S],
    ['bl', 0.15 * S, -0.18 * S], ['br', -0.15 * S, -0.18 * S]
  ]) {
    const foot = markNamedPart(makeMesh(`harp_claw_foot_${tag}`, footGeo, matGilt));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const pedalSlotGeo = makeRoundedBox(0.034 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.095 * S, 0.004 * S, 1, 2.5));
  const pedalPadGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.042 * S, 0.006 * S, 2, 2.3);
  const pedalSpecs = [
    { name: 'pedal_l_d', yawDeg: 112, articulated: false },
    { name: 'pedal_l_pivot', yawDeg: 134, articulated: true, ratio: 0.55 },
    { name: 'pedal_l_b', yawDeg: 156, articulated: false },
    { name: 'lever_pivot', yawDeg: 180, articulated: true, ratio: 1.0 },
    { name: 'pedal_r_f', yawDeg: 204, articulated: false },
    { name: 'pedal_r_pivot', yawDeg: 226, articulated: true, ratio: 0.72 },
    { name: 'pedal_r_a', yawDeg: 248, articulated: false }
  ];
  const pedalY = L.footH + 0.062 * S;
  const rPedalRing = 0.215 * S;
  for (const ps of pedalSpecs) {
    const rad = (ps.yawDeg * Math.PI) / 180;
    const px = Math.sin(rad) * rPedalRing;
    const pz = L.pedestalZ + Math.cos(rad) * rPedalRing;
    const slot = makeMesh(`harp_slot_${ps.name}`, pedalSlotGeo, matCavity);
    slot.position.set(px, pedalY, pz);
    slot.rotation.y = rad;
    animGroup.add(slot);

    if (ps.articulated) {
      const piv = markNamedPart(mountPivotAtLocal(ps.name, animGroup, [px, pedalY, pz], {
        role: ps.name === 'lever_pivot' ? 'pedal_lever_main' : 'pedal_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-14, 20] },
        defaultOpenRatio: pedalDepth * ps.ratio
      }));
      const yawOff = makeOffsetGroup(piv, `${ps.name}_yaw_offset`, { rot: [0, rad, 0] });
      const pressOff = makeOffsetGroup(yawOff, `${ps.name}_press_offset`, { rot: [pedalDepth * ps.ratio * 0.28, 0, 0] });
      const arm = makeMesh(`harp_arm_${ps.name}`, pedalArmGeo, matBrass);
      arm.position.set(0, 0, 0.042 * S);
      const pad = makeMesh(`harp_pad_${ps.name}`, pedalPadGeo, matLeather);
      pad.position.set(0, 0.004 * S, 0.088 * S);
      pressOff.add(arm, pad);
    } else {
      const staticGrp = makeOffsetGroup(animGroup, `harp_static_${ps.name}`, { rot: [0, rad, 0], pos: [px, pedalY, pz] });
      const arm = makeMesh(`harp_arm_${ps.name}`, pedalArmGeo, matBrass);
      arm.position.set(0, 0, 0.042 * S);
      const pad = makeMesh(`harp_pad_${ps.name}`, pedalPadGeo, matLeather);
      pad.position.set(0, 0.004 * S, 0.088 * S);
      staticGrp.add(arm, pad);
    }
  }
  pedalSlotGeo.dispose(); pedalArmGeo.dispose(); pedalPadGeo.dispose();

  const colH = L.colTopY - L.colBaseY;
  const colGeo = makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.092 * S, 0.036 * S], [0.072 * S, 0.068 * S],
    [0.080 * S, 0.095 * S], [0.056 * S, 0.13 * S], [0.052 * S, colH * 0.50],
    [0.045 * S, colH - 0.14 * S], [0.056 * S, colH - 0.10 * S],
    [0.052 * S, colH - 0.075 * S], [0.082 * S, colH - 0.025 * S],
    [0.088 * S, colH], [0, colH]
  ], 16);
  const colMesh = markNamedPart(makeMesh('harp_column_pillar', colGeo, matGilt));
  colMesh.position.set(0, L.colBaseY, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const fluteCount = 8;
  for (let i = 0; i < fluteCount; i++) {
    const ang = (i / fluteCount) * Math.PI * 2;
    const rFluteBot = 0.051 * S;
    const rFluteTop = 0.044 * S;
    const pA = [Math.cos(ang) * rFluteBot, L.colBaseY + 0.135 * S, L.colZ + Math.sin(ang) * rFluteBot];
    const pB = [Math.cos(ang) * rFluteTop, L.colTopY - 0.145 * S, L.colZ + Math.sin(ang) * rFluteTop];
    makeStrutBetween(`harp_column_flute_${i + 1}`, pA, pB, [0.0065 * S, 0.0055 * S], matBrass, {
      parent: animGroup, embed: 0.008 * S, radialSeg: 6
    });
  }

  const capRingGeo = makeLatheProfile([
    [0, 0], [0.094 * S, 0], [0.098 * S, 0.022 * S], [0.078 * S, 0.048 * S],
    [0.054 * S, 0.088 * S], [0, 0.095 * S]
  ], 14);
  const capRing = markNamedPart(makeMesh('harp_column_capital', capRingGeo, matGilt));
  capRing.position.set(0, L.colTopY - 0.005 * S, L.colZ);
  animGroup.add(capRing);
  capRingGeo.dispose();

  if (L.hasOrnateCrown) {
    const petalPts = [
      [-0.022 * S, 0], [0.022 * S, 0], [0.034 * S, 0.068 * S],
      [0.018 * S, 0.125 * S], [0, 0.148 * S], [-0.018 * S, 0.125 * S], [-0.034 * S, 0.068 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const petal = makeMesh(`harp_crown_petal_${i + 1}`, petalGeo, matGilt);
      const rPetal = 0.056 * S;
      petal.position.set(Math.sin(ang) * rPetal, L.colTopY + 0.022 * S, L.colZ + Math.cos(ang) * rPetal);
      petal.rotation.set(-0.22, ang, 0);
      animGroup.add(petal);
    }
    petalGeo.dispose();

    const voluteGeo = makeTaperedTube(
      [[0, 0, 0], [0.028 * S, 0.045 * S, 0.018 * S], [0.016 * S, 0.085 * S, 0.032 * S], [-0.008 * S, 0.078 * S, 0.015 * S]],
      [0.016 * S, 0.013 * S, 0.010 * S, 0.008 * S], 10, 6
    );
    for (const sgn of [-1, 1]) {
      const vol = makeMesh(`harp_crown_volute_${sgn > 0 ? 'l' : 'r'}`, voluteGeo, matBrass);
      vol.position.set(sgn * 0.052 * S, L.colTopY - 0.02 * S, L.colZ + 0.012 * S);
      vol.scale.x = sgn;
      animGroup.add(vol);
    }
    voluteGeo.dispose();

    const finialGem = markNamedPart(makeMesh('harp_crown_finial_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false));
    finialGem.position.set(0, L.H - 0.042 * S, L.colZ);
    animGroup.add(finialGem);
  } else {
    const capDomeGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.062 * S, 0.032 * S], [0.036 * S, 0.064 * S], [0, 0.076 * S]
    ], 12);
    const capDome = markNamedPart(makeMesh('harp_column_cap_modern', capDomeGeo, matBrass));
    capDome.position.set(0, L.colTopY + 0.025 * S, L.colZ);
    animGroup.add(capDome);
    capDomeGeo.dispose();
  }

  const sbProfile = [
    [-1.0, 0.0], [1.0, 0.0],
    [0.96, -0.35], [0.76, -0.78], [0.42, -1.0],
    [-0.42, -1.0], [-0.76, -0.78], [-0.96, -0.35]
  ];
  const sbPath = [];
  const sbStations = [];
  const sbSteps = 8;
  for (let i = 0; i <= sbSteps; i++) {
    const t = i / sbSteps;
    const py = L.sbBotY + (L.sbTopY - L.sbBotY) * t;
    const pz = L.sbBotZ + (L.sbTopZ - L.sbBotZ) * t;
    sbPath.push([0, py, pz]);
    const halfW = (0.215 - 0.142 * t) * S;
    const depth = (0.235 - 0.135 * t) * S;
    sbStations.push({ t, profile: sbProfile, scaleX: halfW, scaleY: depth });
  }
  const soundboxGeo = makeLoftSurface(sbPath, sbStations, {
    tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const soundboxMesh = markNamedPart(makeMesh('harp_soundbox_shell', soundboxGeo, matWood));
  animGroup.add(soundboxMesh);
  soundboxGeo.dispose();

  const sbSlopeAngle = Math.atan2(L.sbTopZ - L.sbBotZ, L.sbTopY - L.sbBotY);
  const sbLen = Math.hypot(L.sbTopZ - L.sbBotZ, L.sbTopY - L.sbBotY);
  const sbMidY = (L.sbBotY + L.sbTopY) * 0.5;
  const sbMidZ = (L.sbBotZ + L.sbTopZ) * 0.5;

  const boardFacePts = [
    [-0.205 * S, -sbLen * 0.49], [0.205 * S, -sbLen * 0.49],
    [0.068 * S, sbLen * 0.49], [-0.068 * S, sbLen * 0.49]
  ];
  const boardFaceGeo = makeBeveledExtrude(boardFacePts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const boardFaceMesh = markNamedPart(makeMesh('harp_soundboard_face', boardFaceGeo, matBoard));
  boardFaceMesh.position.set(0, sbMidY, sbMidZ + 0.010 * S);
  boardFaceMesh.rotation.x = sbSlopeAngle;
  animGroup.add(boardFaceMesh);
  boardFaceGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_harp_board_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9963A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.08);
    ctx2d.lineTo(w * 0.76, h * 0.08);
    ctx2d.lineTo(w * 0.92, h * 0.92);
    ctx2d.lineTo(w * 0.08, h * 0.92);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    for (let k = 0; k < 5; k++) {
      const cy = h * (0.24 + k * 0.14);
      const span = w * (0.16 + k * 0.05);
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 - span, cy, 12, 0, Math.PI * 2);
      ctx2d.arc(w * 0.5 + span, cy, 12, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#B8822A';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CONCERT GRAND', w * 0.5, h * 0.17, w * 0.44);
  }, { width: 256, height: 512, roughness: 0.45, metalness: 0.30 });
  mountSurfaceDecal('harp_soundboard_filigree', boardFaceMesh, matBoardDecal, [0.24 * S, sbLen * 0.76], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const pRibBot = evalSoundboardCenter(0.0);
  const pRibTop = evalSoundboardCenter(1.0);
  makeStrutBetween('harp_string_center_rib', pRibBot, pRibTop, [0.020 * S, 0.013 * S], matWood, {
    parent: animGroup, embed: 0.012 * S, radialSeg: 8
  });

  const holeGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const holeRimGeo = new THREE.TorusGeometry(0.043 * S, 0.006 * S, 6, 14);
  for (let i = 0; i < 4; i++) {
    const t = 0.18 + i * 0.20;
    const hy = L.sbBotY + (L.sbTopY - L.sbBotY) * t;
    const depthAtT = (0.235 - 0.135 * t) * S;
    const hz = L.sbBotZ + (L.sbTopZ - L.sbBotZ) * t - depthAtT + 0.005 * S;
    const sc = 1.0 - i * 0.12;
    const hole = makeMesh(`harp_soundhole_${i + 1}`, holeGeo, matCavity, false);
    hole.position.set(0, hy, hz);
    hole.rotation.set(sbSlopeAngle - Math.PI * 0.5, 0, 0);
    hole.scale.set(sc * 0.85, 1, sc * 1.25);
    const rim = makeMesh(`harp_soundhole_rim_${i + 1}`, holeRimGeo, matGilt);
    rim.position.set(0, hy, hz - 0.003 * S);
    rim.rotation.set(sbSlopeAngle, 0, 0);
    rim.scale.set(sc * 0.85, sc * 1.25, 1);
    animGroup.add(hole, rim);
  }
  holeGeo.dispose(); holeRimGeo.dispose();

  const kneeMesh = markNamedPart(makeMesh('harp_knee_block', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.145 * S, 0.16 * S, 0.026 * S, 2, smoothVal)), matWood));
  kneeMesh.position.set(0, L.sbTopY + 0.01 * S, L.sbTopZ - 0.015 * S);
  animGroup.add(kneeMesh);

  const kneePlaque = makeMesh('harp_knee_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.6)), matGilt);
  kneePlaque.position.set(0, L.sbTopY + 0.01 * S, L.sbTopZ - 0.095 * S);
  animGroup.add(kneePlaque);

  const neckPts = [];
  const neckRadii = [];
  const neckSamples = 16;
  for (let i = 0; i <= neckSamples; i++) {
    const u = i / neckSamples;
    neckPts.push(evalNeckPoint(u));
    neckRadii.push((0.044 - 0.012 * u) * S);
  }
  const neckGeo = makeTaperedTube(neckPts, neckRadii, 20, 10, {
    profile: 'rect', aspect: 2.05, normalHint: [0, 1, 0]
  });
  const neckMesh = markNamedPart(makeMesh('harp_harmonic_neck', neckGeo, matWood));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const platePts = neckPts.map(([nx, ny, nz]) => [nx + 0.032 * S, ny - 0.004 * S, nz]);
  const plateGeo = makeTaperedTube(platePts, neckRadii.map((r) => r * 0.72), 18, 8, {
    profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0]
  });
  const plateMesh = markNamedPart(makeMesh('harp_brass_action_plate', plateGeo, matGilt));
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const stringCount = 21;
  const pinGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.042 * S], [0.009 * S, 0.048 * S], [0, 0.050 * S]
  ], 6);
  const discGeo = makeLatheProfile([
    [0, 0], [0.0095 * S, 0], [0.0095 * S, 0.006 * S], [0, 0.006 * S]
  ], 8);

  for (let i = 0; i < stringCount; i++) {
    const u = 0.07 + (i / (stringCount - 1)) * 0.85;
    const pTop = evalNeckPoint(u);
    const pBot = evalSoundboardCenter(u);
    const matStr = (i % 7 === 0) ? matStringRed : (i % 7 === 3 ? matStringBlue : matStringGold);
    const rStr = (0.0042 - 0.0016 * u) * S;
    makeStrutBetween(
      `harp_string_${i + 1}`,
      [0, pTop[1] - 0.028 * S, pTop[2]],
      [0, pBot[1], pBot[2]],
      rStr,
      matStr,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 6, shadow: false }
    );

    if (i % 2 === 0) {
      const pin = makeMesh(`harp_tuning_pin_${i + 1}`, pinGeo, matBrass, false);
      pin.position.set(0.024 * S, pTop[1] + 0.012 * S, pTop[2]);
      pin.rotation.z = -Math.PI * 0.5;
      const disc = makeMesh(`harp_action_disc_${i + 1}`, discGeo, matGilt, false);
      disc.position.set(0.044 * S, pTop[1] - 0.014 * S, pTop[2]);
      disc.rotation.z = -Math.PI * 0.5;
      animGroup.add(pin, disc);
    }
  }
  pinGeo.dispose(); discGeo.dispose();

  let standGroup = null;
  if (L.hasMusicStand) {
    standGroup = makeOffsetGroup(animGroup, 'harp_music_stand_group', { pos: [L.standX, 0, L.standZ], rot: [0, -0.42, 0] });

    const hubGeo = makeLatheProfile([
      [0, 0], [0.045 * S, 0], [0.048 * S, 0.032 * S], [0.026 * S, 0.075 * S], [0, 0.078 * S]
    ], 10);
    const hub = markNamedPart(makeMesh('stand_base_hub', hubGeo, matBrass));
    hub.position.set(0, 0.015 * S, 0);
    standGroup.add(hub);
    hubGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2 + Math.PI / 6;
      const fx = Math.cos(ang) * 0.145 * S;
      const fz = Math.sin(ang) * 0.145 * S;
      makeStrutBetween(`stand_tripod_leg_${k + 1}`, [0, 0.045 * S, 0], [fx, 0.012 * S, fz], [0.011 * S, 0.009 * S], matBrass, {
        parent: standGroup, embed: 0.010 * S, radialSeg: 6
      });
      const pad = makeMesh(`stand_tripod_pad_${k + 1}`, makeRoundedBox(0.026 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5), matLeather);
      pad.position.set(fx, 0.008 * S, fz);
      standGroup.add(pad);
    }

    const shaftGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.016 * S, L.standH * 0.55], [0.024 * S, L.standH * 0.56],
      [0.024 * S, L.standH * 0.59], [0.012 * S, L.standH * 0.60], [0.012 * S, L.standH], [0, L.standH]
    ], 10);
    const shaft = markNamedPart(makeMesh('stand_shaft', shaftGeo, matBrass));
    shaft.position.set(0, 0.045 * S, 0);
    standGroup.add(shaft);
    shaftGeo.dispose();

    const deskHost = makeOffsetGroup(standGroup, 'stand_desk_tilt', { pos: [0, L.standH + 0.03 * S, 0], rot: [-0.48, 0, 0] });
    const deskPlate = markNamedPart(makeMesh('stand_music_desk', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.016 * S, 0.006 * S, 2, 2.6)), matWood));
    const deskLedge = makeMesh('stand_music_ledge', bakeConvexEdgeHighlight(makeRoundedBox(0.43 * S, 0.016 * S, 0.046 * S, 0.005 * S, 1, 2.6)), matGilt);
    deskLedge.position.set(0, -0.145 * S, 0.024 * S);
    const sheetMesh = markNamedPart(makeMesh('stand_sheet_music', makeRoundedBox(0.36 * S, 0.25 * S, 0.006 * S, 0.002 * S, 1, 2.6), matPaper));
    sheetMesh.position.set(0, -0.005 * S, 0.012 * S);
    deskHost.add(deskPlate, deskLedge, sheetMesh);

    const matScoreDecal = makeCanvasDecal('mat_harp_score_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF7E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D8C7A8';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 14);
      ctx2d.lineTo(w * 0.5, h - 14);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B241C';
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CONCERTO IN C', w * 0.25, 36, w * 0.40);
      ctx2d.fillText('ADAGIO', w * 0.75, 36, w * 0.40);
      ctx2d.strokeStyle = '#3B332A';
      ctx2d.lineWidth = 2;
      for (const sideX of [0.06, 0.54]) {
        for (let st = 0; st < 4; st++) {
          const baseY = 62 + st * 48;
          for (let ln = 0; ln < 5; ln++) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * sideX, baseY + ln * 6);
            ctx2d.lineTo(w * (sideX + 0.40), baseY + ln * 6);
            ctx2d.stroke();
          }
          for (let nt = 0; nt < 6; nt++) {
            const nx = w * (sideX + 0.04 + nt * 0.062);
            const ny = baseY + ((nt * 7 + st * 3) % 5) * 6;
            ctx2d.beginPath();
            ctx2d.ellipse(nx, ny, 4.5, 3.2, -0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(nx + 4, ny);
            ctx2d.lineTo(nx + 4, ny - 16);
            ctx2d.stroke();
          }
        }
      }
    }, { width: 512, height: 320, roughness: 0.78, metalness: 0.0, transparent: false });
    mountSurfaceDecal('stand_sheet_score_decal', sheetMesh, matScoreDecal, [0.34 * S, 0.23 * S], {
      face: '+z', surfaceOffset: 0.003 * S, parent: deskHost
    });

    const lampClip = makeMesh('stand_lamp_clip', makeRoundedBox(0.056 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    lampClip.position.set(0, 0.15 * S, 0.010 * S);
    const lampHood = markNamedPart(makeMesh('stand_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.048 * S, 0.010 * S, 2, 2.4)), matGilt));
    lampHood.position.set(0, 0.185 * S, 0.052 * S);
    const lampBulb = makeMesh('stand_lamp_bulb', makeRoundedBox(0.15 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false);
    lampBulb.position.set(0, 0.170 * S, 0.052 * S);
    deskHost.add(lampClip, lampHood, lampBulb);
    makeStrutBetween('stand_lamp_neck', [0, 0.158 * S, 0.012 * S], [0, 0.185 * S, 0.038 * S], 0.008 * S, matBrass, {
      parent: deskHost, embed: 0.008 * S, radialSeg: 6
    });
  }

  addSocket('seat_point', animGroup, [0, 0.46 * S, -0.78 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.pedestalTopY + 0.006 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.H, L.colZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([pedMesh], { name: 'col_harp_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider([colMesh, soundboxMesh, neckMesh], { name: 'col_harp_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (standGroup) {
    addAutoCollider([standGroup], { name: 'col_music_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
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