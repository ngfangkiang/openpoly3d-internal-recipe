// Asset: flashing_arrow_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Portable Roadwork Flashing Arrow Sign · Interactive Prop / Static Diorama · Stylized Civic Industrial

export const meta = {
  id: 'flashing_arrow_sign',
  name: 'Flashing Arrow Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'directional_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['signage', 'traffic', 'roadwork', 'arrow', 'flashing', 'beacon', 'urban', 'construction'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the sign housing or solar rig for mounting extra traffic sensors or beacons',
    slot_1: 'Front battery-cabinet ledge for small inspection tools, cones, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_amber',
      options: ['highway_amber', 'metro_cobalt', 'hazard_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    arrowDirection: {
      type: 'select',
      group: 'structure',
      default: 'right',
      options: ['right', 'left', 'double']
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.20,
      max: 3.20,
      step: 0.05
    },
    hasSolarRig: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Amber Right Arrow',
      values: { colorway: 'highway_amber', accentColor: '', arrowDirection: 'right', mastHeight: 2.55, hasSolarRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Left Sign',
      values: { colorway: 'metro_cobalt', accentColor: '', arrowDirection: 'left', mastHeight: 2.20, hasSolarRig: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Hazard Dual Arrow',
      values: { colorway: 'hazard_crimson', accentColor: '', arrowDirection: 'double', mastHeight: 3.10, hasSolarRig: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Roadwork Beacon',
      values: { colorway: 'highway_amber', accentColor: '#FF9E2C', arrowDirection: 'right', mastHeight: 2.65, hasSolarRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Metro Dual-Way No-Solar',
      values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', arrowDirection: 'double', mastHeight: 2.45, hasSolarRig: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traffic_warning_cone',
    'striped_road_barricade',
    'portable_floodlight_tower',
    'solar_speed_display_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_amber', 'metro_cobalt', 'hazard_crimson'], 'highway_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const arrowDirection = pick(options.arrowDirection, ['right', 'left', 'double'], 'right');
  const mastHeight = clamp(options.mastHeight, 2.20, 3.20, 2.55);
  const hasSolarRig = options.hasSolarRig !== undefined ? Boolean(options.hasSolarRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, arrowDirection, mastHeight, hasSolarRig, nightMode, scale: scaleVal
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
    highway_amber:  { body: '#E8921F', steel: '#B8C4D0', iron: '#343B44', panel: '#22272F', brass: '#D4A24C', led: '#FF9E2C', stripe: '#F4C430' },
    metro_cobalt:   { body: '#2F6FD6', steel: '#C2CDD8', iron: '#2F3640', panel: '#1F252E', brass: '#CFA45A', led: '#00E5FF', stripe: '#E8EEF5' },
    hazard_crimson: { body: '#C93B4B', steel: '#B6C0CA', iron: '#31363E', panel: '#23262C', brass: '#D9A74A', led: '#FF5C2B', stripe: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_amber;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const padH = 0.044 * S;
  const baseW = 1.24 * S;
  const baseH = 0.135 * S;
  const baseD = 0.84 * S;
  const baseTopY = padH + baseH;

  const cabW = 0.76 * S;
  const cabH = 0.44 * S;
  const cabD = 0.52 * S;
  const cabCenterY = baseTopY + cabH * 0.5 - 0.012 * S;
  const cabTopY = cabCenterY + cabH * 0.5;

  const boardW = 1.54 * S;
  const boardH = 0.84 * S;
  const boardD = 0.145 * S;
  const boardRecessD = 0.046 * S;
  const totalTopY = mastHeight * S;
  const solarAllowance = hasSolarRig ? 0.34 * S : 0.13 * S;
  const boardCenterY = totalTopY - solarAllowance - boardH * 0.5;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const boardFrontZ = boardD * 0.5 - boardRecessD;

  const lowerMastH = Math.max(0.45 * S, (boardBotY - cabTopY) * 0.56);
  const lowerMastTopY = cabTopY + lowerMastH;
  const upperMastH = Math.max(0.32 * S, boardCenterY - lowerMastTopY + 0.08 * S);

  const rPad = 0.095 * S;
  const rMastOuter = 0.072 * S;
  const rMastInner = 0.052 * S;
  const rBulb = 0.044 * S;
  const rBeacon = 0.058 * S;
  const rCable = 0.017 * S;
  const rWheel = 0.078 * S;

  const L = strictLayout({
    S, padH, baseW, baseH, baseD, baseTopY,
    cabW, cabH, cabD, cabCenterY, cabTopY,
    boardW, boardH, boardD, boardRecessD,
    totalTopY, solarAllowance, boardCenterY, boardBotY, boardTopY, boardFrontZ,
    lowerMastH, lowerMastTopY, upperMastH,
    rPad, rMastOuter, rMastInner, rBulb, rBeacon, rCable, rWheel
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPanel = makeMat('mat_sign_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.82, metalness: 0.06, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matLed = makeMat('mat_sign_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_sign_beacon', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerMaterialEffect(matLed, { pulseHz: 1.5, pulseAmpRange: [0.35, 1.75] });
  registerMaterialEffect(matBeacon, { pulseHz: 2.0, pulseAmpRange: [0.25, 1.60] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_amber;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_panel) matByName.mat_sign_panel.color.set(p.panel);
    if (matByName.mat_sign_led) {
      matByName.mat_sign_led.color.set(lHex);
      setDayEmissive(matByName.mat_sign_led, lHex, 0.45);
      setNightEmissive(matByName.mat_sign_led, lHex, 1.65);
    }
    if (matByName.mat_sign_beacon) {
      matByName.mat_sign_beacon.color.set(lHex);
      setDayEmissive(matByName.mat_sign_beacon, lHex, 0.32);
      setNightEmissive(matByName.mat_sign_beacon, lHex, 1.50);
    }
  });

  // 1. Weighted Base Plinth & 4 Stabilizer Pads
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, smooth, 0.94));
  const baseMesh = markNamedPart(makeMesh('sign_base_plinth', baseGeo, matIron));
  baseMesh.position.set(0, L.padH + L.baseH * 0.5 - 0.008 * S, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.14 * S, 0.045 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  for (const [si, sz] of [[1, L.baseD * 0.38], [2, -L.baseD * 0.38]]) {
    const skid = makeMesh(`sign_base_skid_${si}`, skidBarGeo, matBody);
    skid.position.set(0, L.padH + 0.022 * S, sz);
    animGroup.add(skid);
  }
  skidBarGeo.dispose();

  const padGeo = makeLatheProfile(
    [[0, 0], [L.rPad, 0], [L.rPad * 0.92, L.padH * 0.72], [L.rPad * 0.70, L.padH], [0, L.padH]],
    14
  );
  const boltGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`sign_foot_pad_${tag}`, padGeo, matRubber);
      pad.position.set(sx * (L.baseW * 0.5 + 0.02 * S), 0, sz * (L.baseD * 0.38));
      animGroup.add(pad);

      const bolt = makeMesh(`sign_base_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseTopY + 0.004 * S, sz * (L.baseD * 0.36));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();

  // 2. Battery & Controller Cabinet
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, 2, smooth, 0.97));
  const cabMesh = markNamedPart(makeMesh('sign_battery_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.042 * S, L.cabD + 0.036 * S, 0.012 * S, 1, 2.8));
  const cabCap = makeMesh('sign_cabinet_cap', cabCapGeo, matIron);
  cabCap.position.set(0, L.cabTopY + 0.008 * S, 0);
  animGroup.add(cabCap);
  cabCapGeo.dispose();

  const doorPanelGeo = makeRecessedPanel(L.cabW * 0.76, L.cabH * 0.68, 0.036 * S, 0.032 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const doorPanel = markNamedPart(makeMesh('sign_cabinet_door', doorPanelGeo, matSteel));
  doorPanel.position.set(0, L.cabCenterY + 0.012 * S, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(doorPanel);
  doorPanelGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.026 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const latch = makeMesh('sign_cabinet_latch', latchGeo, matIron);
  latch.position.set(L.cabW * 0.24, L.cabCenterY + 0.015 * S, L.cabD * 0.5 + 0.026 * S);
  animGroup.add(latch);
  latchGeo.dispose();

  const ventGeo = makeRoundedBox(0.020 * S, 0.026 * S, L.cabD * 0.58, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const [vi, vyOff] of [[1, -0.075], [2, 0.0], [3, 0.075]]) {
      const vent = makeMesh(`sign_cab_vent_${sx > 0 ? 'l' : 'r'}_${vi}`, ventGeo, matIron);
      vent.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabCenterY + vyOff * S, 0);
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_sign_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const stripeW = 24;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.55, 0);
      ctx2d.lineTo(x + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(26, 26, w - 52, h - 52);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · 24V', w * 0.5, h * 0.5, w - 68);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10, transparent: false });

  mountSurfaceDecal('sign_cabinet_placard', doorPanel, matHazardDecal, [L.cabW * 0.56, L.cabH * 0.34], {
    face: '+z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Telescoping Mast, Gusset Struts, Crank Handwheel & Rear Power Cable
  const lowerMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastOuter * 2, L.lowerMastH + 0.04 * S, L.rMastOuter * 2, 0.018 * S, 1, 2.8));
  const lowerMast = markNamedPart(makeMesh('sign_mast_lower', lowerMastGeo, matIron));
  lowerMast.position.set(0, L.cabTopY + L.lowerMastH * 0.5 - 0.01 * S, -0.02 * S);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastOuter * 2.38, 0.075 * S, L.rMastOuter * 2.38, 0.014 * S, 1, 2.8));
  const mastCollar = markNamedPart(makeMesh('sign_mast_collar', collarGeo, matBrass));
  mastCollar.position.set(0, L.lowerMastTopY, -0.02 * S);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  const upperMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastInner * 2, L.upperMastH + 0.06 * S, L.rMastInner * 2, 0.014 * S, 1, 2.8));
  const upperMast = markNamedPart(makeMesh('sign_mast_upper', upperMastGeo, matSteel));
  upperMast.position.set(0, L.lowerMastTopY + L.upperMastH * 0.5 - 0.02 * S, -0.02 * S);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  // Asymmetric elevation crank wheel on +X side of collar
  const crankStem = makeStrutBetween(
    'sign_crank_stem',
    [L.rMastOuter * 0.8, L.lowerMastTopY, -0.02 * S],
    [L.rMastOuter + 0.10 * S, L.lowerMastTopY, -0.02 * S],
    0.018 * S, matSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  void crankStem;
  const crankRim = markNamedPart(makeMesh('sign_crank_wheel', new THREE.TorusGeometry(L.rWheel, 0.015 * S, 8, 16), matBrass));
  crankRim.rotation.y = Math.PI / 2;
  crankRim.position.set(L.rMastOuter + 0.11 * S, L.lowerMastTopY, -0.02 * S);
  animGroup.add(crankRim);

  // Twin base-to-mast structural diagonal braces
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `sign_mast_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.42), L.baseTopY - 0.01 * S, -0.02 * S],
      [sx * (L.rMastOuter * 0.72), L.lowerMastTopY - 0.12 * S, -0.02 * S],
      0.022 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Coiled power conduit along rear (-Z) of mast (hero asymmetry + back-3/4 detail)
  const cablePts = [
    [-0.14 * S, L.cabTopY - 0.02 * S, -L.cabD * 0.36],
    [-0.16 * S, L.cabTopY + L.lowerMastH * 0.42, -L.rMastOuter - 0.09 * S],
    [-0.10 * S, L.lowerMastTopY + 0.05 * S, -L.rMastOuter - 0.07 * S],
    [-0.13 * S, L.boardBotY - 0.06 * S, -0.12 * S],
    [-0.10 * S, L.boardCenterY - 0.08 * S, -L.boardD * 0.5 - 0.01 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, L.rCable, 20, 8, { profile: 'round', capEnds: true });
  const cableMesh = markNamedPart(makeMesh('sign_power_conduit', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 4. Hero Flashing Arrow Sign Housing (Zeroed Pivot)
  const signBoardPivot = markNamedPart(mountPivotAtLocal('sign_board_pivot', animGroup, [0, L.boardCenterY, 0], {
    role: 'sign_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 20] }
  }));

  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.078 * S, L.boardRecessD, 0.020 * S, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('sign_board_housing', boardGeo, matIron));
  signBoardPivot.add(boardMesh);
  boardGeo.dispose();

  // Protective accent trim rails around housing top & bottom
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.032 * S, 0.044 * S, L.boardD + 0.018 * S, 0.012 * S, 1, 2.8));
  for (const [ri, ry] of [[1, L.boardH * 0.5 + 0.010 * S], [2, -L.boardH * 0.5 - 0.010 * S]]) {
    const rail = makeMesh(`sign_board_rail_${ri}`, railGeo, matBody);
    rail.position.set(0, ry, 0);
    signBoardPivot.add(rail);
  }
  railGeo.dispose();

  // 4 chunky rubber corner bumpers on the sign board
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, L.boardD + 0.032 * S, 0.018 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`sign_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.boardW * 0.5 - 0.012 * S), sy * (L.boardH * 0.5 - 0.012 * S), 0);
      signBoardPivot.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Dedicated recessed matte inner matrix plate (zero Z-fighting with recess floor)
  const innerPlateW = L.boardW - 0.165 * S;
  const innerPlateH = L.boardH - 0.165 * S;
  const innerPlateGeo = makeRoundedBox(innerPlateW, innerPlateH, 0.018 * S, 0.006 * S, 1, 2.6);
  const innerPlate = markNamedPart(makeMesh('sign_matrix_plate', innerPlateGeo, matPanel));
  innerPlate.position.set(0, 0, L.boardFrontZ + 0.011 * S);
  signBoardPivot.add(innerPlate);
  innerPlateGeo.dispose();

  const matMatrixDecal = makeCanvasDecal('mat_sign_matrix_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.05, transparent: false });

  mountSurfaceDecal('sign_matrix_grid', innerPlate, matMatrixDecal, [innerPlateW * 0.96, innerPlateH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signBoardPivot
  });

  // Rear structural spine, junction box & back safety decal (back-3/4 polish)
  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.boardH * 0.82, 0.068 * S, 0.014 * S, 1, 2.8));
  const rearSpine = markNamedPart(makeMesh('sign_rear_spine', rearSpineGeo, matSteel));
  rearSpine.position.set(0, 0, -L.boardD * 0.5 - 0.022 * S);
  signBoardPivot.add(rearSpine);
  rearSpineGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `sign_rear_truss_${sx > 0 ? 'l' : 'r'}`,
      [0, -L.boardH * 0.28, -L.boardD * 0.5 - 0.025 * S],
      [sx * (L.boardW * 0.38), L.boardH * 0.30, -L.boardD * 0.5 - 0.012 * S],
      0.016 * S, matSteel, { embed: 0.016 * S, radialSeg: 8, parent: signBoardPivot }
    );
  }

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.075 * S, 0.012 * S, 1, 2.8));
  const jbox = markNamedPart(makeMesh('sign_rear_jbox', jboxGeo, matBody));
  jbox.position.set(-0.18 * S, -0.10 * S, -L.boardD * 0.5 - 0.026 * S);
  signBoardPivot.add(jbox);
  jboxGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_sign_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4C430';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOT · CLASS II', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SOLAR LED BOARD', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.15, transparent: false });

  mountSurfaceDecal('sign_rear_spec_plate', boardMesh, matRearDecal, [0.38 * S, 0.18 * S], {
    face: '-z',
    offsetUV: [0.34 * S, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: signBoardPivot
  });

  // 5. Core Pivot & Sculpted 3D Flashing Arrow LED Matrix
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', signBoardPivot, [0, 0, L.boardFrontZ + 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-5, 5] }
  }));

  const stepX = 0.155 * S;
  const stepY = 0.125 * S;
  let bulbCoords = [];
  if (arrowDirection === 'right') {
    bulbCoords = [
      [-3.0, 0], [-2.0, 0], [-1.0, 0], [0.0, 0], [1.0, 0], [2.0, 0], [3.0, 0],
      [2.0, 1.0], [1.0, 2.0],
      [2.0, -1.0], [1.0, -2.0]
    ];
  } else if (arrowDirection === 'left') {
    bulbCoords = [
      [3.0, 0], [2.0, 0], [1.0, 0], [0.0, 0], [-1.0, 0], [-2.0, 0], [-3.0, 0],
      [-2.0, 1.0], [-1.0, 2.0],
      [-2.0, -1.0], [-1.0, -2.0]
    ];
  } else {
    bulbCoords = [
      [-3.2, 0], [-2.2, 0], [-1.1, 0], [0.0, 0], [1.1, 0], [2.2, 0], [3.2, 0],
      [2.2, 1.0], [1.2, 1.9], [2.2, -1.0], [1.2, -1.9],
      [-2.2, 1.0], [-1.2, 1.9], [-2.2, -1.0], [-1.2, -1.9]
    ];
  }

  const bezelGeo = new THREE.CylinderGeometry(L.rBulb * 1.18, L.rBulb * 1.24, 0.026 * S, 10);
  bezelGeo.rotateX(Math.PI / 2);
  const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.SphereGeometry(L.rBulb * 0.92, 10, 8)));
  lensGeo.scale(1.0, 1.0, 0.58);

  for (let i = 0; i < bulbCoords.length; i++) {
    const [gx, gy] = bulbCoords[i];
    const bx = gx * stepX;
    const by = gy * stepY;
    const bezel = makeMesh(`sign_led_bezel_${i + 1}`, bezelGeo, matIron, false);
    bezel.position.set(bx, by, 0.008 * S);
    corePivot.add(bezel);

    const lens = makeMesh(`sign_led_lens_${i + 1}`, lensGeo, matLed, false);
    lens.position.set(bx, by, 0.018 * S);
    corePivot.add(lens);
  }
  bezelGeo.dispose();
  lensGeo.dispose();

  // 6. Top Dual Strobe Warning Beacons (Left & Right Corners)
  const beaconBaseGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.05, 0.028 * S], [L.rBeacon * 0.92, 0.038 * S], [0, 0.038 * S]],
    12
  );
  const beaconCoreGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon * 0.52, 0], [L.rBeacon * 0.48, 0.068 * S], [L.rBeacon * 0.25, 0.088 * S], [0, 0.092 * S]],
    10
  );
  const beaconDomeGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.90, 0.068 * S], [L.rBeacon * 0.65, 0.115 * S], [0, 0.128 * S]],
    14
  );

  for (const sx of [-1, 1]) {
    const bTag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.boardW * 0.39);
    const by = L.boardH * 0.5 + 0.026 * S;

    const bBase = markNamedPart(makeMesh(`sign_beacon_base_${bTag}`, beaconBaseGeo, matIron));
    bBase.position.set(bx, by, 0);
    signBoardPivot.add(bBase);

    const bCore = makeMesh(`sign_beacon_core_${bTag}`, beaconCoreGeo, matBeacon, false);
    bCore.position.set(bx, by + 0.030 * S, 0);
    signBoardPivot.add(bCore);

    const bDome = makeMesh(`sign_beacon_dome_${bTag}`, beaconDomeGeo, matGlass, false);
    bDome.position.set(bx, by + 0.032 * S, 0);
    signBoardPivot.add(bDome);
  }
  beaconBaseGeo.dispose();
  beaconCoreGeo.dispose();
  beaconDomeGeo.dispose();

  // 7. Optional Overhead Solar Rig vs Heavy Lift-Eye Bracket
  if (hasSolarRig) {
    const solarPivot = markNamedPart(mountPivotAtLocal('solar_panel_pivot', signBoardPivot, [0, L.boardH * 0.5 + 0.20 * S, -0.02 * S], {
      role: 'solar_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] }
    }));
    const solarOffset = makeOffsetGroup(solarPivot, 'solar_tilt_offset', { rot: [0.32, 0, 0] });

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `sign_solar_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.26 * S, L.boardH * 0.5 + 0.012 * S, -0.02 * S],
        [sx * 0.26 * S, L.boardH * 0.5 + 0.21 * S, -0.02 * S],
        0.020 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: signBoardPivot }
      );
    }

    const solarW = 0.88 * S;
    const solarD = 0.44 * S;
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, 0.042 * S, solarD, 0.010 * S, 1, 2.8));
    const solarFrame = markNamedPart(makeMesh('sign_solar_panel', solarFrameGeo, matSteel));
    solarOffset.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_sign_solar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14294A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA8DC';
      ctx2d.lineWidth = 4;
      const cols = 6;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        ctx2d.beginPath(); ctx2d.moveTo((w / cols) * c, 8); ctx2d.lineTo((w / cols) * c, h - 8); ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx2d.beginPath(); ctx2d.moveTo(8, (h / rows) * r); ctx2d.lineTo(w - 8, (h / rows) * r); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#B8C4D0';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 256, roughness: 0.16, metalness: 0.32, transparent: false });

    mountSurfaceDecal('sign_solar_cells', solarFrame, matSolarDecal, [solarW * 0.94, solarD * 0.90], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: solarOffset
    });
  } else {
    const liftEyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, 0], [0.08 * S, 0], [0.055 * S, 0.095 * S], [-0.055 * S, 0.095 * S]],
      0.032 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const liftEye = markNamedPart(makeMesh('sign_top_lift_bracket', liftEyeGeo, matBrass));
    liftEye.position.set(0, L.boardH * 0.5 + 0.018 * S, 0);
    signBoardPivot.add(liftEye);
    liftEyeGeo.dispose();
  }

  boltGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', signBoardPivot, [0, L.boardH * 0.5 + (hasSolarRig ? 0.30 * S : 0.12 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.cabTopY + 0.028 * S, L.cabD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, cabMesh], {
    name: 'col_sign_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardMesh, {
    name: 'col_sign_board',
    type: 'box',
    parentNode: signBoardPivot,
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