// Asset: manual_can_opener | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Mechanically accurate Class-2 lever manual can opener with front pivot, hinged clamping handle,
// meshing serrated traction cog, beveled cutting wheel, and butterfly turn-key crank.

export const meta = {
  id: 'manual_can_opener',
  name: 'Manual Can Opener',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'kitchen', 'can_opener', 'tool', 'utensil', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Jaw clamping channel where a tin can rim engages the traction cog and cutting wheel',
    top_stack: 'Upper gear-head saddle for a small magnetic token or status indicator',
    grip_main: 'Primary contoured handle grip for hand-held use or rack mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_crimson',
      options: ['retro_crimson', 'camp_olive', 'brushed_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasBottleOpenerHook: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Crimson Opener',
      values: { colorway: 'retro_crimson', accentColor: '', handleLength: 0.30, hasBottleOpenerHook: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Opener',
      values: { colorway: 'camp_olive', accentColor: '', handleLength: 0.24, hasBottleOpenerHook: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy-Duty Chef Opener',
      values: { colorway: 'brushed_slate', accentColor: '', handleLength: 0.38, hasBottleOpenerHook: true, openAmount: 0.75, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Camp Tactical',
      values: { colorway: 'brushed_slate', accentColor: '#00E5FF', handleLength: 0.32, hasBottleOpenerHook: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Streamlined Olive Opener',
      values: { colorway: 'camp_olive', accentColor: '#FF9E2C', handleLength: 0.34, hasBottleOpenerHook: false, openAmount: 0.40, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camp_tin_can',
    'enamel_camp_mug',
    'folding_pocket_knife',
    'cast_iron_skillet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_crimson', 'camp_olive', 'brushed_slate'], 'retro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.24, 0.38, 0.30);
  const hasBottleOpenerHook = options.hasBottleOpenerHook !== undefined ? Boolean(options.hasBottleOpenerHook) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasBottleOpenerHook, openAmount, nightMode, scale: scaleVal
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
    retro_crimson: {
      grip: '#C93B4B',
      gripTrim: '#3A414A',
      steel: '#B8C4D0',
      darkSteel: '#3A414A',
      brass: '#D4A24C',
      indicator: '#FF9E2C'
    },
    camp_olive: {
      grip: '#3B6E4C',
      gripTrim: '#5A3A22',
      steel: '#AEBAC6',
      darkSteel: '#363C44',
      brass: '#C9963E',
      indicator: '#FF9E2C'
    },
    brushed_slate: {
      grip: '#485260',
      gripTrim: '#2E333B',
      steel: '#C2CDD8',
      darkSteel: '#2B313A',
      brass: '#D4A24C',
      indicator: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_crimson;
  const indHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const handleLen = handleLength * S;
  const handleH = 0.042 * S;
  const handleMidY = handleH * 0.5;
  const plateThick = 0.011 * S;
  const headBotY = 0.004 * S;
  const jawGapBotY = headBotY + plateThick;
  const jawGapH = 0.024 * S;
  const jawMidY = jawGapBotY + jawGapH * 0.5;
  const headTopY = jawGapBotY + jawGapH + plateThick;
  const hingeX = 0.0;
  const hingeZ = 0.108 * S;
  const crankX = -0.018 * S;
  const crankZ = 0.066 * S;
  const bladeLocalX = 0.022 * S;
  const bladeLocalZ = -0.042 * S;
  const rCogOuter = 0.020 * S;
  const rCogInner = 0.0145 * S;
  const rBlade = 0.021 * S;
  const rPivot = 0.011 * S;
  const rRivet = 0.0055 * S;
  const mainStartX = -0.022 * S;
  const mainStartZ = 0.036 * S;
  const mainEndX = -0.046 * S;
  const mainEndZ = mainStartZ - handleLen;
  const leverStartX = 0.018 * S;
  const leverStartZ = -0.072 * S;
  const leverEndX = 0.044 * S;
  const leverEndZ = leverStartZ - handleLen;
  const headBadgeX = -0.022 * S;
  const headBadgeZ = 0.024 * S;
  const crankStemH = 0.058 * S;

  const L = strictLayout({
    S, handleLen, handleH, handleMidY, plateThick, headBotY, jawGapBotY, jawGapH,
    jawMidY, headTopY, hingeX, hingeZ, crankX, crankZ, bladeLocalX, bladeLocalZ,
    rCogOuter, rCogInner, rBlade, rPivot, rRivet, mainStartX, mainStartZ,
    mainEndX, mainEndZ, leverStartX, leverStartZ, leverEndX, leverEndZ,
    headBadgeX, headBadgeZ, crankStemH, hasBottleOpenerHook
  });

  const smoothG2 = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const matGrip = makeMat('mat_opener_grip', 'primary_surface', {
    color: pal.grip, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matGripTrim = makeMat('mat_opener_grip_trim', 'secondary_trim', {
    color: pal.gripTrim, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_opener_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_opener_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_opener_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIndicator = makeMat('mat_opener_indicator', 'emissive_core', {
    color: indHex, roughness: 0.12, metalness: 0.15,
    emissive: indHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: indHex, dayEmissiveIntensity: 0.16,
    nightEmissive: indHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_opener_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP-PRO', w * 0.5, h * 0.40, w - 52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY NO.4', w * 0.5, h * 0.70, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_crimson;
    const iHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_opener_grip) matByName.mat_opener_grip.color.set(p.grip);
    if (matByName.mat_opener_grip_trim) matByName.mat_opener_grip_trim.color.set(p.gripTrim);
    if (matByName.mat_opener_steel) matByName.mat_opener_steel.color.set(p.steel);
    if (matByName.mat_opener_dark_steel) matByName.mat_opener_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_opener_brass) matByName.mat_opener_brass.color.set(p.brass);
    if (matByName.mat_opener_indicator) {
      matByName.mat_opener_indicator.color.set(iHex);
      setDayEmissive(matByName.mat_opener_indicator, iHex, 0.16);
      setNightEmissive(matByName.mat_opener_indicator, iHex, 1.40);
    }
  });

  // ---- 1. Gear Head Chassis (Stationary Host on animGroup) ----
  const headPlatePts = [
    [-0.044 * S, -0.002 * S],
    [-0.046 * S, -0.072 * S],
    [-0.022 * S, -0.122 * S],
    [0.016 * S, -0.124 * S],
    [0.024 * S, -0.098 * S],
    [0.006 * S, -0.072 * S],
    [0.002 * S, -0.014 * S],
    [-0.018 * S, 0.004 * S]
  ];
  const headPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPlatePts, L.plateThick, 0.003 * S, {
    axis: 'z', cornerRadius: 0.009 * S, cornerSegments: 3, bevelSegments: 2
  }));

  const lowerPlate = markNamedPart(makeMesh('head_lower_plate', headPlateGeo, matSteel));
  lowerPlate.rotation.x = -Math.PI * 0.5;
  lowerPlate.position.set(0, L.headBotY + L.plateThick * 0.5, 0);
  animGroup.add(lowerPlate);

  const upperPlate = markNamedPart(makeMesh('head_upper_plate', headPlateGeo, matSteel));
  upperPlate.rotation.x = -Math.PI * 0.5;
  upperPlate.position.set(0, L.jawGapBotY + L.jawGapH + L.plateThick * 0.5, 0);
  animGroup.add(upperPlate);
  headPlateGeo.dispose();

  const spineBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.jawGapH + 0.006 * S, 0.056 * S, 0.005 * S, 2, smoothG2));
  const spineBridge = makeMesh('head_spine_bridge', spineBridgeGeo, matDarkSteel);
  spineBridge.position.set(-0.029 * S, L.jawMidY, 0.036 * S);
  animGroup.add(spineBridge);
  spineBridgeGeo.dispose();

  const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.jawGapH + 0.006 * S, 0.022 * S, 0.005 * S, 2, smoothG2));
  const frontBumper = makeMesh('head_front_bumper', frontBumperGeo, matDarkSteel);
  frontBumper.position.set(-0.016 * S, L.jawMidY, 0.102 * S);
  animGroup.add(frontBumper);
  frontBumperGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.007 * S, 0.048 * S, 0.003 * S, 2, smoothG2));
  const badgePlate = markNamedPart(makeMesh('head_badge_plate', badgePlateGeo, matDarkSteel));
  badgePlate.position.set(L.headBadgeX, L.headTopY + 0.003 * S, L.headBadgeZ);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('head_nameplate_decal', badgePlate, matBadgeDecal, [0.030 * S, 0.042 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    rollDeg: 90,
    parent: animGroup
  });

  const pivotPinGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rPivot * 1.18, -0.004 * S],
    [L.rPivot * 1.25, 0.002 * S],
    [L.rPivot * 0.85, 0.004 * S],
    [L.rPivot * 0.85, L.headTopY - L.headBotY + 0.002 * S],
    [L.rPivot * 1.25, L.headTopY - L.headBotY + 0.004 * S],
    [L.rPivot * 1.12, L.headTopY - L.headBotY + 0.010 * S],
    [0, L.headTopY - L.headBotY + 0.012 * S]
  ], 18);
  const pivotPin = markNamedPart(makeMesh('head_pivot_pin', pivotPinGeo, matBrass));
  pivotPin.position.set(L.hingeX, L.headBotY, L.hingeZ);
  animGroup.add(pivotPin);
  pivotPinGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [0.0095 * S, 0],
    [0.0095 * S, 0.005 * S],
    [0.0072 * S, 0.0075 * S],
    [0, 0.0075 * S]
  ], 14);
  const ledBezel = makeMesh('head_led_bezel', ledBezelGeo, matBrass);
  ledBezel.position.set(-0.034 * S, L.headTopY - 0.001 * S, 0.094 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 1)));
  const ledGem = markNamedPart(makeMesh('head_led_gem', ledGemGeo, matIndicator, false));
  ledGem.scale.set(1.0, 0.65, 1.0);
  ledGem.position.set(-0.034 * S, L.headTopY + 0.007 * S, 0.094 * S);
  animGroup.add(ledGem);
  ledGemGeo.dispose();

  const rivetGeo = makeLatheProfile([
    [0, 0],
    [L.rRivet, 0],
    [L.rRivet, 0.0025 * S],
    [L.rRivet * 0.72, 0.0045 * S],
    [0, 0.0052 * S]
  ], 12);
  for (const [ri, rx, rz] of [
    [1, -0.035 * S, 0.062 * S],
    [2, -0.035 * S, 0.008 * S],
    [3, -0.008 * S, 0.008 * S]
  ]) {
    const rvTop = makeMesh(`head_rivet_top_${ri}`, rivetGeo, matBrass);
    rvTop.position.set(rx, L.headTopY - 0.001 * S, rz);
    animGroup.add(rvTop);
  }

  if (L.hasBottleOpenerHook) {
    const hookPts = [
      [-0.022 * S, -0.106 * S],
      [0.012 * S, -0.106 * S],
      [0.018 * S, -0.148 * S],
      [0.002 * S, -0.162 * S],
      [-0.018 * S, -0.156 * S],
      [-0.010 * S, -0.140 * S],
      [0.002 * S, -0.142 * S],
      [0.002 * S, -0.128 * S],
      [-0.024 * S, -0.128 * S]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, L.plateThick * 0.92, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const bottleHook = markNamedPart(makeMesh('bottle_opener_claw', hookGeo, matSteel));
    bottleHook.rotation.x = -Math.PI * 0.5;
    bottleHook.position.set(0, L.jawMidY + 0.008 * S, 0);
    animGroup.add(bottleHook);
    hookGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.4));
    const gusset = makeMesh('bottle_opener_gusset', gussetGeo, matDarkSteel);
    gusset.position.set(-0.004 * S, L.jawMidY + 0.002 * S, 0.114 * S);
    animGroup.add(gusset);
    gussetGeo.dispose();
  }

  // ---- 2. Stationary Main Handle (-X Arm on animGroup) ----
  const mainSpinePts = [
    [-0.036 * S, -0.044 * S],
    [-0.014 * S, -0.044 * S],
    [-0.024 * S, 0.028 * S],
    [-0.042 * S, 0.028 * S]
  ];
  const mainSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainSpinePts, 0.014 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 1
  }));
  const mainSpine = markNamedPart(makeMesh('main_arm_spine', mainSpineGeo, matSteel));
  mainSpine.rotation.x = -Math.PI * 0.5;
  mainSpine.position.set(0, L.handleMidY, 0);
  animGroup.add(mainSpine);
  mainSpineGeo.dispose();

  const mainDx = L.mainEndX - L.mainStartX;
  const mainDz = L.mainEndZ - L.mainStartZ;
  const mainYaw = Math.atan2(mainDx, -mainDz);

  const buildErgonomicHandle = (prefix, host, startX, startZ, endX, endZ, yawRad, sideSign) => {
    const dx = endX - startX;
    const dz = endZ - startZ;
    const len = Math.hypot(dx, dz);
    const gripStartT = 0.12;
    const gripEndT = 0.96;

    const p0 = [startX + dx * gripStartT, L.handleMidY, startZ + dz * gripStartT];
    const p1 = [startX + dx * 0.28, L.handleMidY, startZ + dz * 0.28];
    const p2 = [startX + dx * 0.58, L.handleMidY, startZ + dz * 0.58];
    const p3 = [startX + dx * 0.84, L.handleMidY, startZ + dz * 0.84];
    const p4 = [startX + dx * gripEndT, L.handleMidY, startZ + dz * gripEndT];

    const gripGeo = makeLoftSurface([p0, p1, p2, p3, p4], [
      { t: 0.0, profile: 'rect', scaleX: 0.0145 * S, scaleY: 0.0165 * S },
      { t: 0.22, profile: 'rect', scaleX: 0.0175 * S, scaleY: 0.0195 * S },
      { t: 0.58, profile: 'rect', scaleX: 0.0205 * S, scaleY: 0.0210 * S },
      { t: 0.88, profile: 'rect', scaleX: 0.0185 * S, scaleY: 0.0200 * S },
      { t: 1.0, profile: 'rect', scaleX: 0.0145 * S, scaleY: 0.0160 * S }
    ], {
      tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const gripMesh = markNamedPart(makeMesh(`${prefix}_grip_body`, gripGeo, matGrip));
    host.add(gripMesh);
    gripGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.018 * S, 0.005 * S, 2, smoothG2));
    const bolster = makeMesh(`${prefix}_arm_bolster`, bolsterGeo, matBrass);
    bolster.position.set(p0[0], L.handleMidY, p0[2]);
    bolster.rotation.y = yawRad;
    host.add(bolster);
    bolsterGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.041 * S, 0.0435 * S, 0.009 * S, 0.003 * S, 1, 2.4));
    for (const [idx, u] of [[1, 0.34], [2, 0.48], [3, 0.62], [4, 0.76]]) {
      const rib = makeMesh(`${prefix}_grip_rib_${idx}`, ribGeo, matGripTrim);
      rib.position.set(startX + dx * u, L.handleMidY, startZ + dz * u);
      rib.rotation.y = yawRad;
      host.add(rib);
    }
    ribGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.031 * S, 0.033 * S, 0.016 * S, 0.006 * S, 2, smoothG2));
    const endCap = makeMesh(`${prefix}_grip_endcap`, capGeo, matBrass);
    endCap.position.set(p4[0], L.handleMidY, p4[2]);
    endCap.rotation.y = yawRad;
    host.add(endCap);
    capGeo.dispose();

    for (const [rIdx, u] of [[1, 0.25], [2, 0.85]]) {
      const rv = makeMesh(`${prefix}_grip_rivet_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(startX + dx * u, L.handleH - 0.002 * S, startZ + dz * u);
      host.add(rv);
    }

    const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, Math.min(0.068 * S, len * 0.24), 0.004 * S, 2, smoothG2));
    const thumbPad = makeMesh(`${prefix}_thumb_rest`, thumbGeo, matGripTrim);
    thumbPad.position.set(startX + dx * 0.42 + sideSign * 0.016 * S, L.handleMidY, startZ + dz * 0.42);
    thumbPad.rotation.y = yawRad;
    host.add(thumbPad);
    thumbGeo.dispose();

    return { p4, len };
  };

  const mainGripRes = buildErgonomicHandle('main', animGroup, L.mainStartX, L.mainStartZ, L.mainEndX, L.mainEndZ, mainYaw, -1);

  if (L.hasBottleOpenerHook) {
    const bailZ = mainGripRes.p4[2];
    const bailX = mainGripRes.p4[0];
    const bailPts = [
      [bailX - 0.008 * S, L.handleMidY, bailZ + 0.006 * S],
      [bailX - 0.013 * S, L.handleMidY, bailZ - 0.012 * S],
      [bailX - 0.009 * S, L.handleMidY, bailZ - 0.028 * S],
      [bailX, L.handleMidY, bailZ - 0.034 * S],
      [bailX + 0.009 * S, L.handleMidY, bailZ - 0.028 * S],
      [bailX + 0.013 * S, L.handleMidY, bailZ - 0.012 * S],
      [bailX + 0.008 * S, L.handleMidY, bailZ + 0.006 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0042 * S, 16, 8, { closed: false, capEnds: true });
    const bailMesh = markNamedPart(makeMesh('main_hanging_bail', bailGeo, matSteel));
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }

  // ---- 3. Hinged Clamping Lever Handle (lever_pivot -> lever_open_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.handleMidY, L.hingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-42, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, -openAmount * 0.56, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.0165 * S, -0.010 * S],
    [0.0165 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 16);
  const leverKnuckle = makeMesh('lever_hinge_knuckle', knuckleGeo, matDarkSteel);
  leverKnuckle.position.set(0, L.jawMidY - L.handleMidY, 0);
  leverOffset.add(leverKnuckle);
  knuckleGeo.dispose();

  const leverSpinePts = [
    [-0.008 * S, 0.012 * S],
    [0.014 * S, 0.010 * S],
    [0.034 * S, -0.032 * S],
    [0.030 * S, -0.098 * S],
    [0.008 * S, -0.098 * S],
    [0.008 * S, -0.038 * S],
    [-0.010 * S, -0.008 * S]
  ];
  const leverSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverSpinePts, 0.013 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.005 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const leverSpine = markNamedPart(makeMesh('lever_arm_spine', leverSpineGeo, matSteel));
  leverSpine.rotation.x = Math.PI * 0.5;
  leverSpine.position.set(0, L.jawMidY - L.handleMidY, 0);
  leverOffset.add(leverSpine);
  leverSpineGeo.dispose();

  const bladeCarrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.030 * S, 0.004 * S, 2, smoothG2));
  const bladeCarrier = makeMesh('lever_blade_mount', bladeCarrierGeo, matDarkSteel);
  bladeCarrier.position.set(L.bladeLocalX + 0.004 * S, L.jawMidY - L.handleMidY + 0.006 * S, L.bladeLocalZ);
  leverOffset.add(bladeCarrier);
  bladeCarrierGeo.dispose();

  const leverDx = L.leverEndX - L.leverStartX;
  const leverDz = L.leverEndZ - L.leverStartZ;
  const leverYaw = Math.atan2(leverDx, -leverDz);
  buildErgonomicHandle('lever', leverOffset, L.leverStartX, L.leverStartZ, L.leverEndX, L.leverEndZ, leverYaw, 1);

  // ---- 4. Rotary Cutting Wheel (blade_pivot under leverOffset) ----
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', leverOffset, [L.bladeLocalX, L.jawMidY - L.handleMidY - 0.002 * S, L.bladeLocalZ], {
    role: 'cutting_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bladeGeo = makeLatheProfile([
    [0, -0.0045 * S],
    [L.rBlade * 0.58, -0.0045 * S],
    [L.rBlade * 0.82, -0.0028 * S],
    [L.rBlade, 0.0],
    [L.rBlade * 0.82, 0.0028 * S],
    [L.rBlade * 0.58, 0.0045 * S],
    [0, 0.0045 * S]
  ], 24);
  const cuttingWheel = markNamedPart(makeMesh('cutting_wheel_disc', bladeGeo, matSteel));
  bladePivot.add(cuttingWheel);
  bladeGeo.dispose();

  const bladeAxleGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.006 * S, -0.008 * S],
    [0.006 * S, 0.015 * S],
    [0.008 * S, 0.016 * S],
    [0.007 * S, 0.019 * S],
    [0, 0.020 * S]
  ], 14);
  const bladeAxle = makeMesh('cutting_wheel_axle', bladeAxleGeo, matBrass);
  bladePivot.add(bladeAxle);
  bladeAxleGeo.dispose();

  // ---- 5. Rotary Traction Cog (gear_pivot under animGroup) ----
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.crankX, L.jawMidY, L.crankZ], {
    role: 'drive_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const gearOffset = makeOffsetGroup(gearPivot, 'gear_spin_offset', { rot: [0, openAmount * 1.15, 0] });

  const cogPts = makeCogPoints(14, L.rCogOuter, L.rCogInner, 0.48);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.014 * S, 0.0018 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const tractionCog = markNamedPart(makeMesh('traction_cog_wheel', cogGeo, matDarkSteel));
  tractionCog.rotation.x = -Math.PI * 0.5;
  gearOffset.add(tractionCog);
  cogGeo.dispose();

  const cogHubGeo = makeLatheProfile([
    [0, -0.013 * S],
    [0.0095 * S, -0.013 * S],
    [0.0095 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 14);
  const cogHub = makeMesh('traction_cog_hub', cogHubGeo, matBrass);
  gearOffset.add(cogHub);
  cogHubGeo.dispose();

  // ---- 6. Butterfly Turn-Key Crank (crank_pivot -> crank_spin_offset under animGroup) ----
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.crankX, L.headTopY, L.crankZ], {
    role: 'crank_rotary',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'y' }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_spin_offset', { rot: [0, openAmount * 1.15, 0] });

  const collarGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.016 * S, -0.004 * S],
    [0.016 * S, 0.009 * S],
    [0.0125 * S, 0.014 * S],
    [0.009 * S, 0.016 * S],
    [0.009 * S, L.crankStemH],
    [0, L.crankStemH]
  ], 18);
  const crankCollar = markNamedPart(makeMesh('crank_collar_shaft', collarGeo, matBrass));
  crankOffset.add(crankCollar);
  collarGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.020 * S, 0.006 * S, 2, smoothG2));
  const crankBoss = makeMesh('crank_hub_boss', bossGeo, matSteel);
  crankBoss.position.set(0, L.crankStemH + 0.008 * S, 0);
  crankOffset.add(crankBoss);
  bossGeo.dispose();

  const wingPts = [
    [0.006 * S, -0.011 * S],
    [0.048 * S, -0.016 * S],
    [0.060 * S, -0.004 * S],
    [0.060 * S, 0.014 * S],
    [0.046 * S, 0.024 * S],
    [0.008 * S, 0.014 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.013 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.007 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const wingPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, smoothG2));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wing = markNamedPart(makeMesh(`crank_wing_${sideTag}`, wingGeo, matSteel));
    wing.position.set(0, L.crankStemH + 0.010 * S, 0);
    if (sx < 0) wing.rotation.y = Math.PI;
    crankOffset.add(wing);

    const pad = makeMesh(`crank_wing_grip_${sideTag}`, wingPadGeo, matGrip);
    pad.position.set(sx * 0.040 * S, L.crankStemH + 0.012 * S, 0);
    crankOffset.add(pad);
  }
  wingGeo.dispose();
  wingPadGeo.dispose();

  const capFinialGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.005 * S],
    [0.0075 * S, 0.009 * S],
    [0, 0.010 * S]
  ], 16);
  const crankCap = makeMesh('crank_top_cap', capFinialGeo, matBrass);
  crankCap.position.set(0, L.crankStemH + 0.020 * S, 0);
  crankOffset.add(crankCap);
  capFinialGeo.dispose();

  rivetGeo.dispose();

  // ---- 7. Standard Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0.004 * S, L.jawMidY, L.crankZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.headBadgeX, L.headTopY + 0.008 * S, L.headBadgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('grip_main', animGroup, [
    (L.mainStartX + L.mainEndX) * 0.5,
    L.handleMidY,
    (L.mainStartZ + L.mainEndZ) * 0.5
  ], [0, mainYaw, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_can_opener_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_can_opener_lever',
    type: 'box',
    parentNode: leverPivot,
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