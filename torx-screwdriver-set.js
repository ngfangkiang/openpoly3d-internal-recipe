// Asset: torx_screwdriver_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Quality: Studio

export const meta = {
  id: 'torx_screwdriver_set',
  name: 'Torx Screwdriver Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tools', 'torx', 'screwdriver', 'workshop', 'crafting', 'hardware', 'case'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of tool tray for attaching custom bits, fasteners, or repair pickups',
    top_stack: 'Top center of closed toolbox lid for stacking small hardware boxes or calipers',
    slot_1: 'Auxiliary side tool loop for mounting a precision driver or voltage tester'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_red',
      options: ['workshop_red', 'cobalt_pro', 'tactical_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    driverCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasBitRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Workshop Red 5-Piece Torx Kit',
      values: { colorway: 'workshop_red', accentColor: '', caseWidth: 0.88, driverCount: 5, hasBitRail: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field 3-Driver Case',
      values: { colorway: 'cobalt_pro', accentColor: '', caseWidth: 0.72, driverCount: 3, hasBitRail: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Mechanic 6-Piece Torx Station',
      values: { colorway: 'tactical_yellow', accentColor: '', caseWidth: 1.12, driverCount: 6, hasBitRail: true, openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Diagnostic Torx Kit',
      values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', caseWidth: 0.92, driverCount: 5, hasBitRail: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Benchtop 4-Driver Set',
      values: { colorway: 'workshop_red', accentColor: '#FF9E2C', caseWidth: 1.04, driverCount: 4, hasBitRail: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ratchet_socket_wrench_set',
    'digital_vernier_caliper',
    'heavy_steel_tool_chest',
    'cordless_impact_driver'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_red', 'cobalt_pro', 'tactical_yellow'], 'workshop_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.72, 1.12, 0.88);
  const driverCount = clampInt(options.driverCount, 3, 6, 5);
  const hasBitRail = options.hasBitRail !== undefined ? Boolean(options.hasBitRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, driverCount, hasBitRail, openAmount, nightMode, scale: scaleVal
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
    workshop_red: {
      casePrimary: '#C93B4B',
      caseTrim: '#2E333B',
      foamInsert: '#3A414A',
      gripMain: '#C93B4B',
      gripRubber: '#262B33',
      steelShaft: '#B8C4D0',
      torxTip: '#525964',
      brassHardware: '#D4A24C',
      ledGlow: '#00E5FF'
    },
    cobalt_pro: {
      casePrimary: '#2F6FD6',
      caseTrim: '#262B33',
      foamInsert: '#333A44',
      gripMain: '#2F6FD6',
      gripRubber: '#1F242B',
      steelShaft: '#C5D1DD',
      torxTip: '#48505C',
      brassHardware: '#E2C285',
      ledGlow: '#00E5FF'
    },
    tactical_yellow: {
      casePrimary: '#D4A24C',
      caseTrim: '#2E333B',
      foamInsert: '#383F48',
      gripMain: '#E6B84C',
      gripRubber: '#232830',
      steelShaft: '#B8C4D0',
      torxTip: '#3E4652',
      brassHardware: '#9C6B3F',
      ledGlow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_red;
  const ledHex = resolveHex(accentColor, pal.ledGlow);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.16 * S;
  const baseD = 0.58 * S;
  const footH = 0.022 * S;
  const wallBorder = 0.042 * S;
  const recessDepth = baseH * 0.68;
  const lidH = 0.075 * S;
  const archH = 0.045 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallBorder * 2.2;
  const innerD = baseD - wallBorder * 2.2;
  const trayFloorY = footH + baseH - recessDepth + 0.016 * S;

  const L = strictLayout({
    S,
    baseW,
    baseH,
    baseD,
    footH,
    wallBorder,
    recessDepth,
    lidH,
    archH,
    lidHingeY,
    lidHingeZ,
    innerW,
    innerD,
    trayFloorY,
    driverCount,
    hasBitRail,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matCasePrimary = makeMat('mat_torx_case_primary', 'primary_surface', {
    color: pal.casePrimary,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matCaseTrim = makeMat('mat_torx_case_trim', 'secondary_trim', {
    color: pal.caseTrim,
    roughness: 0.72,
    metalness: 0.12,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFoam = makeMat('mat_torx_foam_insert', 'cloth_accent', {
    color: pal.foamInsert,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matGripMain = makeMat('mat_torx_grip_main', 'primary_surface', {
    color: pal.gripMain,
    roughness: 0.38,
    metalness: 0.06
  });
  const matGripRubber = makeMat('mat_torx_grip_rubber', 'secondary_trim', {
    color: pal.gripRubber,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_torx_steel_shaft', 'metal_hardware', {
    color: pal.steelShaft,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTorxTip = makeMat('mat_torx_tip_dark', 'metal_hardware', {
    color: pal.torxTip,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_torx_brass_latch', 'metal_hardware', {
    color: pal.brassHardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLed = makeMat('mat_torx_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_red;
    const lHex = rHex(applied.accentColor, p.ledGlow);
    if (matByName.mat_torx_case_primary) matByName.mat_torx_case_primary.color.set(p.casePrimary);
    if (matByName.mat_torx_case_trim) matByName.mat_torx_case_trim.color.set(p.caseTrim);
    if (matByName.mat_torx_foam_insert) matByName.mat_torx_foam_insert.color.set(p.foamInsert);
    if (matByName.mat_torx_grip_main) matByName.mat_torx_grip_main.color.set(p.gripMain);
    if (matByName.mat_torx_grip_rubber) matByName.mat_torx_grip_rubber.color.set(p.gripRubber);
    if (matByName.mat_torx_steel_shaft) matByName.mat_torx_steel_shaft.color.set(p.steelShaft);
    if (matByName.mat_torx_tip_dark) matByName.mat_torx_tip_dark.color.set(p.torxTip);
    if (matByName.mat_torx_brass_latch) matByName.mat_torx_brass_latch.color.set(p.brassHardware);
    if (matByName.mat_torx_status_led) {
      matByName.mat_torx_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_torx_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_torx_status_led, lHex, 1.45);
    }
  });

  // 1. Primary Molded Tool Case Base (true hollow cavity via makeRecessedPanel +y)
  const baseGeo = makeRecessedPanel(
    L.baseW,
    L.baseH,
    L.baseD,
    L.wallBorder,
    L.recessDepth,
    0.014 * S,
    { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matCasePrimary));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // EVA Foam Precision Insert Pad inside the cavity
  const foamH = 0.024 * S;
  const foamGeo = makeRoundedBox(L.innerW * 0.96, foamH, L.innerD * 0.95, 0.008 * S, {
    segments: 2,
    smoothness: L.smoothness
  });
  const foamBed = markNamedPart(makeMesh('case_foam_bed', foamGeo, matFoam));
  foamBed.position.set(0, L.trayFloorY + foamH * 0.5 - 0.006 * S, 0);
  animGroup.add(foamBed);
  foamGeo.dispose();

  // 2. Corner Bumpers, Skid Feet & Side Grip Ribs
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, L.smoothness));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.baseH + 0.010 * S, 0.048 * S, 0.010 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCaseTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const guard = makeMesh(`case_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matCaseTrim);
      guard.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(guard);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  // Front Carry Handle & Twin Heavy-Duty Toggle Clasp Receivers
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.034 * S, 0.008 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const hBrk = makeMesh(`case_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matCaseTrim);
    hBrk.position.set(sx * 0.11 * S, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(hBrk);
  }
  handleBracketGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.032 * S, 0.036 * S, 0.010 * S, 2, L.smoothness));
  const handleBar = markNamedPart(makeMesh('case_carry_handle', handleBarGeo, matGripRubber));
  handleBar.position.set(0, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  // Glowing Torque/Battery Indicator Strip on Front Bezel
  const ledStripGeo = makeRoundedBox(0.12 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('case_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Rear Hinge Knuckles bridging Base and Lid
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, L.smoothness));
  for (const [kIdx, kx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const kn = makeMesh(`case_hinge_knuckle_${kIdx}`, knuckleGeo, matSteel);
    kn.position.set(kx, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // 3. Sculpted Torx Screwdrivers Array inside Foam Cavity
  // Lathe profile for ergonomic tri-lobe / fluted screwdriver handle (+Y axis)
  const rHandleMax = 0.024 * S;
  const rCollar = 0.020 * S;
  const rNeck = 0.013 * S;
  const rCap = 0.021 * S;
  const handleLen = 0.165 * S;

  const handleLathePts = [
    [0, 0],
    [rCollar * 0.85, 0],
    [rCollar, 0.012 * S],
    [rNeck, 0.026 * S],
    [rNeck, 0.044 * S],
    [rHandleMax * 0.92, 0.068 * S],
    [rHandleMax, 0.105 * S],
    [rHandleMax * 0.94, 0.142 * S],
    [rCap, 0.158 * S],
    [rCap * 0.65, handleLen],
    [0, handleLen]
  ];
  const handleGeo = makeLatheProfile(handleLathePts, 14);
  const bolsterGeo = makeLatheProfile([
    [0, 0],
    [rCollar * 1.06, 0],
    [rCollar * 1.06, 0.018 * S],
    [rNeck * 1.15, 0.034 * S],
    [0, 0.034 * S]
  ], 12);

  // 6-Point Torx Star Tip Extrusion (authentic 6-lobe star geometry!)
  const rTorxOuter = 0.0095 * S;
  const rTorxInner = 0.0058 * S;
  const torxStarPts = makeCogPoints(6, rTorxOuter, rTorxInner, 0.46);
  const torxTipLen = 0.028 * S;
  const torxTipGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(torxStarPts, torxTipLen, 0.0012 * S, {
      axis: 'z',
      cornerRadius: 0.0008 * S,
      bevelSegments: 1
    })
  );

  // Foam cradle pillows under drivers
  const cradleBarGeo = makeRoundedBox(L.innerW * 0.88, 0.018 * S, 0.028 * S, 0.006 * S, 1, 2.2);
  const cradleRear = makeMesh('tray_cradle_rear', cradleBarGeo, matCaseTrim);
  cradleRear.position.set(0, L.trayFloorY + foamH + 0.004 * S, -L.innerD * 0.18);
  animGroup.add(cradleRear);
  const cradleFront = makeMesh('tray_cradle_front', cradleBarGeo, matCaseTrim);
  cradleFront.position.set(0, L.trayFloorY + foamH + 0.004 * S, L.innerD * 0.16);
  animGroup.add(cradleFront);
  cradleBarGeo.dispose();

  const usableSpanX = L.innerW * (L.hasBitRail ? 0.68 : 0.82);
  const xOffsetCenter = L.hasBitRail ? -L.innerW * 0.11 : 0;
  const driverY = L.trayFloorY + foamH + rHandleMax * 0.85;

  for (let i = 0; i < L.driverCount; i++) {
    const u = L.driverCount === 1 ? 0.5 : i / (L.driverCount - 1);
    const sizeScale = 0.78 + u * 0.32; // T10 -> T15 -> T20 -> T25 -> T30 -> T40 progression
    const dx = xOffsetCenter + (u - 0.5) * usableSpanX;
    const dzStart = -L.innerD * 0.41;

    const drvGroup = makeOffsetGroup(animGroup, `torx_driver_${i + 1}`, {
      pos: [dx, driverY, dzStart]
    });
    markNamedPart(drvGroup);

    // Handle oriented along +Z (lathe +Y rotated +90 deg X maps +Y -> +Z; wait: right-hand rule around X: +Y rotated +PI/2 around X goes to +Z!)
    const hMesh = makeMesh(`torx_handle_${i + 1}`, handleGeo, matGripMain);
    hMesh.rotation.x = Math.PI * 0.5;
    hMesh.scale.set(sizeScale, sizeScale, sizeScale);
    drvGroup.add(hMesh);

    const bMesh = makeMesh(`torx_GripBolster_${i + 1}`, bolsterGeo, matGripRubber);
    bMesh.rotation.x = Math.PI * 0.5;
    bMesh.scale.set(sizeScale, sizeScale, sizeScale);
    bMesh.position.set(0, 0, handleLen * sizeScale * 0.42);
    drvGroup.add(bMesh);

    // Swivel End Cap on rear of handle
    const capGeo = makeRoundedBox(rCap * 1.45 * sizeScale, rCap * 1.45 * sizeScale, 0.016 * S, 0.004 * S, 1, 2.4);
    const capMesh = makeMesh(`torx_swivel_cap_${i + 1}`, capGeo, matLed);
    capMesh.position.set(0, 0, 0.004 * S);
    drvGroup.add(capMesh);
    capGeo.dispose();

    // Chrome-Vanadium Steel Shaft extending toward +Z
    const shaftLen = (0.145 + u * 0.055) * S;
    const rShaft = (0.0048 + u * 0.0022) * S;
    const shaftGeo = makeLatheProfile([
      [0, 0],
      [rShaft, 0],
      [rShaft, shaftLen],
      [0, shaftLen]
    ], 10);
    const shaftMesh = makeMesh(`torx_shaft_${i + 1}`, shaftGeo, matSteel);
    shaftMesh.rotation.x = Math.PI * 0.5;
    shaftMesh.position.set(0, 0, handleLen * sizeScale - 0.012 * S);
    drvGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Black-Oxide 6-Point Star Torx Tip at shaft end
    const tipMesh = makeMesh(`torx_star_tip_${i + 1}`, torxTipGeo, matTorxTip);
    tipMesh.scale.set(0.75 + u * 0.45, 0.75 + u * 0.45, 1.0);
    tipMesh.position.set(0, 0, handleLen * sizeScale + shaftLen - 0.016 * S);
    drvGroup.add(tipMesh);
  }
  handleGeo.dispose();
  bolsterGeo.dispose();

  // 4. Optional Precision Security Torx Bit Rail on Right Side of Tray
  if (L.hasBitRail) {
    const railX = L.innerW * 0.34;
    const railLenZ = L.innerD * 0.72;
    const railW = 0.056 * S;
    const railH = 0.028 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, railH, railLenZ, 0.007 * S, 2, L.smoothness));
    const bitRail = markNamedPart(makeMesh('torx_bit_rail', railGeo, matBrass));
    bitRail.position.set(railX, L.trayFloorY + foamH + railH * 0.5 - 0.004 * S, 0);
    animGroup.add(bitRail);
    railGeo.dispose();

    const hexBitGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0],
      [0.0085 * S, 0.028 * S],
      [0.0062 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 6));

    const bitCount = 5;
    for (let b = 0; b < bitCount; b++) {
      const bz = ((b / (bitCount - 1)) - 0.5) * (railLenZ * 0.76);
      const bitBaseY = L.trayFloorY + foamH + railH - 0.008 * S;

      const bitBody = makeMesh(`torx_hex_bit_${b + 1}`, hexBitGeo, matSteel);
      bitBody.position.set(railX, bitBaseY, bz);
      animGroup.add(bitBody);

      const bitStar = makeMesh(`torx_bit_crown_${b + 1}`, torxTipGeo, matTorxTip);
      bitStar.rotation.x = -Math.PI * 0.5;
      bitStar.scale.set(0.68 + b * 0.12, 0.68 + b * 0.12, 0.55);
      bitStar.position.set(railX, bitBaseY + 0.032 * S, bz);
      animGroup.add(bitStar);
    }
    hexBitGeo.dispose();
  }
  torxTipGeo.dispose();

  // 5. Hinged Vaulted Lid with Hollow Interior & Specular Brand/Size Chart Decals
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.98, L.lidH, L.baseD, L.baseD * 0.98, L.archH, {
    hollow: true,
    wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matCasePrimary));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin Reinforcement Ribs across Vaulted Lid
  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.054 * S,
    0.056 * S,
    L.lidH + 0.012 * S,
    L.baseD + 0.016 * S,
    L.baseD + 0.018 * S,
    L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [rIdx, rx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const rib = makeMesh(`case_lid_rib_${rIdx}`, ribGeo, matCaseTrim);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Twin Front Toggle Latches on Lid Front Lip
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, L.smoothness));
  for (const [lIdx, lx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const latch = makeMesh(`case_lid_latch_${lIdx}`, latchGeo, matBrass);
    latch.position.set(lx, -0.008 * S, L.baseD + 0.012 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Exterior Top Specification Badge Decal (with explicit maxWidth in fillText)
  const matBadgeDecal = makeCanvasDecal('mat_torx_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // 6-point star icon on left
    const cx = 64;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    for (let k = 0; k < 12; k++) {
      const ang = (k * Math.PI) / 6;
      const rad = k % 2 === 0 ? 30 : 15;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TORX PRO T10-T40', 112, h * 0.38, w - 132);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CR-V S2 STEEL · 6-LOBE STAR', 112, h * 0.68, w - 132);
  }, {
    width: 384,
    height: 128,
    roughness: 0.28,
    metalness: 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.55
  });

  mountSurfaceDecal('case_top_spec_plate', lidMesh, matBadgeDecal, [0.28 * S, 0.095 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Front Stencil Plate Decal on Case Base
  const matFrontStencil = makeCanvasDecal('mat_torx_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('T10 · T15 · T20 · T25 · T30', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('case_front_size_chart', baseMesh, matFrontStencil, [0.22 * S, 0.045 * S], {
    face: '+z',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.trayFloorY + foamH + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.025 * S, L.footH + L.baseH * 0.55, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_torx_case_body',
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