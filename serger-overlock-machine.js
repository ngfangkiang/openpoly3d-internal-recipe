// Asset: serger_overlock_machine | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'serger_overlock_machine',
  name: 'Serger Overlock Machine',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['sewing', 'serger', 'overlock', 'tailoring', 'crafting', 'workshop', 'appliance', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed front looper bay for lint brush, tweezers, or maintenance props',
    slot_1: 'Throat plate fabric feed bed directly beneath the presser foot for cloth swatches',
    top_stack: 'Flat upper machine arm deck for pincushion, seam ripper, or small sewing tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_mint',
      options: ['atelier_mint', 'studio_cream', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasTrimCatcher: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier 4-Thread Serger',
      values: { colorway: 'atelier_mint', accentColor: '', spoolCount: 4, hasTrimCatcher: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Thread Overlock',
      values: { colorway: 'studio_cream', accentColor: '', spoolCount: 3, hasTrimCatcher: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Serger (Open)',
      values: { colorway: 'industrial_slate', accentColor: '', spoolCount: 4, hasTrimCatcher: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night Atelier Worklight',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', spoolCount: 4, hasTrimCatcher: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open 3-Thread Maintenance View',
      values: { colorway: 'studio_cream', accentColor: '#FF9E2C', spoolCount: 3, hasTrimCatcher: true, openAmount: 0.85, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tailor_cutting_mat_set',
    'wooden_thread_spool_rack',
    'vintage_steam_iron',
    'adjustable_dress_form'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, attachCenteredSpinMesh,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_mint', 'studio_cream', 'industrial_slate'], 'atelier_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolCount = clampInt(options.spoolCount, 3, 4, 4);
  const hasTrimCatcher = options.hasTrimCatcher !== undefined ? Boolean(options.hasTrimCatcher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolCount, hasTrimCatcher, openAmount, nightMode, scale: scaleVal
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
    atelier_mint:     { body: '#D9EDE6', trim: '#3B6E6C', accent: '#E86A58', binTint: '#B7E1D6', led: '#FFF4D2' },
    studio_cream:     { body: '#F3EBDD', trim: '#6B5647', accent: '#D4A24C', binTint: '#E8DCCB', led: '#FFE8B8' },
    industrial_slate: { body: '#5A6470', trim: '#2E343D', accent: '#3B82F6', binTint: '#8FA4B8', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_mint;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const sm = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const footH = 0.022 * S;
  const rFoot = 0.022 * S;
  const baseW = 0.36 * S;
  const baseH = 0.056 * S;
  const baseD = 0.28 * S;
  const deckY = footH + baseH;

  const towerW = 0.23 * S;
  const towerH = 0.23 * S;
  const towerD = 0.165 * S;
  const towerX = 0.055 * S;
  const towerZ = 0.036 * S;
  const towerTopY = deckY + towerH;

  const headW = 0.135 * S;
  const headH = 0.145 * S;
  const headD = 0.132 * S;
  const headX = -0.105 * S;
  const headY = deckY + 0.155 * S;
  const headZ = 0.038 * S;
  const freeArmW = 0.135 * S;
  const freeArmH = 0.044 * S;
  const freeArmD = 0.125 * S;
  const freeArmY = deckY + freeArmH * 0.5 - 0.004 * S;

  const bayW = 0.195 * S;
  const bayH = 0.102 * S;
  const bayD = 0.058 * S;
  const bayX = towerX - 0.008 * S;
  const bayY = deckY + 0.058 * S;
  const bayFrontZ = towerZ + towerD * 0.5;
  const doorThick = 0.016 * S;
  const doorHingeX = bayX + bayW * 0.5;
  const doorHingeZ = bayFrontZ + 0.004 * S;

  const rHandwheel = 0.048 * S;
  const handwheelX = towerX + towerW * 0.5 + 0.026 * S;
  const handwheelY = deckY + 0.115 * S;
  const handwheelZ = towerZ - 0.005 * S;

  const spoolDeckW = 0.31 * S;
  const spoolDeckH = 0.028 * S;
  const spoolDeckD = 0.125 * S;
  const spoolDeckZ = -0.095 * S;
  const spoolDeckY = footH + 0.024 * S;
  const rConeBot = 0.030 * S;
  const rConeTop = 0.015 * S;
  const coneH = 0.105 * S;

  const rMast = 0.0075 * S;
  const mastX = 0.0 * S;
  const mastZ = -0.125 * S;
  const mastTopY = deckY + 0.415 * S;
  const guideBarW = 0.26 * S;
  const rDial = 0.015 * S;

  const L = strictLayout({
    S, sm, footH, rFoot, baseW, baseH, baseD, deckY,
    towerW, towerH, towerD, towerX, towerZ, towerTopY,
    headW, headH, headD, headX, headY, headZ,
    freeArmW, freeArmH, freeArmD, freeArmY,
    bayW, bayH, bayD, bayX, bayY, bayFrontZ, doorThick, doorHingeX, doorHingeZ,
    rHandwheel, handwheelX, handwheelY, handwheelZ,
    spoolDeckW, spoolDeckH, spoolDeckD, spoolDeckZ, spoolDeckY,
    rConeBot, rConeTop, coneH, rMast, mastX, mastZ, mastTopY, guideBarW, rDial,
    spoolCount, hasTrimCatcher
  });

  const matBody = makeMat('mat_serger_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: 'none'
  });
  const matTrim = makeMat('mat_serger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.04
  });
  const matAccent = makeMat('mat_serger_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.46, metalness: 0.06
  });
  const matRubber = makeMat('mat_serger_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_serger_steel', 'metal_hardware', {
    color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_serger_dark_metal', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_serger_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBinGlass = makeMat('mat_trim_catcher_glass', 'glass_clear', {
    color: pal.binTint, roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matWorkLight = makeMat('mat_serger_worklight', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const THREAD_COLORS = ['#D94653', '#2F6FD6', '#3B9C63', '#E8B638'];
  const matThreads = THREAD_COLORS.map((hex, idx) =>
    makeMat(`mat_thread_${idx + 1}`, 'cloth_accent', {
      color: hex, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth'
    })
  );
  const matDialCaps = THREAD_COLORS.map((hex, idx) =>
    makeMat(`mat_dial_cap_${idx + 1}`, 'secondary_trim', {
      color: hex, roughness: 0.44, metalness: 0.06
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_mint;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_serger_body) matByName.mat_serger_body.color.set(p.body);
    if (matByName.mat_serger_trim) matByName.mat_serger_trim.color.set(p.trim);
    if (matByName.mat_serger_accent) matByName.mat_serger_accent.color.set(aHex);
    if (matByName.mat_trim_catcher_glass) matByName.mat_trim_catcher_glass.color.set(p.binTint);
    if (matByName.mat_serger_worklight) {
      matByName.mat_serger_worklight.color.set(lHex);
      setDayEmissive(matByName.mat_serger_worklight, lHex, 0.20);
      setNightEmissive(matByName.mat_serger_worklight, lHex, 1.65);
    }
  });

  // 1. Non-slip rubber suction feet (grounded at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.35],
    [L.rFoot * 0.78, L.footH],
    [0, L.footH]
  ], 14);
  for (const [fx, fz, tag] of [
    [-L.baseW * 0.39, L.baseD * 0.36, 'fl'],
    [L.baseW * 0.39, L.baseD * 0.36, 'fr'],
    [-L.baseW * 0.39, -L.baseD * 0.38, 'bl'],
    [L.baseW * 0.39, -L.baseD * 0.38, 'br']
  ]) {
    const foot = makeMesh(`rubber_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Primary lower plinth & rear spool deck
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, L.sm, 0.97);
  const plinthMesh = markNamedPart(makeMesh('serger_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.003 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const spoolDeckGeo = makeRoundedBox(L.spoolDeckW, L.spoolDeckH, L.spoolDeckD, 0.010 * S, 2, L.sm);
  const spoolDeck = markNamedPart(makeMesh('spool_stand_deck', spoolDeckGeo, matBody));
  spoolDeck.position.set(0.012 * S, L.deckY + L.spoolDeckH * 0.35, L.spoolDeckZ);
  animGroup.add(spoolDeck);
  spoolDeckGeo.dispose();

  // 3. Main motor chassis tower (right/center) & upper cantilevered needle head (left)
  const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.022 * S, 2, L.sm, 0.94);
  const towerMesh = markNamedPart(makeMesh('serger_main_chassis', towerGeo, matBody));
  towerMesh.position.set(L.towerX, L.deckY + L.towerH * 0.5 - 0.008 * S, L.towerZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const armBridgeGeo = makeRoundedBox(0.16 * S, 0.115 * S, 0.128 * S, 0.020 * S, 2, L.sm);
  const armBridge = makeMesh('upper_arm_bridge', armBridgeGeo, matBody);
  armBridge.position.set(-0.035 * S, L.headY + 0.012 * S, L.headZ);
  animGroup.add(armBridge);
  armBridgeGeo.dispose();

  const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.020 * S, 2, L.sm, 0.96);
  const headMesh = markNamedPart(makeMesh('needle_head_housing', headGeo, matBody));
  headMesh.position.set(L.headX, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const headCapGeo = makeRoundedBox(L.headW * 0.88, 0.022 * S, L.headD * 0.88, 0.008 * S, 2, 2.6);
  const headCap = makeMesh('needle_head_top_cap', headCapGeo, matTrim);
  headCap.position.set(L.headX, L.headY + L.headH * 0.5 + 0.002 * S, L.headZ);
  animGroup.add(headCap);
  headCapGeo.dispose();

  // Top recessed carry handle grip on chassis crown
  const handleGeo = makeTaperedTube([
    [L.towerX - 0.068 * S, L.towerTopY - 0.012 * S, L.towerZ - 0.015 * S],
    [L.towerX - 0.056 * S, L.towerTopY + 0.026 * S, L.towerZ - 0.015 * S],
    [L.towerX + 0.056 * S, L.towerTopY + 0.026 * S, L.towerZ - 0.015 * S],
    [L.towerX + 0.068 * S, L.towerTopY - 0.012 * S, L.towerZ - 0.015 * S]
  ], 0.010 * S, 16, 10, { profile: 'strap', aspect: 1.4, normalHint: [0, 0, 1] });
  const carryHandle = markNamedPart(makeMesh('top_carry_handle', handleGeo, matTrim));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  // 4. Left free-arm sewing bed, stainless throat plate, feed dogs & presser foot
  const freeArmGeo = makeRoundedBox(L.freeArmW, L.freeArmH, L.freeArmD, 0.010 * S, 2, 2.5);
  const freeArm = markNamedPart(makeMesh('free_arm_bed', freeArmGeo, matBody));
  freeArm.position.set(L.headX, L.freeArmY, L.headZ);
  animGroup.add(freeArm);
  freeArmGeo.dispose();

  const throatPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.freeArmW * 0.74, 0.008 * S, L.freeArmD * 0.78, 0.003 * S, 1, 3.0));
  const throatPlate = markNamedPart(makeMesh('stainless_throat_plate', throatPlateGeo, matSteel));
  throatPlate.position.set(L.headX, L.freeArmY + L.freeArmH * 0.5 + 0.002 * S, L.headZ + 0.004 * S);
  animGroup.add(throatPlate);
  throatPlateGeo.dispose();

  const stitchFingerGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.036 * S, 0.002 * S, 1, 3.0);
  const stitchFinger = makeMesh('feed_dog_plate', stitchFingerGeo, matDarkMetal);
  stitchFinger.position.set(L.headX + 0.008 * S, L.freeArmY + L.freeArmH * 0.5 + 0.007 * S, L.headZ + 0.008 * S);
  animGroup.add(stitchFinger);
  stitchFingerGeo.dispose();

  // Presser foot & upper cutting knife blade
  const footShank = makeStrutBetween('presser_foot_shank',
    [L.headX + 0.006 * S, L.headY - L.headH * 0.44, L.headZ + 0.005 * S],
    [L.headX + 0.006 * S, L.freeArmY + L.freeArmH * 0.5 + 0.016 * S, L.headZ + 0.005 * S],
    0.005 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
  markNamedPart(footShank);

  const presserToeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, -0.022 * S], [0.014 * S, -0.022 * S],
    [0.012 * S, 0.024 * S], [-0.012 * S, 0.024 * S]
  ], 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const presserFoot = markNamedPart(makeMesh('presser_foot', presserToeGeo, matSteel));
  presserFoot.position.set(L.headX + 0.006 * S, L.freeArmY + L.freeArmH * 0.5 + 0.013 * S, L.headZ + 0.010 * S);
  animGroup.add(presserFoot);
  presserToeGeo.dispose();

  const knifeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.005 * S, 0], [0.014 * S, 0], [0.010 * S, 0.032 * S], [-0.005 * S, 0.026 * S]
  ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const upperKnife = markNamedPart(makeMesh('upper_cutting_knife', knifeBladeGeo, matDarkMetal));
  upperKnife.position.set(L.headX + 0.028 * S, L.freeArmY + L.freeArmH * 0.5 + 0.012 * S, L.headZ + 0.018 * S);
  animGroup.add(upperKnife);
  knifeBladeGeo.dispose();

  // Articulated needle bar (prismatic slide) with twin needles
  const needleBarPivot = markNamedPart(mountPivotAtLocal('needle_bar_pivot', animGroup, [L.headX + 0.006 * S, L.headY - L.headH * 0.42, L.headZ + 0.018 * S], {
    role: 'needle_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.018 * S, 0.008 * S] },
    defaultOpenRatio: 0
  }));
  const needleClampGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  const needleClamp = makeMesh('needle_clamp_block', needleClampGeo, matDarkMetal);
  needleClamp.position.set(0, -0.006 * S, 0);
  needleBarPivot.add(needleClamp);
  needleClampGeo.dispose();

  const needleGeo = makeLatheProfile([
    [0, -0.044 * S], [0.0018 * S, -0.028 * S], [0.0024 * S, 0.010 * S], [0, 0.010 * S]
  ], 8);
  for (const [nIdx, nx] of [[1, -0.0038 * S], [2, 0.0038 * S]]) {
    const ndl = makeMesh(`overlock_needle_${nIdx}`, needleGeo, matSteel);
    ndl.position.set(nx, -0.010 * S, 0);
    needleBarPivot.add(ndl);
  }
  needleGeo.dispose();

  // LED worklight lens tucked under needle-head overhang
  const workLightGeo = makeRoundedBox(0.046 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  const workLight = markNamedPart(makeMesh('led_worklight_lens', workLightGeo, matWorkLight, false));
  workLight.position.set(L.headX - 0.018 * S, L.headY - L.headH * 0.5 + 0.002 * S, L.headZ + 0.012 * S);
  animGroup.add(workLight);
  workLightGeo.dispose();

  // Presser foot lifter lever on rear of needle head
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.headX + 0.018 * S, L.headY - 0.022 * S, L.headZ - L.headD * 0.5 - 0.002 * S], {
    role: 'presser_lifter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 0] }
  }));
  const leverArmGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.8);
  const leverArm = makeMesh('presser_lifter_arm', leverArmGeo, matAccent);
  leverArm.position.set(0, 0, -0.022 * S);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  // 5. Recessed Front Looper Bay (true hollow cavity) + Internal Loopers + Threading Chart Decal
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.014 * S, L.bayD * 0.72, 0.005 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('looper_bay_cavity', bayGeo, matDarkMetal));
  bayMesh.position.set(L.bayX, L.bayY, L.bayFrontZ - L.bayD * 0.5 + 0.005 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Internal upper & lower looper mechanisms inside the recessed bay
  const looperLower = makeStrutBetween('lower_looper_arm',
    [L.bayX + 0.035 * S, L.bayY - 0.022 * S, L.bayFrontZ - 0.024 * S],
    [L.bayX - 0.068 * S, L.bayY + 0.012 * S, L.bayFrontZ - 0.014 * S],
    [0.006 * S, 0.004 * S], matSteel, { embed: 0.006 * S, parent: animGroup });
  const looperUpper = makeStrutBetween('upper_looper_arm',
    [L.bayX + 0.012 * S, L.bayY - 0.030 * S, L.bayFrontZ - 0.020 * S],
    [L.bayX - 0.056 * S, L.bayY + 0.028 * S, L.bayFrontZ - 0.012 * S],
    [0.0055 * S, 0.0038 * S], matBrass, { embed: 0.006 * S, parent: animGroup });
  markNamedPart(looperLower);
  markNamedPart(looperUpper);

  const camGeo = makeLatheProfile([[0, -0.012 * S], [0.016 * S, -0.012 * S], [0.016 * S, 0.012 * S], [0, 0.012 * S]], 12);
  const looperCam = makeMesh('looper_drive_cam', camGeo, matSteel);
  looperCam.rotation.x = Math.PI * 0.5;
  looperCam.position.set(L.bayX + 0.038 * S, L.bayY - 0.016 * S, L.bayFrontZ - 0.022 * S);
  animGroup.add(looperCam);
  camGeo.dispose();

  // Hinged front looper cover door (swings outward from +X right hinge around +Y)
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorHingeX, L.bayY, L.doorHingeZ], {
    role: 'looper_cover_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.55, 0] });

  const doorPanelGeo = makeRoundedBox(L.bayW + 0.012 * S, L.bayH + 0.010 * S, L.doorThick, 0.006 * S, 2, 2.5);
  const doorPanel = markNamedPart(makeMesh('looper_cover_panel', doorPanelGeo, matBody));
  doorPanel.position.set(-L.bayW * 0.5, 0, L.doorThick * 0.5);
  doorROffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorLatchGeo = makeRoundedBox(0.016 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.8);
  const doorLatch = makeMesh('looper_cover_latch', doorLatchGeo, matAccent);
  doorLatch.position.set(-L.bayW + 0.014 * S, 0.004 * S, L.doorThick + 0.003 * S);
  doorROffset.add(doorLatch);
  doorLatchGeo.dispose();

  // Outer brand decal + inner color-coded threading diagram decal on the looper cover
  const matBrandDecal = makeCanvasDecal('mat_serger_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#253238';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E86A58';
    ctx2d.fillRect(0, h - 10, w, 10);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OVERLOCK 4D', w * 0.5, h * 0.44, w - 20);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('serger_front_badge', doorPanel, matBrandDecal, [0.115 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [0.008 * S, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorROffset
  });

  const matChartDecal = makeCanvasDecal('mat_threading_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F3EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const cols = ['#D94653', '#2F6FD6', '#3B9C63', '#E8B638'];
    cols.forEach((c, i) => {
      const y = 26 + i * 22;
      ctx2d.strokeStyle = c;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(22, y);
      ctx2d.lineTo(w * 0.55, y);
      ctx2d.lineTo(w - 24, y + (i % 2 === 0 ? 8 : -8));
      ctx2d.stroke();
      ctx2d.fillStyle = c;
      ctx2d.beginPath();
      ctx2d.arc(22, y, 6, 0, Math.PI * 2);
      ctx2d.fill();
    });
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THREAD GUIDE', w * 0.5, h - 14, w - 24);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.02 });
  mountSurfaceDecal('looper_threading_chart', doorPanel, matChartDecal, [L.bayW * 0.80, L.bayH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: doorROffset
  });

  // 6. Upper Front Color-Coded Tension Dial Strip (3 or 4 dials) + Status LED
  const dialPanelW = 0.195 * S;
  const dialPanelH = 0.068 * S;
  const dialPanelY = L.deckY + L.towerH * 0.72;
  const dialBezelGeo = makeRecessedPanel(dialPanelW, dialPanelH, 0.022 * S, 0.008 * S, 0.012 * S, 0.003 * S, { face: '+z' });
  const dialBezel = markNamedPart(makeMesh('tension_dial_bezel', dialBezelGeo, matTrim));
  dialBezel.position.set(L.bayX, dialPanelY, L.bayFrontZ - 0.004 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rDial, -0.010 * S],
    [L.rDial, 0.008 * S],
    [L.rDial * 0.82, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const dialSpacing = (dialPanelW - 0.044 * S) / Math.max(L.spoolCount - 1, 1);
  const dialStartX = L.bayX - (dialSpacing * (L.spoolCount - 1)) * 0.5;
  const dialPositions = [];

  for (let i = 0; i < L.spoolCount; i++) {
    const dx = dialStartX + i * dialSpacing;
    dialPositions.push([dx, dialPanelY, L.bayFrontZ + 0.006 * S]);
    const dial = makeMesh(`tension_dial_${i + 1}`, dialGeo, matDialCaps[i]);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(dx, dialPanelY, L.bayFrontZ + 0.006 * S);
    animGroup.add(dial);
  }
  dialGeo.dispose();

  // Status LED bar above tension dials
  const statusLedGeo = makeRoundedBox(0.036 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const statusLed = makeMesh('status_led_bar', statusLedGeo, matWorkLight, false);
  statusLed.position.set(L.bayX + 0.068 * S, dialPanelY + 0.044 * S, L.bayFrontZ + 0.003 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // 7. Right Side (+X): Rotating Handwheel, Stitch/Differential Dials & Power Switch
  const wheelAxle = makeStrutBetween('handwheel_axle',
    [L.towerX + L.towerW * 0.44, L.handwheelY, L.handwheelZ],
    [L.handwheelX, L.handwheelY, L.handwheelZ],
    0.010 * S, matSteel, { embed: 0.010 * S, parent: animGroup });
  markNamedPart(wheelAxle);

  const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [L.handwheelX, L.handwheelY, L.handwheelZ], {
    role: 'handwheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'x' }
  }));

  const hwGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rHandwheel * 0.88, -0.022 * S],
    [L.rHandwheel, -0.014 * S],
    [L.rHandwheel, 0.014 * S],
    [L.rHandwheel * 0.86, 0.022 * S],
    [L.rHandwheel * 0.45, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  hwGeo.rotateZ(-Math.PI * 0.5);
  const handwheelMesh = makeMesh('serger_handwheel', hwGeo, matBody);
  attachCenteredSpinMesh(handwheelPivot, handwheelMesh, 'x');
  hwGeo.dispose();

  const hwGripGeo = makeLatheProfile([
    [L.rHandwheel * 0.98, -0.011 * S],
    [L.rHandwheel * 1.03, -0.009 * S],
    [L.rHandwheel * 1.03, 0.009 * S],
    [L.rHandwheel * 0.98, 0.011 * S]
  ], 18);
  hwGripGeo.rotateZ(-Math.PI * 0.5);
  const hwGrip = makeMesh('handwheel_grip_band', hwGripGeo, matRubber);
  handwheelPivot.add(hwGrip);
  hwGripGeo.dispose();

  const hwCapGeo = makeLatheProfile([
    [0, 0.016 * S], [L.rHandwheel * 0.34, 0.016 * S], [L.rHandwheel * 0.28, 0.025 * S], [0, 0.025 * S]
  ], 14);
  hwCapGeo.rotateZ(-Math.PI * 0.5);
  const hwCap = makeMesh('handwheel_center_cap', hwCapGeo, matAccent);
  handwheelPivot.add(hwCap);
  hwCapGeo.dispose();

  // Stitch length & differential feed side dials on +X wall
  const sideDialGeo = makeLatheProfile([
    [0, -0.008 * S], [0.016 * S, -0.008 * S], [0.016 * S, 0.008 * S], [0.012 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  sideDialGeo.rotateZ(-Math.PI * 0.5);
  for (const [sdIdx, sdy, sdz] of [[1, L.deckY + 0.056 * S, L.towerZ + 0.036 * S], [2, L.deckY + 0.056 * S, L.towerZ - 0.024 * S]]) {
    const sDial = makeMesh(`side_control_dial_${sdIdx}`, sideDialGeo, matTrim);
    sDial.position.set(L.towerX + L.towerW * 0.5 + 0.005 * S, sdy, sdz);
    animGroup.add(sDial);
  }
  sideDialGeo.dispose();

  // Right-rear power rocker switch + IEC power socket
  const powerBoxGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.036 * S, 0.003 * S, 1, 2.8);
  const powerBox = makeMesh('power_switch_housing', powerBoxGeo, matDarkMetal);
  powerBox.position.set(L.towerX + L.towerW * 0.5 + 0.004 * S, L.deckY + 0.012 * S, L.towerZ - 0.048 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const powerLedGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  const powerLed = makeMesh('power_switch_led', powerLedGeo, matWorkLight, false);
  powerLed.position.set(L.towerX + L.towerW * 0.5 + 0.012 * S, L.deckY + 0.022 * S, L.towerZ - 0.048 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  // Rear cooling vent recess on -Z face of main chassis (Back-3/4 detail)
  const rearVentGeo = makeRecessedPanel(0.115 * S, 0.072 * S, 0.018 * S, 0.009 * S, 0.010 * S, 0.003 * S, { face: '-z' });
  const rearVent = makeMesh('rear_motor_vent', rearVentGeo, matDarkMetal);
  rearVent.position.set(L.towerX + 0.012 * S, L.deckY + 0.122 * S, L.towerZ - L.towerD * 0.5 + 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // 8. Rear Spool Stand Cones (3 or 4), Telescoping Thread Antenna & Thread Strands
  const mastBaseGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.028 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const mastBase = makeMesh('antenna_mast_boss', mastBaseGeo, matTrim);
  mastBase.position.set(L.mastX, L.deckY + L.spoolDeckH * 0.72, L.mastZ);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastRod = makeStrutBetween('thread_antenna_mast',
    [L.mastX, L.deckY + 0.020 * S, L.mastZ],
    [L.mastX, L.mastTopY, L.mastZ],
    [L.rMast, L.rMast * 0.72], matSteel, { embed: 0.008 * S, parent: animGroup });
  markNamedPart(mastRod);

  const collarGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rMast * 1.75, -0.010 * S], [L.rMast * 1.75, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const mastCollar = makeMesh('antenna_telescoping_collar', collarGeo, matDarkMetal);
  mastCollar.position.set(L.mastX, L.deckY + 0.245 * S, L.mastZ);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  const guideBarGeo = makeRoundedBox(L.guideBarW, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.6);
  const guideBar = markNamedPart(makeMesh('thread_guide_crossbar', guideBarGeo, matTrim));
  guideBar.position.set(0.010 * S, L.mastTopY, L.mastZ + 0.008 * S);
  animGroup.add(guideBar);
  guideBarGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, 0],
    [L.rConeBot * 1.06, 0],
    [L.rConeBot * 1.06, 0.008 * S],
    [L.rConeBot, 0.012 * S],
    [L.rConeTop, L.coneH - 0.010 * S],
    [L.rConeTop * 0.65, L.coneH],
    [0, L.coneH]
  ], 16);
  const coneCoreGeo = makeLatheProfile([
    [0, 0], [L.rConeTop * 0.55, 0], [L.rConeTop * 0.45, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const eyeletGeo = new THREE.TorusGeometry(0.009 * S, 0.0024 * S, 8, 12);

  const coneSpacing = (L.spoolDeckW - 0.078 * S) / Math.max(L.spoolCount - 1, 1);
  const coneStartX = 0.012 * S - (coneSpacing * (L.spoolCount - 1)) * 0.5;
  const coneBaseY = L.deckY + L.spoolDeckH * 0.80;

  for (let i = 0; i < L.spoolCount; i++) {
    const cx = coneStartX + i * coneSpacing;
    const cz = L.spoolDeckZ + 0.010 * S;
    const cone = makeMesh(`thread_cone_${i + 1}`, coneGeo, matThreads[i]);
    cone.position.set(cx, coneBaseY, cz);
    animGroup.add(cone);

    const coreTip = makeMesh(`thread_cone_tip_${i + 1}`, coneCoreGeo, matTrim);
    coreTip.position.set(cx, coneBaseY + L.coneH - 0.004 * S, cz);
    animGroup.add(coreTip);

    const eyeX = 0.010 * S + (cx - 0.012 * S) * 0.86;
    const eyelet = makeMesh(`guide_eyelet_${i + 1}`, eyeletGeo, matSteel);
    eyelet.position.set(eyeX, L.mastTopY + 0.008 * S, L.mastZ + 0.022 * S);
    animGroup.add(eyelet);

    // Taut thread strand from cone tip -> antenna eyelet -> front tension dial
    const dialPt = dialPositions[i];
    const strandGeo = makeTaperedTube([
      [cx, coneBaseY + L.coneH + 0.006 * S, cz],
      [eyeX, L.mastTopY + 0.008 * S, L.mastZ + 0.022 * S],
      [dialPt[0], L.towerTopY + 0.008 * S, L.towerZ + 0.025 * S],
      [dialPt[0], dialPt[1] + 0.006 * S, dialPt[2] + 0.004 * S]
    ], 0.0018 * S, 16, 6, { profile: 'round' });
    const strand = makeMesh(`thread_strand_${i + 1}`, strandGeo, matThreads[i], false);
    animGroup.add(strand);
    strandGeo.dispose();
  }
  coneGeo.dispose();
  coneCoreGeo.dispose();
  eyeletGeo.dispose();

  // 9. Optional Clip-On Translucent Fabric Trim Catcher Bin (front-left, clear of door sweep)
  if (L.hasTrimCatcher) {
    const binW = 0.132 * S;
    const binH = 0.072 * S;
    const binD = 0.088 * S;
    const binX = -0.142 * S;
    const binZ = L.bayFrontZ + binD * 0.5 - 0.010 * S;
    const binGeo = makeRecessedPanel(binW, binH, binD, 0.007 * S, binH * 0.82, 0.004 * S, { upAxis: '+y' });
    const trimBin = markNamedPart(makeMesh('fabric_trim_catcher', binGeo, matBinGlass, false));
    trimBin.position.set(binX, L.footH + binH * 0.5 + 0.004 * S, binZ);
    animGroup.add(trimBin);
    binGeo.dispose();

    const clipGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.8);
    const binClip = makeMesh('trim_catcher_clip', clipGeo, matTrim);
    binClip.position.set(binX + binW * 0.34, L.footH + binH * 0.72, L.bayFrontZ - 0.004 * S);
    animGroup.add(binClip);
    clipGeo.dispose();

    // Small colorful trimmed fabric scraps resting inside the catcher bin
    const scrapGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.4);
    for (const [sIdx, sx, sy, sz, rotY] of [
      [1, -0.022, 0.014, 0.006, 0.35],
      [2, 0.018, 0.018, -0.008, -0.52],
      [3, -0.004, 0.022, 0.010, 0.88]
    ]) {
      const scrap = makeMesh(`fabric_scrap_${sIdx}`, scrapGeo, matThreads[sIdx % matThreads.length], false);
      scrap.position.set(binX + sx * S, L.footH + sy * S, binZ + sz * S);
      scrap.rotation.set(0.12 * sIdx, rotY, -0.10 * sIdx);
      animGroup.add(scrap);
    }
    scrapGeo.dispose();
  }

  // 10. Hardware Interface Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bayX, L.bayY, L.bayFrontZ - 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.headX + 0.006 * S, L.freeArmY + L.freeArmH * 0.5 + 0.008 * S, L.headZ + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.towerX, L.towerTopY, L.towerZ + 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, towerMesh, headMesh, freeArm], {
    name: 'col_serger_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([spoolDeck, mastRod, guideBar], {
    name: 'col_spool_antenna_tower',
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