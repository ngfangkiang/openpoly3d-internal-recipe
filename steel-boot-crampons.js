// Asset: steel_boot_crampons | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Pair of 12-point forged chromoly steel alpine boot crampons with hinged heel-lock levers,
// telescoping flex bars, anti-balling snow plates, wire toe bails, and nylon ankle straps.

export const meta = {
  id: 'steel_boot_crampons',
  name: 'Steel Boot Crampons',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hinged_mechanism', 'mountaineering_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'alpine', 'mountaineering', 'climbing', 'crampons', 'winter', 'steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left crampon boot sole bed for mounting alpine boots or small trail gear',
    slot_2: 'Right crampon boot sole bed for mounting alpine boots or small trail gear',
    top_stack: 'Center display anchor above the crampon pair for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_crimson',
      options: ['alpine_crimson', 'glacier_cyan', 'summit_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bootLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.26,
      max: 0.34,
      step: 0.01
    },
    hasSnowPlates: {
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Crimson 12-Point',
      values: { colorway: 'alpine_crimson', accentColor: '', bootLength: 0.30, hasSnowPlates: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Stripped 10-Point',
      values: { colorway: 'glacier_cyan', accentColor: '', bootLength: 0.26, hasSnowPlates: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expedition Summit Pair',
      values: { colorway: 'summit_amber', accentColor: '', bootLength: 0.34, hasSnowPlates: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glacier Night-Rescue Kit',
      values: { colorway: 'glacier_cyan', accentColor: '#00E5FF', bootLength: 0.31, hasSnowPlates: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Bail Technical Frame',
      values: { colorway: 'alpine_crimson', accentColor: '#FF9E2C', bootLength: 0.32, hasSnowPlates: false, openAmount: 0.8, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'alpine_ice_axe',
    'climbing_rope_coil',
    'insulated_camp_thermos',
    'trekking_poles_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_crimson', 'glacier_cyan', 'summit_amber'], 'alpine_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bootLength = clamp(options.bootLength, 0.26, 0.34, 0.30);
  const hasSnowPlates = options.hasSnowPlates !== undefined ? Boolean(options.hasSnowPlates) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bootLength, hasSnowPlates, openAmount, nightMode, scale: scaleVal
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
    alpine_crimson: {
      steel: '#BCC8D4',
      darkSteel: '#3A414A',
      polymer: '#C93B4B',
      webbing: '#2B313A',
      buckle: '#D4A24C',
      beacon: '#FF9E2C'
    },
    glacier_cyan: {
      steel: '#C4D2DE',
      darkSteel: '#36414E',
      polymer: '#2F6FD6',
      webbing: '#1F2C3D',
      buckle: '#9EB4C8',
      beacon: '#00E5FF'
    },
    summit_amber: {
      steel: '#B6C0CA',
      darkSteel: '#3E3B38',
      polymer: '#D97B29',
      webbing: '#352E28',
      buckle: '#E0B04A',
      beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_crimson;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const cramponL = bootLength * 1.32 * S;
  const frontW = 0.142 * S;
  const heelW = 0.118 * S;
  const pairHalfGap = 0.112 * S;
  const spikeH = 0.048 * S;
  const plateT = 0.012 * S;
  const frameY = spikeH;
  const frontLen = 0.168 * S;
  const heelLen = 0.128 * S;
  const frontCenterZ = cramponL * 0.5 - frontLen * 0.5;
  const heelCenterZ = -cramponL * 0.5 + heelLen * 0.5;
  const heelRearZ = -cramponL * 0.5;
  const barLen = Math.max(0.08 * S, (frontCenterZ - heelCenterZ) + 0.04 * S);
  const rWire = 0.0055 * S;
  const rWheel = 0.0125 * S;
  const rRivet = 0.0052 * S;
  const staggerZ = 0.016 * S;
  const leverHingeY = frameY + plateT + 0.036 * S;
  const leverHingeZ = heelRearZ - 0.008 * S;
  const L = strictLayout({
    S, cramponL, frontW, heelW, pairHalfGap, spikeH, plateT, frameY,
    frontLen, heelLen, frontCenterZ, heelCenterZ, heelRearZ, barLen,
    rWire, rWheel, rRivet, staggerZ, leverHingeY, leverHingeZ,
    hasSnowPlates
  });

  const matSteel = makeMat('mat_crampon_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkSteel = makeMat('mat_crampon_dark_steel', 'secondary_trim', {
    color: pal.darkSteel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matPolymer = makeMat('mat_crampon_polymer', 'primary_surface', {
    color: pal.polymer,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWebbing = makeMat('mat_crampon_webbing', 'cloth_accent', {
    color: pal.webbing,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBuckle = makeMat('mat_crampon_buckle', 'metal_hardware', {
    color: pal.buckle,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBeacon = makeMat('mat_crampon_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_crampon_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.moveTo(22, h - 22);
    ctx2d.lineTo(48, 22);
    ctx2d.lineTo(66, 52);
    ctx2d.lineTo(82, 32);
    ctx2d.lineTo(104, h - 22);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALPINE', 116, h * 0.40, w - 130);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CrMo-12', 116, h * 0.72, w - 130);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_crimson;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crampon_steel) matByName.mat_crampon_steel.color.set(p.steel);
    if (matByName.mat_crampon_dark_steel) matByName.mat_crampon_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_crampon_polymer) matByName.mat_crampon_polymer.color.set(p.polymer);
    if (matByName.mat_crampon_webbing) matByName.mat_crampon_webbing.color.set(p.webbing);
    if (matByName.mat_crampon_buckle) matByName.mat_crampon_buckle.color.set(p.buckle);
    if (matByName.mat_crampon_beacon) {
      matByName.mat_crampon_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crampon_beacon, bHex, 0.15);
      setNightEmissive(matByName.mat_crampon_beacon, bHex, 1.35);
    }
  });

  // Shared sculpted geometries for the left/right pair
  const frontPts = [
    [-L.frontW * 0.34, L.frontLen * 0.50],
    [L.frontW * 0.34, L.frontLen * 0.50],
    [L.frontW * 0.50, L.frontLen * 0.18],
    [L.frontW * 0.46, -L.frontLen * 0.24],
    [L.frontW * 0.28, -L.frontLen * 0.50],
    [-L.frontW * 0.28, -L.frontLen * 0.50],
    [-L.frontW * 0.46, -L.frontLen * 0.24],
    [-L.frontW * 0.50, L.frontLen * 0.18]
  ];
  const frontPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontPts, L.plateT, 0.003 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  const heelPts = [
    [-L.heelW * 0.36, L.heelLen * 0.50],
    [L.heelW * 0.36, L.heelLen * 0.50],
    [L.heelW * 0.50, L.heelLen * 0.10],
    [L.heelW * 0.42, -L.heelLen * 0.34],
    [L.heelW * 0.20, -L.heelLen * 0.50],
    [-L.heelW * 0.20, -L.heelLen * 0.50],
    [-L.heelW * 0.42, -L.heelLen * 0.34],
    [-L.heelW * 0.50, L.heelLen * 0.10]
  ];
  const heelPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelPts, L.plateT, 0.003 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  // Downward traction spike blade (extruded along X so its cutting profile spans Y-Z)
  const downSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.013 * S, 0.006 * S],
    [0.013 * S, 0.006 * S],
    [0.008 * S, -L.spikeH * 0.52],
    [0.0, -L.spikeH],
    [-0.009 * S, -L.spikeH * 0.48]
  ], 0.0065 * S, 0.0016 * S, { axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1 }));

  // Forward vertical-serrated ice-climbing front point (extruded along X; u -> +Z)
  const frontPointGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, 0.011 * S],
    [0.018 * S, 0.008 * S],
    [0.032 * S, 0.003 * S],
    [0.048 * S, -0.008 * S],
    [0.062 * S, -0.015 * S],
    [0.036 * S, -0.017 * S],
    [0.022 * S, -0.012 * S],
    [0.008 * S, -0.016 * S],
    [-0.012 * S, -0.009 * S]
  ], 0.0072 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.0012 * S, bevelSegments: 1 }));

  // Center telescoping linking bar & spring clip
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.009 * S, L.barLen, 0.0025 * S, 1, 2.4));
  const barClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.032 * S, 0.003 * S, 1, 2.5));
  const barHoleGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.011 * S, 8);

  // Toe bail wire arch & thermoplastic bumper
  const toeBailPts = [
    [-L.frontW * 0.42, 0.002 * S, -0.006 * S],
    [-L.frontW * 0.44, 0.028 * S, 0.020 * S],
    [-L.frontW * 0.28, 0.052 * S, 0.058 * S],
    [0.0, 0.058 * S, 0.072 * S],
    [L.frontW * 0.28, 0.052 * S, 0.058 * S],
    [L.frontW * 0.44, 0.028 * S, 0.020 * S],
    [L.frontW * 0.42, 0.002 * S, -0.006 * S]
  ];
  const toeBailGeo = makeTaperedTube(toeBailPts, L.rWire, 20, 8, { profile: 'round', capEnds: true });
  const toeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.022 * S, 0.0035 * S, 1, 2.4));
  const toeBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.3));

  // Heel side spur posts & rear wire hinge bar
  const heelPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.024 * S, 0.0035 * S, 1, 2.4));
  const heelBarPts = [
    [-L.heelW * 0.42, 0.0, 0.010 * S],
    [-L.heelW * 0.42, 0.0, -0.012 * S],
    [0.0, 0.0, -0.016 * S],
    [L.heelW * 0.42, 0.0, -0.012 * S],
    [L.heelW * 0.42, 0.0, 0.010 * S]
  ];
  const heelBarGeo = makeTaperedTube(heelBarPts, L.rWire * 0.95, 16, 8, { profile: 'round', capEnds: true });

  // Hinged heel lever arm, thumb tab, micro-adjuster wheel & night-rescue beacon
  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, -0.006 * S],
    [0.026 * S, -0.006 * S],
    [0.032 * S, 0.044 * S],
    [0.022 * S, 0.070 * S],
    [-0.022 * S, 0.070 * S],
    [-0.032 * S, 0.044 * S]
  ], 0.014 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
  const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.024 * S, 0.0045 * S, 2, 2.4));
  const wheelGeo = makeLatheProfile([
    [0.0, -0.007 * S],
    [L.rWheel, -0.007 * S],
    [L.rWheel * 1.08, -0.003 * S],
    [L.rWheel * 1.08, 0.003 * S],
    [L.rWheel, 0.007 * S],
    [0.0, 0.007 * S]
  ], 14);
  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.008 * S, 0.0025 * S, 1, 2.4));

  // Ankle retention webbing strap & anodized double-D buckle
  const strapPts = [
    [0.0, L.leverHingeY + 0.054 * S, L.leverHingeZ + 0.006 * S],
    [L.heelW * 0.56, L.frameY + 0.118 * S, L.heelCenterZ + 0.026 * S],
    [L.frontW * 0.36, L.frameY + 0.146 * S, 0.022 * S],
    [0.0, L.frameY + 0.124 * S, L.frontCenterZ + 0.036 * S],
    [-L.frontW * 0.36, L.frameY + 0.146 * S, 0.022 * S],
    [-L.heelW * 0.56, L.frameY + 0.118 * S, L.heelCenterZ + 0.026 * S],
    [0.0, L.leverHingeY + 0.054 * S, L.leverHingeZ + 0.006 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 28, 8, {
    profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0], closed: true
  });
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.034 * S, 0.003 * S, 1, 2.4));
  const bucklePinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.028 * S, 0.006 * S, 0.0018 * S, 1, 2.2));
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.2));

  // Optional anti-balling snow plates + rivets (toggled by hasSnowPlates)
  const frontSnowGeo = hasSnowPlates ? makeBeveledExtrude(
    frontPts.map(([px, pz]) => [px * 0.78, pz * 0.78]),
    0.009 * S, 0.0022 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ) : null;
  const heelSnowGeo = hasSnowPlates ? makeBeveledExtrude(
    heelPts.map(([px, pz]) => [px * 0.76, pz * 0.76]),
    0.009 * S, 0.0022 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ) : null;
  const rivetGeo = hasSnowPlates ? new THREE.SphereGeometry(L.rRivet, 8, 6) : null;

  const cramponGroups = {};

  for (const [sideTag, sgn, zOff] of [['l', 1, L.staggerZ], ['r', -1, -L.staggerZ]]) {
    const xBase = sgn * L.pairHalfGap;
    const cGroup = makeGroup(`crampon_${sideTag}_group`);
    cGroup.position.set(xBase, 0, zOff);
    animGroup.add(cGroup);
    cramponGroups[sideTag] = cGroup;

    // 1. Front & Heel Forged Steel Chassis Plates
    const frontPlate = markNamedPart(makeMesh(`front_plate_${sideTag}`, frontPlateGeo, matSteel));
    frontPlate.position.set(0, L.frameY + L.plateT * 0.5, L.frontCenterZ);
    cGroup.add(frontPlate);

    const heelPlate = markNamedPart(makeMesh(`heel_plate_${sideTag}`, heelPlateGeo, matSteel));
    heelPlate.position.set(0, L.frameY + L.plateT * 0.5, L.heelCenterZ);
    cGroup.add(heelPlate);

    // Branded alpine technical decal on top of front chassis deck
    mountSurfaceDecal(`spec_badge_${sideTag}`, frontPlate, matSpecDecal, [0.068 * S, 0.034 * S], {
      face: '+y',
      offsetUV: [0, -0.026 * S],
      surfaceOffset: 0.0045 * S,
      parent: cGroup
    });

    // 2. Center Telescoping Linking Bar & Adjustment Clip
    const linkBar = markNamedPart(makeMesh(`linking_bar_${sideTag}`, barGeo, matDarkSteel));
    linkBar.position.set(0, L.frameY + L.plateT + 0.0025 * S, (L.frontCenterZ + L.heelCenterZ) * 0.5);
    cGroup.add(linkBar);

    const barClip = makeMesh(`bar_lock_clip_${sideTag}`, barClipGeo, matBuckle);
    barClip.position.set(0, L.frameY + L.plateT + 0.006 * S, L.heelCenterZ + L.heelLen * 0.34);
    cGroup.add(barClip);

    for (let hi = 0; hi < 4; hi++) {
      const holeStud = makeMesh(`bar_detent_${sideTag}_${hi + 1}`, barHoleGeo, matSteel);
      holeStud.position.set(0, L.frameY + L.plateT + 0.003 * S, L.heelCenterZ + 0.065 * S + hi * 0.026 * S);
      cGroup.add(holeStud);
    }

    // 3. Dual Serrated Front Ice Points
    for (const [pi, px] of [[1, -0.028 * S], [2, 0.028 * S]]) {
      const fp = makeMesh(`front_point_${sideTag}_${pi}`, frontPointGeo, matSteel);
      fp.position.set(px, L.frameY + L.plateT * 0.45, L.frontCenterZ + L.frontLen * 0.46);
      cGroup.add(fp);
    }

    // 4. Forefoot Lateral Downward Spikes (4 per crampon)
    const frontSpikeCoords = [
      [-L.frontW * 0.42, L.frontCenterZ + 0.036 * S],
      [L.frontW * 0.42, L.frontCenterZ + 0.036 * S],
      [-L.frontW * 0.44, L.frontCenterZ - 0.026 * S],
      [L.frontW * 0.44, L.frontCenterZ - 0.026 * S]
    ];
    for (const [si, [sx, sz]] of frontSpikeCoords.entries()) {
      const sp = makeMesh(`front_spike_${sideTag}_${si + 1}`, downSpikeGeo, matSteel);
      sp.position.set(sx, L.frameY, sz);
      cGroup.add(sp);
    }

    // 5. Heel Downward Spikes (4 per crampon)
    const heelSpikeCoords = [
      [-L.heelW * 0.42, L.heelCenterZ + 0.032 * S],
      [L.heelW * 0.42, L.heelCenterZ + 0.032 * S],
      [-L.heelW * 0.38, L.heelCenterZ - 0.032 * S],
      [L.heelW * 0.38, L.heelCenterZ - 0.032 * S]
    ];
    for (const [si, [sx, sz]] of heelSpikeCoords.entries()) {
      const sp = makeMesh(`heel_spike_${sideTag}_${si + 1}`, downSpikeGeo, matSteel);
      sp.position.set(sx, L.frameY, sz);
      cGroup.add(sp);
    }

    // 6. Optional Anti-Balling Snow Plates, Rivets & 2 Mid-Arch Technical Spikes (12-point upgrade)
    if (hasSnowPlates && frontSnowGeo && heelSnowGeo && rivetGeo) {
      const fSnow = markNamedPart(makeMesh(`front_snow_plate_${sideTag}`, frontSnowGeo, matPolymer));
      fSnow.position.set(0, L.frameY - 0.004 * S, L.frontCenterZ);
      cGroup.add(fSnow);

      const hSnow = markNamedPart(makeMesh(`heel_snow_plate_${sideTag}`, heelSnowGeo, matPolymer));
      hSnow.position.set(0, L.frameY - 0.004 * S, L.heelCenterZ);
      cGroup.add(hSnow);

      for (const [mi, mx] of [[1, -L.frontW * 0.31], [2, L.frontW * 0.31]]) {
        const midSp = makeMesh(`mid_spike_${sideTag}_${mi}`, downSpikeGeo, matSteel);
        midSp.position.set(mx, L.frameY, L.frontCenterZ - L.frontLen * 0.42);
        cGroup.add(midSp);
      }

      const rivetCoords = [
        [-L.frontW * 0.24, L.frontCenterZ + 0.034 * S],
        [L.frontW * 0.24, L.frontCenterZ + 0.034 * S],
        [-L.heelW * 0.22, L.heelCenterZ - 0.018 * S],
        [L.heelW * 0.22, L.heelCenterZ - 0.018 * S]
      ];
      for (const [ri, [rx, rz]] of rivetCoords.entries()) {
        const rv = makeMesh(`snow_rivet_${sideTag}_${ri + 1}`, rivetGeo, matDarkSteel);
        rv.position.set(rx, L.frameY + L.plateT + 0.0015 * S, rz);
        cGroup.add(rv);
      }
    }

    // 7. Front Toe Bail & Thermoplastic Bumper
    const toeBail = markNamedPart(makeMesh(`toe_bail_${sideTag}`, toeBailGeo, matDarkSteel));
    toeBail.position.set(0, L.frameY + L.plateT, L.frontCenterZ + 0.018 * S);
    cGroup.add(toeBail);

    const toeBumper = makeMesh(`toe_bumper_${sideTag}`, toeBumperGeo, matPolymer);
    toeBumper.position.set(0, L.frameY + L.plateT + 0.056 * S, L.frontCenterZ + 0.088 * S);
    cGroup.add(toeBumper);

    for (const [li, lx] of [[1, -L.frontW * 0.44], [2, L.frontW * 0.44]]) {
      const lug = makeMesh(`toe_lug_${sideTag}_${li}`, toeLugGeo, matSteel);
      lug.position.set(lx, L.frameY + L.plateT + 0.008 * S, L.frontCenterZ + 0.012 * S);
      cGroup.add(lug);
    }

    // 8. Rear Heel Spur Posts & Crossbar
    for (const [pi, px] of [[1, -L.heelW * 0.42], [2, L.heelW * 0.42]]) {
      const hPost = makeMesh(`heel_post_${sideTag}_${pi}`, heelPostGeo, matSteel);
      hPost.position.set(px, L.frameY + L.plateT + 0.018 * S, L.heelRearZ + 0.014 * S);
      cGroup.add(hPost);
    }

    const heelBar = makeMesh(`heel_bail_bar_${sideTag}`, heelBarGeo, matDarkSteel);
    heelBar.position.set(0, L.leverHingeY, L.heelRearZ + 0.004 * S);
    cGroup.add(heelBar);

    // 9. Hinged Heel-Lock Lever Pivot (Zeroed Rest Pose; preview angle sunk into offset group)
    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${sideTag}_pivot`, cGroup, [0, L.leverHingeY, L.leverHingeZ], {
      role: 'heel_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, `lever_${sideTag}_offset`, { rot: [-openAmount * 1.38, 0, 0] });

    const leverArm = markNamedPart(makeMesh(`heel_lever_arm_${sideTag}`, leverArmGeo, matPolymer));
    leverArm.position.set(0, 0.004 * S, -0.004 * S);
    leverOffset.add(leverArm);

    const leverTab = makeMesh(`heel_lever_tab_${sideTag}`, leverTabGeo, matDarkSteel);
    leverTab.position.set(0, 0.068 * S, -0.004 * S);
    leverOffset.add(leverTab);

    const adjWheel = makeMesh(`heel_adjuster_wheel_${sideTag}`, wheelGeo, matBuckle);
    adjWheel.rotation.z = Math.PI * 0.5;
    adjWheel.position.set(0, 0.0, 0.004 * S);
    leverOffset.add(adjWheel);

    const beacon = makeMesh(`rescue_beacon_${sideTag}`, beaconGeo, matBeacon, false);
    beacon.position.set(0, 0.036 * S, -0.013 * S);
    leverOffset.add(beacon);

    // 10. Ankle Retention Webbing Strap & Anodized Cinch Buckle
    const ankleStrap = markNamedPart(makeMesh(`ankle_strap_${sideTag}`, strapGeo, matWebbing));
    cGroup.add(ankleStrap);

    const outerSgn = sgn;
    const buckleFrame = markNamedPart(makeMesh(`ankle_buckle_${sideTag}`, buckleFrameGeo, matBuckle));
    buckleFrame.position.set(outerSgn * (L.heelW * 0.58), L.frameY + 0.122 * S, L.heelCenterZ + 0.034 * S);
    cGroup.add(buckleFrame);

    const bucklePin = makeMesh(`ankle_buckle_pin_${sideTag}`, bucklePinGeo, matDarkSteel);
    bucklePin.position.set(outerSgn * (L.heelW * 0.58), L.frameY + 0.122 * S, L.heelCenterZ + 0.034 * S);
    cGroup.add(bucklePin);

    const keeper = makeMesh(`strap_keeper_${sideTag}`, keeperGeo, matPolymer);
    keeper.position.set(outerSgn * (L.frontW * 0.44), L.frameY + 0.136 * S, 0.008 * S);
    cGroup.add(keeper);
  }

  // Dispose temporary shared geometries
  frontPlateGeo.dispose();
  heelPlateGeo.dispose();
  downSpikeGeo.dispose();
  frontPointGeo.dispose();
  barGeo.dispose();
  barClipGeo.dispose();
  barHoleGeo.dispose();
  toeBailGeo.dispose();
  toeLugGeo.dispose();
  toeBumperGeo.dispose();
  heelPostGeo.dispose();
  heelBarGeo.dispose();
  leverArmGeo.dispose();
  leverTabGeo.dispose();
  wheelGeo.dispose();
  beaconGeo.dispose();
  strapGeo.dispose();
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();
  keeperGeo.dispose();
  if (frontSnowGeo) frontSnowGeo.dispose();
  if (heelSnowGeo) heelSnowGeo.dispose();
  if (rivetGeo) rivetGeo.dispose();

  // Sockets
  addSocket('slot_1', animGroup, [L.pairHalfGap, L.frameY + L.plateT + 0.008 * S, L.staggerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.pairHalfGap, L.frameY + L.plateT + 0.008 * S, -L.staggerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.frameY + 0.155 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Low-poly analytical colliders (1 per crampon)
  addAutoCollider(cramponGroups.l, {
    name: 'col_crampon_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cramponGroups.r, {
    name: 'col_crampon_r',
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