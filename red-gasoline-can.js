// Asset: red_gasoline_can | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stylized industrial steel jerrycan with cam-lock hinged cap, X-ribbed sides, sight-glass gauge & optional pour spout.

export const meta = {
  id: 'red_gasoline_can',
  name: 'Red Gasoline Can',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['gasoline', 'fuel', 'jerrycan', 'hazard', 'industrial', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Filler neck bore for fuel pouring VFX, funnel attachment, or fire status effects',
    top_stack: 'Top handle deck for stacking small tools, rags, or hazard markers',
    slot_1: 'Side utility mount for clip-on accessories or spare canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'hazard_yellow', 'tactical_olive']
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
      max: 0.48,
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Jerrycan',
      values: { colorway: 'classic_red', accentColor: '', canWidth: 0.36, hasPourSpout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reserve Can',
      values: { colorway: 'classic_red', accentColor: '', canWidth: 0.28, hasPourSpout: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Diesel Tank',
      values: { colorway: 'hazard_yellow', accentColor: '', canWidth: 0.48, hasPourSpout: true, openAmount: 0.7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Hazard Fuel Can',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', canWidth: 0.38, hasPourSpout: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tactical Field Can',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', canWidth: 0.42, hasPourSpout: false, openAmount: 0.5, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'hazard_oil_drum',
    'industrial_fuel_pump',
    'garage_tool_box',
    'warning_traffic_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'hazard_yellow', 'tactical_olive'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canWidth = clamp(options.canWidth, 0.28, 0.48, 0.36);
  const hasPourSpout = options.hasPourSpout !== undefined ? Boolean(options.hasPourSpout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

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
    classic_red:    { paint: '#C92A2A', paintDark: '#8E1B1B', rubber: '#2B3038', steel: '#A8B4C0', brass: '#D4A24C', accent: '#FF9E2C' },
    hazard_yellow:  { paint: '#D99B1E', paintDark: '#9A690E', rubber: '#262B32', steel: '#B2BEC9', brass: '#C9963B', accent: '#FF3B6B' },
    tactical_olive: { paint: '#4A5D3F', paintDark: '#33422B', rubber: '#2A2D28', steel: '#8B959E', brass: '#C49A45', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const canW = canWidth * S;
  const canD = 0.20 * S;
  const bumperH = 0.034 * S;
  const bodyH = 0.42 * S;
  const bodyCenterY = bumperH + bodyH * 0.5 - 0.008 * S;
  const bodyTopY = bumperH + bodyH - 0.008 * S;
  const deckH = 0.026 * S;
  const deckTopY = bodyTopY + deckH - 0.006 * S;
  const handleH = 0.088 * S;
  const handleTopY = deckTopY + handleH;
  const handleStartX = -canW * 0.40;
  const handleEndX = canW * 0.10;
  const handleCenterX = (handleStartX + handleEndX) * 0.5;
  const spoutX = canW * 0.28;
  const rNeck = 0.032 * S;
  const neckH = 0.068 * S;
  const neckTopY = deckTopY + neckH;
  const rBar = 0.0115 * S;
  const rSpout = 0.016 * S;
  const rRivet = 0.0065 * S;
  const rVent = 0.014 * S;

  const L = strictLayout({
    S, canW, canD, bumperH, bodyH, bodyCenterY, bodyTopY, deckH, deckTopY,
    handleH, handleTopY, handleStartX, handleEndX, handleCenterX,
    spoutX, rNeck, neckH, neckTopY, rBar, rSpout, rRivet, rVent,
    hasPourSpout
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matPaint = makeMat('mat_can_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.38, metalness: 0.22,
    hdrMetalness: 0.42, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPaintDark = makeMat('mat_can_paint_dark', 'primary_surface', {
    color: pal.paintDark, roughness: 0.44, metalness: 0.24,
    hdrMetalness: 0.45, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_can_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_can_grip', 'secondary_trim', {
    color: '#22262C', roughness: 0.82, metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_can_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_can_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matInterior = makeMat('mat_can_interior', 'secondary_trim', {
    color: '#17191E', roughness: 0.90, metalness: 0.05
  });
  const matGlass = makeMat('mat_can_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matIndicator = makeMat('mat_can_indicator', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_can_paint) matByName.mat_can_paint.color.set(p.paint);
    if (matByName.mat_can_paint_dark) matByName.mat_can_paint_dark.color.set(p.paintDark);
    if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.rubber);
    if (matByName.mat_can_steel) matByName.mat_can_steel.color.set(p.steel);
    if (matByName.mat_can_brass) matByName.mat_can_brass.color.set(p.brass);
    if (matByName.mat_can_indicator) {
      matByName.mat_can_indicator.color.set(aHex);
      setDayEmissive(matByName.mat_can_indicator, aHex, 0.18);
      setNightEmissive(matByName.mat_can_indicator, aHex, 1.35);
    }
  });

  // 1. Primary Massing: Protective rubberized base bumper + pressed-steel tank + top shoulder deck
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canW + 0.018 * S, L.bumperH, L.canD + 0.018 * S, 0.014 * S, { segments: 2, smoothness: smoothVal }));
  const bumperMesh = markNamedPart(makeMesh('can_base_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.bumperH * 0.5, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const bodyGeo = makeRoundedBox(L.canW, L.bodyH, L.canD, 0.036 * S, { segments: 3, smoothness: smoothVal, taper: 0.97 });
  const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matPaint));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const seamPts = [
    [-L.canW * 0.495, L.bumperH + 0.018 * S, 0],
    [-L.canW * 0.495, L.bodyTopY - 0.024 * S, 0],
    [-L.canW * 0.44, L.bodyTopY + 0.002 * S, 0],
    [L.canW * 0.44, L.bodyTopY + 0.002 * S, 0],
    [L.canW * 0.495, L.bodyTopY - 0.024 * S, 0],
    [L.canW * 0.495, L.bumperH + 0.018 * S, 0]
  ];
  const seamGeo = makeTaperedTube(seamPts, 0.0085 * S, 24, 8, { profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true });
  const seamMesh = makeMesh('can_weld_seam', seamGeo, matPaintDark);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canW * 0.88, L.deckH, L.canD * 0.84, 0.012 * S, { segments: 2, smoothness: smoothVal, taper: 0.92 }));
  const deckMesh = markNamedPart(makeMesh('can_top_deck', deckGeo, matPaintDark));
  deckMesh.position.set(0, L.bodyTopY + L.deckH * 0.5 - 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Secondary Massing: Stamped X-rib reinforcement on BOTH front (+Z) and back (-Z) faces
  const ribCenterY = L.bodyCenterY + 0.048 * S;
  const ribHalfW = L.canW * 0.30;
  const ribHalfH = L.bodyH * 0.24;
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.048 * S], [0.044 * S, 0], [0, -0.048 * S], [-0.044 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const faceZ = sz * (L.canD * 0.5 - 0.004 * S);
    const boss = makeMesh(`can_x_boss_${sideTag}`, bossGeo, matPaintDark);
    boss.position.set(0, ribCenterY, faceZ + sz * 0.004 * S);
    animGroup.add(boss);

    const arms = [
      [[-ribHalfW, ribCenterY + ribHalfH], [-0.022 * S, ribCenterY + 0.022 * S]],
      [[ribHalfW, ribCenterY + ribHalfH], [0.022 * S, ribCenterY + 0.022 * S]],
      [[-ribHalfW, ribCenterY - ribHalfH], [-0.022 * S, ribCenterY - 0.022 * S]],
      [[ribHalfW, ribCenterY - ribHalfH], [0.022 * S, ribCenterY - 0.022 * S]]
    ];
    for (const [idx, [pA, pB]] of arms.entries()) {
      const rib = makeStrutBetween(
        `can_x_rib_${sideTag}_${idx + 1}`,
        [pA[0], pA[1], faceZ],
        [pB[0], pB[1], faceZ],
        0.013 * S,
        matPaintDark,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
      rib.scale.set(1, 1, 0.65);
    }
  }
  bossGeo.dispose();

  // 3. Classic 3-Bar Jerrycan Carry Handle + Ergonomic Center Rubber Grip + Rivets
  const postW = 0.026 * S;
  const postD = L.canD * 0.64;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, L.handleH + 0.012 * S, postD, 0.008 * S, { segments: 2, smoothness: 2.6, taper: 0.88 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [pTag, px] of [['left', L.handleStartX], ['right', L.handleEndX]]) {
    const post = markNamedPart(makeMesh(`can_handle_post_${pTag}`, postGeo, matPaintDark));
    post.position.set(px, L.deckTopY + L.handleH * 0.5 - 0.004 * S, 0);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`can_handle_rivet_${pTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      riv.position.set(px, L.deckTopY + 0.018 * S, sz * (postD * 0.5 + 0.002 * S));
      animGroup.add(riv);
    }
  }
  postGeo.dispose();

  const barY = L.handleTopY - L.rBar;
  const barZOffsets = [-postD * 0.34, 0, postD * 0.34];
  for (const [bIdx, bz] of barZOffsets.entries()) {
    makeStrutBetween(
      `can_handle_bar_${bIdx + 1}`,
      [L.handleStartX, barY, bz],
      [L.handleEndX, barY, bz],
      L.rBar,
      bIdx === 1 ? matSteel : matPaint,
      { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const gripLen = (L.handleEndX - L.handleStartX) * 0.62;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [L.rBar * 1.42, -gripLen * 0.5],
    [L.rBar * 1.56, -gripLen * 0.35],
    [L.rBar * 1.48, 0],
    [L.rBar * 1.56, gripLen * 0.35],
    [L.rBar * 1.42, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('can_handle_grip', gripGeo, matGrip));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(L.handleCenterX, barY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Pressure-relief brass vent screw behind handle
  const ventGeo = makeLatheProfile([
    [0, 0], [L.rVent, 0], [L.rVent, 0.014 * S], [L.rVent * 1.18, 0.016 * S],
    [L.rVent * 1.18, 0.028 * S], [L.rVent * 0.85, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const ventMesh = markNamedPart(makeMesh('can_vent_valve', ventGeo, matBrass));
  ventMesh.position.set(L.handleStartX - 0.028 * S, L.deckTopY - 0.004 * S, -L.canD * 0.24);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  // 4. Filler Neck & Cam-Lock Hinged Cap (lid_pivot at Z <= baseCenter.z, opens around -X)
  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.24, 0],
    [L.rNeck * 1.12, 0.014 * S],
    [L.rNeck, 0.018 * S],
    [L.rNeck, L.neckH - 0.008 * S],
    [L.rNeck * 1.12, L.neckH - 0.004 * S],
    [L.rNeck * 1.12, L.neckH],
    [0, L.neckH]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('can_filler_neck', neckGeo, matSteel));
  neckMesh.position.set(L.spoutX, L.deckTopY - 0.006 * S, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rNeck * 1.32, 0], [L.rNeck * 1.32, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const collarMesh = makeMesh('can_filler_collar', collarGeo, matBrass);
  collarMesh.position.set(L.spoutX, L.deckTopY + 0.002 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const throatGeo = new THREE.CylinderGeometry(L.rNeck * 0.78, L.rNeck * 0.78, 0.012 * S, 14);
  const throatMesh = makeMesh('can_filler_throat', throatGeo, matInterior, false);
  throatMesh.position.set(L.spoutX, L.neckTopY - 0.004 * S, 0);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.spoutX, L.neckTopY, -L.rNeck * 1.05], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 10);
  const knuckleMesh = makeMesh('can_cap_knuckle', knuckleGeo, matBrass);
  knuckleMesh.rotation.z = Math.PI * 0.5;
  knuckleMesh.position.set(0, 0, 0);
  lidOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.18, 0],
    [L.rNeck * 1.24, 0.010 * S],
    [L.rNeck * 1.24, 0.024 * S],
    [L.rNeck * 1.04, 0.030 * S],
    [0, 0.030 * S]
  ], 18);
  const capMesh = markNamedPart(makeMesh('can_cap_lid', capGeo, matPaintDark));
  capMesh.position.set(0, 0.002 * S, L.rNeck * 1.05);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rNeck * 0.86, 0.005 * S, 8, 16);
  const gasketMesh = makeMesh('can_cap_gasket', gasketGeo, matRubber, false);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, 0.001 * S, L.rNeck * 1.05);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.8 }));
  const latchMesh = markNamedPart(makeMesh('can_cap_latch', latchGeo, matBrass));
  latchMesh.position.set(0, -0.008 * S, L.rNeck * 2.28);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const pinGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const pinMesh = makeMesh('can_cap_indicator', pinGeo, matIndicator, false);
  pinMesh.position.set(0, 0.032 * S, L.rNeck * 1.05);
  lidOffset.add(pinMesh);
  pinGeo.dispose();

  // 5. Right Side (+X): Recessed Sight-Glass Fuel Level Gauge (Hero Asymmetry + Night Glow)
  const gaugeH = L.bodyH * 0.48;
  const gaugeFrameGeo = makeRecessedPanel(0.022 * S, gaugeH, 0.058 * S, 0.011 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' });
  const gaugeFrame = markNamedPart(makeMesh('can_level_gauge_frame', gaugeFrameGeo, matBrass));
  gaugeFrame.position.set(L.canW * 0.5 + 0.004 * S, L.bodyCenterY + 0.015 * S, 0);
  animGroup.add(gaugeFrame);
  gaugeFrameGeo.dispose();

  const fuelBarGeo = makeRoundedBox(0.009 * S, gaugeH * 0.62, 0.022 * S, 0.003 * S, { segments: 1, smoothness: 2.5 });
  const fuelBar = makeMesh('can_fuel_level_bar', fuelBarGeo, matIndicator, false);
  fuelBar.position.set(L.canW * 0.5 + 0.005 * S, L.bodyCenterY - 0.012 * S, 0);
  animGroup.add(fuelBar);
  fuelBarGeo.dispose();

  const glassTubeGeo = makeRoundedBox(0.010 * S, gaugeH * 0.80, 0.030 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const glassTube = makeMesh('can_level_gauge_glass', glassTubeGeo, matGlass, false);
  glassTube.position.set(L.canW * 0.5 + 0.012 * S, L.bodyCenterY + 0.015 * S, 0);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  // 6. Left Side (-X): Structure Knob (hasPourSpout) -> Flexible Ribbed Pour Spout & Clips
  if (L.hasPourSpout) {
    const spoutXBase = -L.canW * 0.5 - 0.026 * S;
    const spoutPts = [
      [spoutXBase, L.bumperH + 0.075 * S, 0.012 * S],
      [spoutXBase - 0.012 * S, L.bodyCenterY - 0.02 * S, 0.014 * S],
      [spoutXBase - 0.006 * S, L.bodyCenterY + 0.09 * S, 0.004 * S],
      [spoutXBase + 0.006 * S, L.bodyTopY + 0.024 * S, -0.010 * S]
    ];
    const spoutRadii = [L.rSpout * 1.18, L.rSpout * 1.02, L.rSpout * 0.88, L.rSpout * 0.72];
    const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, 20, 12, { capEnds: true });
    const spoutMesh = markNamedPart(makeMesh('can_pour_spout', spoutGeo, matRubber));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const nutGeo = makeLatheProfile([
      [0, 0], [L.rSpout * 1.55, 0], [L.rSpout * 1.55, 0.028 * S], [L.rSpout * 1.32, 0.034 * S], [0, 0.034 * S]
    ], 8);
    const nutMesh = makeMesh('can_spout_coupling_nut', nutGeo, matBrass);
    nutMesh.position.set(spoutXBase, L.bumperH + 0.055 * S, 0.012 * S);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    const tipCapGeo = makeLatheProfile([
      [0, 0], [L.rSpout * 0.92, 0], [L.rSpout * 0.92, 0.022 * S], [L.rSpout * 0.62, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const tipCap = makeMesh('can_spout_tip_cap', tipCapGeo, matIndicator, false);
    tipCap.position.set(spoutXBase + 0.006 * S, L.bodyTopY + 0.020 * S, -0.010 * S);
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.044 * S, 0.005 * S, { segments: 1, smoothness: 2.6 }));
    for (const [cTag, cy] of [['bot', L.bodyCenterY - 0.065 * S], ['top', L.bodyCenterY + 0.085 * S]]) {
      const clip = makeMesh(`can_spout_clip_${cTag}`, clipGeo, matSteel);
      clip.position.set(-L.canW * 0.5 - 0.010 * S, cy, 0.010 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  } else {
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.52, L.canD * 0.42, 0.006 * S, { segments: 1, smoothness: 2.6 }));
    const sideRib = makeMesh('can_side_bumper_rib', sideRibGeo, matPaintDark);
    sideRib.position.set(-L.canW * 0.5 - 0.003 * S, L.bodyCenterY, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }

  // Corner bumper strap rivets for tactile detail
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bRiv = makeMesh(`can_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      bRiv.position.set(sx * (L.canW * 0.44), L.bumperH * 0.55, sz * (L.canD * 0.5 + 0.008 * S));
      animGroup.add(bRiv);
    }
  }
  rivetGeo.dispose();

  // 7. Front & Back Industrial Stencil Decals (Unobstructed Lower Flat Panels)
  const matFrontDecal = makeCanvasDecal('mat_gas_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 10, 22);
      ctx2d.lineTo(x - 24, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GASOLINE', w * 0.5, h * 0.55, w - 28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FLAMMABLE · 20L', w * 0.5, h * 0.82, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('can_front_stencil', bodyMesh, matFrontDecal, [L.canW * 0.56, L.bodyH * 0.19], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.30],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_gas_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UN 3A1 · 20L', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DANGER · NO SMOKING', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 96, roughness: 0.46, metalness: 0.12 });

  mountSurfaceDecal('can_back_stencil', bodyMesh, matBackDecal, [L.canW * 0.52, L.bodyH * 0.16], {
    face: '-z',
    offsetUV: [0, -L.bodyH * 0.30],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [L.spoutX, L.neckTopY - 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.handleCenterX, L.handleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.canW * 0.5 - 0.03 * S, L.bodyCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_red_gasoline_can',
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