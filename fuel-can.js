// Asset: fuel_can | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'fuel_can',
  name: 'Industrial Fuel Can',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['fuel', 'jerrycan', 'industrial', 'hazard', 'prop', 'survival', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the filler throat for pouring VFX or fuel pickup triggers',
    top_stack: 'Top center of the triple-bar carry handle for stacking small tools or gauges',
    slot_1: 'Right side utility mount for attaching hoses, nozzles, or fuel transfer pumps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'military_olive', 'diesel_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasPourSpout: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Red Jerrycan',
      values: { colorway: 'hazard_red', accentColor: '', canWidth: 0.36, hasPourSpout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reserve Can',
      values: { colorway: 'military_olive', accentColor: '', canWidth: 0.28, hasPourSpout: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Diesel Tank',
      values: { colorway: 'diesel_yellow', accentColor: '', canWidth: 0.46, hasPourSpout: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Hazard Fuel Can',
      values: { colorway: 'hazard_red', accentColor: '#FF9E2C', canWidth: 0.38, hasPourSpout: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Field Jerrycan',
      values: { colorway: 'military_olive', accentColor: '#00E5FF', canWidth: 0.44, hasPourSpout: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'metal_oil_drum',
    'portable_camp_generator',
    'warning_hazard_cone',
    'industrial_tool_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'military_olive', 'diesel_yellow'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canWidth = clamp(options.canWidth, 0.28, 0.46, 0.36);
  const hasPourSpout = options.hasPourSpout !== undefined ? Boolean(options.hasPourSpout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canWidth, hasPourSpout, openAmount, nightMode, scale: scaleVal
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
    hazard_red:     { body: '#C93B4B', rubber: '#2E333B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', decalBg: '#F4C430', decalInk: '#1E2228' },
    military_olive: { body: '#4D6143', rubber: '#2B302C', iron: '#383E46', brass: '#C99A44', glow: '#00E5FF', decalBg: '#E6D6A8', decalInk: '#252B23' },
    diesel_yellow:  { body: '#D99B26', rubber: '#2C3038', iron: '#3A4049', brass: '#B8C4D0', glow: '#FF3B6B', decalBg: '#232830', decalInk: '#F4C430' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const canW = canWidth * S;
  const canD = 0.20 * S;
  const bumperH = 0.032 * S;
  const bodyH = 0.37 * S;
  const bodyCenterY = bumperH + bodyH * 0.5 - 0.008 * S;
  const bodyTopY = bodyCenterY + bodyH * 0.5;
  const shoulderH = 0.034 * S;
  const shoulderY = bodyTopY + shoulderH * 0.5 - 0.008 * S;
  const deckTopY = shoulderY + shoulderH * 0.5;
  const handleSpanX = canW * 0.56;
  const handleCenterX = -canW * 0.14;
  const handleH = 0.068 * S;
  const handleTopY = deckTopY + handleH;
  const rHandle = 0.013 * S;
  const neckX = canW * 0.30;
  const neckZ = 0;
  const rNeck = 0.028 * S;
  const neckH = 0.052 * S;
  const neckTopY = deckTopY + neckH;
  const capHingeY = neckTopY + 0.004 * S;
  const capHingeZ = neckZ - rNeck - 0.009 * S;
  const rCap = 0.033 * S;
  const rValve = 0.014 * S;
  const valveX = -canW * 0.36;
  const valveZ = -canD * 0.24;
  const rSpout = 0.016 * S;
  const rRivet = 0.0075 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.48);

  const L = strictLayout({
    S, canW, canD, bumperH, bodyH, bodyCenterY, bodyTopY,
    shoulderH, shoulderY, deckTopY,
    handleSpanX, handleCenterX, handleH, handleTopY, rHandle,
    neckX, neckZ, rNeck, neckH, neckTopY, capHingeY, capHingeZ, rCap,
    rValve, valveX, valveZ, rSpout, rRivet, smoothness
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_can_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matIron = makeMat('mat_can_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_can_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matThroat = makeMat('mat_can_throat', 'secondary_trim', {
    color: '#171A1F', roughness: 0.90, metalness: 0.04
  });
  const matGlass = makeMat('mat_can_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_can_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
    if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.rubber);
    if (matByName.mat_can_iron) matByName.mat_can_iron.color.set(p.iron);
    if (matByName.mat_can_brass) matByName.mat_can_brass.color.set(p.brass);
    if (matByName.mat_can_glow) {
      matByName.mat_can_glow.color.set(gHex);
      setDayEmissive(matByName.mat_can_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_can_glow, gHex, 1.35);
    }
  });

  // Primary Massing: rubber skid bumper, sculpted main hull, shoulder deck, weld seam
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.canW + 0.016 * S, L.bumperH, L.canD + 0.016 * S, 0.012 * S, 2, L.smoothness
  ));
  const bumperMesh = markNamedPart(makeMesh('can_base_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.bumperH * 0.5, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.canW, L.bodyH, L.canD, 0.026 * S, 2, L.smoothness, 0.97
  ));
  const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.canW * 0.90, L.shoulderH, L.canD * 0.84, 0.012 * S, 2, L.smoothness, 0.94
  ));
  const shoulderMesh = markNamedPart(makeMesh('can_shoulder_deck', shoulderGeo, matBody));
  shoulderMesh.position.set(0, L.shoulderY, 0);
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const seamPts = [
    [-L.canW * 0.502, L.bumperH + 0.012 * S, 0],
    [-L.canW * 0.502, L.bodyTopY - 0.016 * S, 0],
    [-L.canW * 0.455, L.deckTopY - 0.004 * S, 0],
    [L.canW * 0.455, L.deckTopY - 0.004 * S, 0],
    [L.canW * 0.502, L.bodyTopY - 0.016 * S, 0],
    [L.canW * 0.502, L.bumperH + 0.012 * S, 0]
  ];
  const seamGeo = makeTaperedTube(seamPts, 0.0075 * S, lodSeg(20, 12), lodSeg(8, 6), {
    profile: 'd_trim', normalHint: [0, 0, 1]
  });
  const seamMesh = markNamedPart(makeMesh('can_seam_flange', seamGeo, matIron));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // Secondary Detail: Front (+Z) & Back (-Z) stamped X-ribs (lower-mid zone, clear of upper stencil decal)
  const ribZoneY = L.bodyCenterY - L.bodyH * 0.13;
  const ribHalfW = L.canW * 0.32;
  const ribHalfH = L.bodyH * 0.24;
  const ribFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    ribHalfW * 2 + 0.028 * S, ribHalfH * 2 + 0.028 * S, 0.016 * S,
    0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.009 * S, 1, 2.5));

  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const faceZ = sz * (L.canD * 0.5 + 0.002 * S);
    const frame = makeMesh(`can_rib_frame_${sideTag}`, ribFrameGeo, matBody);
    frame.position.set(0, ribZoneY, faceZ);
    if (sz < 0) frame.rotation.y = Math.PI;
    animGroup.add(frame);

    const strutZ = sz * (L.canD * 0.5 + 0.009 * S);
    makeStrutBetween(
      `can_xrib_${sideTag}_1`,
      [-ribHalfW, ribZoneY - ribHalfH, strutZ],
      [ribHalfW, ribZoneY + ribHalfH, strutZ],
      0.012 * S, matBody, { embed: 0.004 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    makeStrutBetween(
      `can_xrib_${sideTag}_2`,
      [-ribHalfW, ribZoneY + ribHalfH, strutZ],
      [ribHalfW, ribZoneY - ribHalfH, strutZ],
      0.012 * S, matBody, { embed: 0.004 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );

    const boss = makeMesh(`can_xrib_boss_${sideTag}`, bossGeo, matIron);
    boss.position.set(0, ribZoneY, sz * (L.canD * 0.5 + 0.011 * S));
    animGroup.add(boss);
  }
  ribFrameGeo.dispose();
  bossGeo.dispose();

  // Triple-bar NATO carry handle on upper deck + rubberized center grip
  const handleLeftX = L.handleCenterX - L.handleSpanX * 0.5;
  const handleRightX = L.handleCenterX + L.handleSpanX * 0.5;
  const barZOffsets = [-0.044 * S, 0, 0.044 * S];
  for (const [bi, bz] of barZOffsets.entries()) {
    const barPts = [
      [handleLeftX, L.deckTopY - 0.014 * S, bz],
      [handleLeftX, L.handleTopY - 0.008 * S, bz],
      [handleLeftX + 0.022 * S, L.handleTopY, bz],
      [handleRightX - 0.022 * S, L.handleTopY, bz],
      [handleRightX, L.handleTopY - 0.008 * S, bz],
      [handleRightX, L.deckTopY - 0.014 * S, bz]
    ];
    const barGeo = makeTaperedTube(barPts, L.rHandle, lodSeg(18, 12), lodSeg(10, 6), {
      profile: 'round', normalHint: [0, 0, 1]
    });
    const barMesh = markNamedPart(makeMesh(`can_handle_bar_${bi + 1}`, barGeo, matBody));
    animGroup.add(barMesh);
    barGeo.dispose();
  }

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.handleSpanX * 0.56, L.rHandle * 2.55, 0.118 * S, 0.011 * S, 2, 2.4
  ));
  const gripMesh = markNamedPart(makeMesh('can_handle_grip', gripGeo, matRubber));
  gripMesh.position.set(L.handleCenterX, L.handleTopY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Filler Neck (Lathe) + Hollow Dark Throat + Rear Hinge Bracket
  const neckProfile = [
    [0, -0.014 * S],
    [L.rNeck * 1.24, -0.014 * S],
    [L.rNeck * 1.24, 0.008 * S],
    [L.rNeck * 1.02, 0.014 * S],
    [L.rNeck * 0.98, L.neckH - 0.010 * S],
    [L.rNeck * 1.14, L.neckH - 0.006 * S],
    [L.rNeck * 1.14, L.neckH],
    [L.rNeck * 0.78, L.neckH],
    [L.rNeck * 0.78, L.neckH - 0.028 * S],
    [0, L.neckH - 0.028 * S]
  ];
  const neckGeo = makeLatheProfile(neckProfile, lodSeg(18, 12));
  const neckMesh = markNamedPart(makeMesh('can_filler_neck', neckGeo, matIron));
  neckMesh.position.set(L.neckX, L.deckTopY, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const throatProfile = [
    [0, 0],
    [L.rNeck * 0.74, 0],
    [L.rNeck * 0.74, 0.018 * S],
    [0, 0.018 * S]
  ];
  const throatGeo = makeLatheProfile(throatProfile, lodSeg(14, 10));
  const throatMesh = makeMesh('can_filler_throat', throatGeo, matThroat, false);
  throatMesh.position.set(L.neckX, L.neckTopY - 0.026 * S, L.neckZ);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const hingeBase = makeMesh('can_hinge_base', hingeBaseGeo, matIron);
  hingeBase.position.set(L.neckX, L.capHingeY - 0.012 * S, L.capHingeZ);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.044 * S, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('can_hinge_pin', hingePinGeo, matBrass, false);
  hingePin.position.set(L.neckX, L.capHingeY, L.capHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Articulated Cam-Lock Cap (lid_pivot at Z < 0 = baseCenter.z, zeroed rest pose, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.neckX, L.capHingeY, L.capHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const capOffsetZ = L.neckZ - L.capHingeZ;
  const capProfile = [
    [0, 0],
    [L.rCap, 0],
    [L.rCap, 0.012 * S],
    [L.rCap * 0.88, 0.022 * S],
    [L.rCap * 0.55, 0.026 * S],
    [0, 0.026 * S]
  ];
  const capGeo = makeLatheProfile(capProfile, lodSeg(18, 12));
  const capMesh = markNamedPart(makeMesh('can_cap_dome', capGeo, matIron));
  capMesh.position.set(0, 0, capOffsetZ);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rNeck * 0.86, 0.005 * S, 8, lodSeg(16, 10));
  gasketGeo.rotateX(Math.PI / 2);
  const gasketMesh = makeMesh('can_cap_gasket', gasketGeo, matRubber, false);
  gasketMesh.position.set(0, -0.002 * S, capOffsetZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const leverPts = [
    [-0.016 * S, 0.004 * S, 0.002 * S],
    [-0.018 * S, 0.026 * S, capOffsetZ],
    [-0.014 * S, 0.028 * S, capOffsetZ + L.rCap + 0.014 * S],
    [0.014 * S, 0.028 * S, capOffsetZ + L.rCap + 0.014 * S],
    [0.018 * S, 0.026 * S, capOffsetZ],
    [0.016 * S, 0.004 * S, 0.002 * S]
  ];
  const leverGeo = makeTaperedTube(leverPts, 0.0055 * S, lodSeg(16, 10), 8, {
    profile: 'round', normalHint: [0, 1, 0]
  });
  const leverMesh = markNamedPart(makeMesh('can_cap_lever', leverGeo, matBrass));
  lidOffset.add(leverMesh);
  leverGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.042 * S, 6);
  pinGeo.rotateZ(Math.PI / 2);
  const safetyPin = makeMesh('can_cap_pin', pinGeo, matBrass, false);
  safetyPin.position.set(0, 0.022 * S, capOffsetZ + L.rCap + 0.008 * S);
  lidOffset.add(safetyPin);
  pinGeo.dispose();

  // Top-Deck Brass Pressure Relief Valve & Localized Night Status Indicator
  const valveProfile = [
    [0, -0.008 * S],
    [L.rValve * 1.15, -0.008 * S],
    [L.rValve * 1.15, 0.010 * S],
    [L.rValve * 0.78, 0.014 * S],
    [L.rValve * 0.78, 0.026 * S],
    [L.rValve * 1.05, 0.028 * S],
    [L.rValve * 1.05, 0.036 * S],
    [0, 0.036 * S]
  ];
  const valveGeo = makeLatheProfile(valveProfile, lodSeg(14, 10));
  const valveMesh = markNamedPart(makeMesh('can_valve_cap', valveGeo, matBrass));
  valveMesh.position.set(L.valveX, L.deckTopY, L.valveZ);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const ledGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.009 * S, 10);
  const ledMesh = markNamedPart(makeMesh('can_status_led', ledGeo, matGlow, false));
  ledMesh.position.set(L.valveX, L.deckTopY + 0.003 * S, -L.valveZ);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Left-Side (-X) Recessed Fuel-Level Sight Gauge (Opaque Glow Core + FrontSide Glass Cover)
  const gaugeH = L.bodyH * 0.56;
  const gaugeD = 0.056 * S;
  const gaugeW = 0.018 * S;
  const gaugeX = -L.canW * 0.5 - 0.002 * S;
  const gaugeFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    gaugeW, gaugeH, gaugeD, 0.011 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' }
  ));
  const gaugeFrame = markNamedPart(makeMesh('can_gauge_frame', gaugeFrameGeo, matIron));
  gaugeFrame.position.set(gaugeX, L.bodyCenterY, 0);
  animGroup.add(gaugeFrame);
  gaugeFrameGeo.dispose();

  const fluidH = gaugeH * 0.64;
  const fluidGeo = makeRoundedBox(0.008 * S, fluidH, gaugeD * 0.50, 0.003 * S, 1, 2.2);
  const fluidMesh = markNamedPart(makeMesh('can_gauge_fluid', fluidGeo, matGlow, false));
  fluidMesh.position.set(gaugeX - 0.001 * S, L.bodyCenterY - (gaugeH - fluidH) * 0.5 + 0.014 * S, 0);
  animGroup.add(fluidMesh);
  fluidGeo.dispose();

  const glassGeo = makeRoundedBox(0.004 * S, gaugeH - 0.022 * S, gaugeD - 0.020 * S, 0.002 * S, 1, 2.0);
  const glassMesh = makeMesh('can_gauge_glass', glassGeo, matGlass, false);
  glassMesh.position.set(gaugeX - 0.009 * S, L.bodyCenterY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const tickGeo = makeRoundedBox(0.005 * S, 0.005 * S, gaugeD * 0.58, 0.0015 * S, 1, 2.0);
  for (const [ti, ty] of [-0.24, 0, 0.24].entries()) {
    const tick = makeMesh(`can_gauge_tick_${ti + 1}`, tickGeo, matBrass, false);
    tick.position.set(gaugeX - 0.011 * S, L.bodyCenterY + gaugeH * ty, 0);
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // Optional Structure Knob: Side-Clipped Flexible Pour Spout (+X Side)
  if (hasPourSpout) {
    const clipX = L.canW * 0.5 + 0.008 * S;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.5));
    for (const [ci, cy] of [L.bodyCenterY + L.bodyH * 0.20, L.bodyCenterY - L.bodyH * 0.20].entries()) {
      const clip = makeMesh(`can_spout_clip_${ci + 1}`, clipGeo, matIron);
      clip.position.set(clipX, cy, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const spoutX = L.canW * 0.5 + 0.024 * S;
    const nutProfile = [
      [0, 0],
      [L.rSpout * 1.48, 0],
      [L.rSpout * 1.48, 0.028 * S],
      [L.rSpout * 1.15, 0.036 * S],
      [0, 0.036 * S]
    ];
    const nutGeo = makeLatheProfile(nutProfile, 6);
    const nutMesh = markNamedPart(makeMesh('can_spout_nut', nutGeo, matBrass));
    nutMesh.position.set(spoutX, L.bodyCenterY - L.bodyH * 0.34, 0);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    const spoutPts = [
      [spoutX, L.bodyCenterY - L.bodyH * 0.26, 0],
      [spoutX + 0.002 * S, L.bodyCenterY, 0],
      [spoutX + 0.006 * S, L.bodyCenterY + L.bodyH * 0.26, 0.004 * S],
      [spoutX - 0.008 * S, L.bodyCenterY + L.bodyH * 0.42, 0.034 * S]
    ];
    const spoutGeo = makeTaperedTube(
      spoutPts,
      [L.rSpout * 1.05, L.rSpout * 0.92, L.rSpout * 0.78, L.rSpout * 0.58],
      lodSeg(18, 12), lodSeg(10, 6), { profile: 'round', normalHint: [0, 0, 1] }
    );
    const spoutMesh = markNamedPart(makeMesh('can_spout_tube', spoutGeo, matRubber));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const tipProfile = [
      [0, 0],
      [L.rSpout * 0.68, 0],
      [L.rSpout * 0.56, 0.024 * S],
      [0, 0.024 * S]
    ];
    const tipGeo = makeLatheProfile(tipProfile, lodSeg(12, 8));
    const tipMesh = makeMesh('can_spout_tip', tipGeo, matBrass);
    tipMesh.position.set(spoutX - 0.008 * S, L.bodyCenterY + L.bodyH * 0.42, 0.034 * S);
    tipMesh.rotation.x = 0.55;
    animGroup.add(tipMesh);
    tipGeo.dispose();
  }

  // Tertiary Detail: Chunky 1.5x Corner Rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rvt = makeMesh(`can_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
      rvt.position.set(sx * (L.canW * 0.44), L.bodyTopY - 0.022 * S, sz * (L.canD * 0.502));
      animGroup.add(rvt);
    }
  }
  rivetGeo.dispose();

  // Crisp 256x128 Hazard Stencil Decals on Front (+Z) & Back (-Z) Upper Flat Bands
  const matFrontDecal = makeCanvasDecal('mat_can_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalInk;
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 16);
      ctx2d.lineTo(x - 10, 16);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 16);
      ctx2d.lineTo(x + 14, h - 16);
      ctx2d.lineTo(x + 4, h);
      ctx2d.lineTo(x - 10, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 18, w - 12, h - 36);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAMMABLE', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('20L HIGH-OCTANE FUEL', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.06 });

  mountSurfaceDecal('can_front_decal', bodyMesh, matFrontDecal, [L.canW * 0.68, L.bodyH * 0.25], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.28],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_can_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalBg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UN 3A1 · 20L', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('KEEP AWAY FROM SPARKS', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.06 });

  mountSurfaceDecal('can_back_decal', bodyMesh, matBackDecal, [L.canW * 0.66, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.28],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Strongly-Bound Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [L.neckX, L.neckTopY - 0.018 * S, L.neckZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.handleCenterX, L.handleTopY + L.rHandle, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.canW * 0.5 + 0.02 * S, L.bodyCenterY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_fuel_can_body',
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