// Asset: train_station_signal_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized 3-aspect railway station signal light with recessed relay cabinet,
// articulated semaphore arm, rear maintenance ladder, and day/night decoupled signal optics.

export const meta = {
  id: 'train_station_signal_light',
  name: 'Train Station Signal Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'interactive_signal', 'openable_cabinet', 'customizable_colorway'],
  sceneTags: ['railway', 'train_station', 'signal', 'lamp', 'semaphore', 'transit', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside trackside relay cabinet cavity for fuses, tools, or status pickups',
    top_stack: 'Top mast finial mount for beacon caps, birds, or status VFX',
    slot_1: 'Top of trackside relay cabinet for lanterns, clipboards, or maintenance props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_rail',
      options: ['heritage_rail', 'metro_modern', 'industrial_yard']
    },
    signalState: {
      type: 'select',
      group: 'state',
      default: 'proceed',
      options: ['stop', 'caution', 'proceed']
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    hasSemaphoreArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasServiceLadder: {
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Station Signal',
      values: { colorway: 'heritage_rail', signalState: 'proceed', mastHeight: 3.4, hasSemaphoreArm: true, hasServiceLadder: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Yard Signal',
      values: { colorway: 'industrial_yard', signalState: 'stop', mastHeight: 2.6, hasSemaphoreArm: false, hasServiceLadder: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Mainline Express Signal',
      values: { colorway: 'heritage_rail', signalState: 'caution', mastHeight: 4.2, hasSemaphoreArm: true, hasServiceLadder: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Metro Signal',
      values: { colorway: 'metro_modern', signalState: 'proceed', mastHeight: 3.6, hasSemaphoreArm: false, hasServiceLadder: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Branch Semaphore Signal',
      values: { colorway: 'industrial_yard', signalState: 'stop', mastHeight: 3.0, hasSemaphoreArm: true, hasServiceLadder: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'railway_crossing_gate',
    'station_platform_clock',
    'vintage_station_lantern',
    'trackside_switch_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_rail', 'metro_modern', 'industrial_yard'], 'heritage_rail');
  const signalState = pick(options.signalState, ['stop', 'caution', 'proceed'], 'proceed');
  const mastHeight = clamp(options.mastHeight, 2.6, 4.2, 3.4);
  const hasSemaphoreArm = options.hasSemaphoreArm !== undefined ? Boolean(options.hasSemaphoreArm) : true;
  const hasServiceLadder = options.hasServiceLadder !== undefined ? Boolean(options.hasServiceLadder) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, signalState, mastHeight, hasSemaphoreArm, hasServiceLadder, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    heritage_rail: {
      mast: '#3D4852',
      housing: '#2B3138',
      trim: '#E8E4D9',
      brass: '#D4A24C',
      steel: '#9AA7B5',
      concrete: '#828890',
      cabinet: '#4B5964',
      blade: '#C93B4B',
      stripe: '#FFF6E5'
    },
    metro_modern: {
      mast: '#586575',
      housing: '#252B33',
      trim: '#F0F4F8',
      brass: '#C4CDD6',
      steel: '#B4C0CC',
      concrete: '#7A818A',
      cabinet: '#394554',
      blade: '#D64545',
      stripe: '#FFFFFF'
    },
    industrial_yard: {
      mast: '#4A463F',
      housing: '#2D2C29',
      trim: '#E5B23A',
      brass: '#C9963B',
      steel: '#8C949C',
      concrete: '#777B80',
      cabinet: '#575349',
      blade: '#C43832',
      stripe: '#F5E8C8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_rail;

  const S = scaleVal;
  const plinthW = 0.56 * S;
  const plinthH = 0.28 * S;
  const plinthD = 0.56 * S;
  const mastTopY = mastHeight * S;
  const mastLen = mastTopY - plinthH + 0.02 * S;
  const rMastBot = 0.072 * S;
  const rMastTop = 0.052 * S;

  const boxW = 0.34 * S;
  const boxH = 0.44 * S;
  const boxD = 0.22 * S;
  const boxY = Math.min(1.06 * S, mastTopY * 0.36);
  const boxZ = rMastBot + boxD * 0.5 + 0.024 * S;

  const headY = mastTopY - 0.52 * S;
  const headZ = rMastTop + 0.18 * S;
  const boardW = 0.48 * S;
  const boardH = 0.94 * S;
  const aspectStepY = 0.25 * S;

  const plateY = headY - 0.62 * S;
  const semY = headY - 0.78 * S;
  const semAngleRad = signalState === 'proceed' ? 0.76 : (signalState === 'caution' ? 0.42 : 0.0);

  const ladderZ = -rMastBot - 0.16 * S;
  const platformY = headY - 0.46 * S;
  const rLens = 0.078 * S;
  const rBolt = 0.016 * S;
  const rRail = 0.015 * S;
  const rRung = 0.011 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, mastTopY, mastLen, rMastBot, rMastTop,
    boxW, boxH, boxD, boxY, boxZ,
    headY, headZ, boardW, boardH, aspectStepY,
    plateY, semY, semAngleRad,
    ladderZ, platformY, rLens, rBolt, rRail, rRung,
    hasSemaphoreArm, hasServiceLadder
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matConcrete = makeMat('mat_signal_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matMast = makeMat('mat_signal_mast', 'primary_surface', {
    color: pal.mast, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matHousing = makeMat('mat_signal_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.32, hdrMetalness: 0.62
  });
  const matTrim = makeMat('mat_signal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.08
  });
  const matCabinet = makeMat('mat_signal_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.44, metalness: 0.30, hdrMetalness: 0.58, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_signal_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_signal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_semaphore_blade', 'cloth_accent', {
    color: pal.blade, roughness: 0.38, metalness: 0.12
  });

  const lensSpec = (key, activeHex, idleHex) => {
    const isOn = signalState === key;
    const dayInt = isOn ? 0.92 : 0.04;
    const nightInt = isOn ? 1.85 : 0.06;
    return makeMat(`mat_lens_${key}`, 'emissive_core', {
      color: isOn ? activeHex : idleHex,
      roughness: 0.12,
      metalness: 0.14,
      emissive: activeHex,
      emissiveIntensity: nightMode ? nightInt : dayInt,
      dayEmissive: activeHex,
      dayEmissiveIntensity: dayInt,
      nightEmissive: activeHex,
      nightEmissiveIntensity: nightInt
    });
  };
  const matLensRed = lensSpec('stop', '#FF2E3B', '#4A1519');
  const matLensAmber = lensSpec('caution', '#FFB020', '#4A3412');
  const matLensGreen = lensSpec('proceed', '#1EE66B', '#124224');

  const matRelayLed = makeMat('mat_relay_led', 'emissive_core', {
    color: '#00E5FF',
    roughness: 0.14,
    metalness: 0.12,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 1.4 : 0.45,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.45,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.4
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_rail;
    const st = applied.signalState || 'proceed';
    if (matByName.mat_signal_concrete) matByName.mat_signal_concrete.color.set(p.concrete);
    if (matByName.mat_signal_mast) matByName.mat_signal_mast.color.set(p.mast);
    if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.housing);
    if (matByName.mat_signal_trim) matByName.mat_signal_trim.color.set(p.trim);
    if (matByName.mat_signal_cabinet) matByName.mat_signal_cabinet.color.set(p.cabinet);
    if (matByName.mat_signal_steel) matByName.mat_signal_steel.color.set(p.steel);
    if (matByName.mat_signal_brass) matByName.mat_signal_brass.color.set(p.brass);
    if (matByName.mat_semaphore_blade) matByName.mat_semaphore_blade.color.set(p.blade);

    const updateLens = (mat, key, activeHex, idleHex) => {
      if (!mat) return;
      const isOn = st === key;
      mat.color.set(isOn ? activeHex : idleHex);
      setDayEmissive(mat, activeHex, isOn ? 0.92 : 0.04);
      setNightEmissive(mat, activeHex, isOn ? 1.85 : 0.06);
    };
    updateLens(matByName.mat_lens_stop, 'stop', '#FF2E3B', '#4A1519');
    updateLens(matByName.mat_lens_caution, 'caution', '#FFB020', '#4A3412');
    updateLens(matByName.mat_lens_proceed, 'proceed', '#1EE66B', '#124224');

    if (matByName.mat_relay_led) {
      setDayEmissive(matByName.mat_relay_led, '#00E5FF', 0.45);
      setNightEmissive(matByName.mat_relay_led, '#00E5FF', 1.4);
    }
  });

  // 1. Foundation Plinth & Bolted Base Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('signal_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.015 * S],
    [0.175 * S, -0.015 * S],
    [0.175 * S, 0.036 * S],
    [0.142 * S, 0.048 * S],
    [0.112 * S, 0.115 * S],
    [0.088 * S, 0.125 * S],
    [0, 0.125 * S]
  ], 16));
  const flangeMesh = markNamedPart(makeMesh('mast_base_flange', flangeGeo, matMast));
  flangeMesh.position.set(0, L.plinthH, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036 * S, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.068 * S, 0.032 * S],
    [0.155 * S, 0.032 * S],
    [0.068 * S, 0.145 * S]
  ], 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.138 * S, L.plinthH + 0.048 * S, Math.sin(ang) * 0.138 * S);
    animGroup.add(bolt);

    const gusset = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matMast);
    gusset.position.set(0, L.plinthH, 0);
    gusset.rotation.y = i * Math.PI * 0.5;
    animGroup.add(gusset);
  }
  boltGeo.dispose();
  gussetGeo.dispose();

  // 2. Main Fluted Steel Mast & Finial Spire
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot, 0],
    [L.rMastBot * 0.96, L.mastLen * 0.35],
    [L.rMastTop * 1.06, L.mastLen * 0.72],
    [L.rMastTop, L.mastLen],
    [0, L.mastLen]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('signal_mast', mastGeo, matMast));
  mastMesh.position.set(0, L.plinthH - 0.02 * S, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S],
    [L.rMastTop * 1.32, -0.02 * S],
    [L.rMastTop * 1.32, 0.035 * S],
    [L.rMastTop * 0.92, 0.06 * S],
    [L.rMastTop * 1.05, 0.11 * S],
    [L.rMastTop * 0.52, 0.175 * S],
    [0.012 * S, 0.23 * S],
    [0, 0.245 * S]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('mast_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.mastTopY, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rMastBot * 1.24, -0.022 * S],
    [L.rMastBot * 1.24, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  for (const [cIdx, cy] of [[1, L.boxY - 0.14 * S], [2, L.boxY + 0.14 * S], [3, L.headY - 0.26 * S], [4, L.headY + 0.26 * S]]) {
    const collar = makeMesh(`mast_collar_${cIdx}`, collarGeo, matSteel);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Trackside Relay Control Cabinet (Recessed Cavity + Hinged Door)
  const relayBodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.032 * S, L.boxD * 0.62, 0.012 * S, { upAxis: '+z' });
  const relayBody = markNamedPart(makeMesh('relay_cabinet_body', relayBodyGeo, matCabinet));
  relayBody.position.set(0, L.boxY, L.boxZ);
  animGroup.add(relayBody);
  relayBodyGeo.dispose();

  const boxBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.044 * S, L.boxZ - L.boxD * 0.5 + 0.05 * S, 0.008 * S, 1, 2.6));
  for (const [bIdx, by] of [[1, L.boxY - 0.14 * S], [2, L.boxY + 0.14 * S]]) {
    const brk = makeMesh(`relay_mount_bracket_${bIdx}`, boxBracketGeo, matSteel);
    brk.position.set(0, by, (L.boxZ - L.boxD * 0.5) * 0.5);
    animGroup.add(brk);
  }
  boxBracketGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.065 * S, L.plinthH - 0.015 * S, 0.11 * S],
    [0.065 * S, L.plinthH + 0.16 * S, L.boxZ - 0.02 * S],
    [0.065 * S, L.boxY - L.boxH * 0.5 + 0.02 * S, L.boxZ - 0.01 * S]
  ], 0.018 * S, 10, 8, { capEnds: true });
  const conduitMesh = makeMesh('relay_power_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const breakerGeo = makeRoundedBox(0.055 * S, 0.095 * S, 0.042 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const brkSwitch = makeMesh(`relay_breaker_${i + 1}`, breakerGeo, i === 1 ? matBrass : matHousing);
    brkSwitch.position.set((i - 1) * 0.074 * S, L.boxY + 0.04 * S, L.boxZ - 0.008 * S);
    animGroup.add(brkSwitch);
  }
  breakerGeo.dispose();

  const ledMesh = makeMesh('relay_status_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matRelayLed, false);
  ledMesh.position.set(0, L.boxY - 0.08 * S, L.boxZ - 0.005 * S);
  animGroup.add(ledMesh);

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.boxW * 0.5 + 0.016 * S,
    L.boxY,
    L.boxZ + L.boxD * 0.5 + 0.008 * S
  ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: 0
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, 0, 0] });

  const doorW = L.boxW - 0.024 * S;
  const doorH = L.boxH - 0.024 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const doorMesh = markNamedPart(makeMesh('relay_cabinet_door', doorGeo, matCabinet));
  doorMesh.position.set(doorW * 0.5, 0, 0.011 * S);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const latchMesh = makeMesh('relay_door_latch', latchGeo, matBrass);
  latchMesh.position.set(doorW - 0.042 * S, 0, 0.028 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_relay_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2329';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(16, 16, w - 32, 46);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, 39, w - 44);
    ctx2d.fillStyle = '#1E2329';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SIG-04', w * 0.5, h * 0.56, w - 40);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('RAIL RELAY', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('relay_door_stencil', doorMesh, matHazardDecal, [doorW * 0.68, doorH * 0.44], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 4. Upper 3-Aspect Signal Head & Target Backboard
  const makeStadiumPoints = (halfW, halfH, seg = 10) => {
    const pts = [];
    const r = halfW;
    const straightH = Math.max(0.01, halfH - r);
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI;
      pts.push([Math.cos(a) * r, straightH + Math.sin(a) * r]);
    }
    for (let i = 0; i <= seg; i++) {
      const a = Math.PI + (i / seg) * Math.PI;
      pts.push([Math.cos(a) * r, -straightH + Math.sin(a) * r]);
    }
    return pts;
  };

  const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeStadiumPoints(L.boardW * 0.5, L.boardH * 0.5, 10),
    0.024 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const boardMesh = markNamedPart(makeMesh('signal_target_board', boardGeo, matHousing));
  boardMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeStadiumPoints(L.boardW * 0.5 + 0.022 * S, L.boardH * 0.5 + 0.022 * S, 10),
    0.016 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const rimMesh = makeMesh('signal_target_trim', rimGeo, matTrim);
  rimMesh.position.set(0, L.headY, L.headZ - 0.020 * S);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.78 * S, 0.22 * S, 0.028 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const housingMesh = markNamedPart(makeMesh('signal_head_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.headY, L.headZ - 0.125 * S);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const backHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.56 * S, 0.026 * S, 0.010 * S, 1, 2.4));
  const backHatch = makeMesh('signal_back_hatch', backHatchGeo, matMast);
  backHatch.position.set(0, L.headY, L.headZ - 0.238 * S);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  for (const [mIdx, my] of [[1, L.headY - 0.26 * S], [2, L.headY + 0.26 * S]]) {
    const headMount = makeStrutBetween(
      `signal_head_mount_${mIdx}`,
      [0, my, 0],
      [0, my, L.headZ - 0.12 * S],
      0.032 * S,
      matSteel,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    headMount.castShadow = true;
  }

  const headCableGeo = makeTaperedTube([
    [-L.rMastTop * 0.85, L.headY - 0.34 * S, 0.01 * S],
    [-0.14 * S, L.headY - 0.24 * S, L.headZ - 0.16 * S],
    [-0.13 * S, L.headY - 0.08 * S, L.headZ - 0.13 * S]
  ], 0.014 * S, 10, 8, { capEnds: true });
  const headCable = makeMesh('signal_head_cable', headCableGeo, matHousing);
  animGroup.add(headCable);
  headCableGeo.dispose();

  // Arched weather visor geometry (watertight extruded crescent hood)
  const buildVisorPoints = (rOut, rIn, seg = 12) => {
    const pts = [];
    for (let i = 0; i <= seg; i++) {
      const a = -0.15 + (i / seg) * (Math.PI + 0.30);
      pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    for (let i = seg; i >= 0; i--) {
      const a = -0.15 + (i / seg) * (Math.PI + 0.30);
      pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    return pts;
  };
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buildVisorPoints(0.112 * S, 0.094 * S, 12),
    0.155 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.106 * S, 0],
    [0.106 * S, 0.026 * S],
    [0.088 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 16));
  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.96, 0.018 * S],
    [L.rLens * 0.68, 0.036 * S],
    [0, 0.044 * S]
  ], 16);

  const aspectDefs = [
    ['red', L.aspectStepY, matLensRed],
    ['amber', 0, matLensAmber],
    ['green', -L.aspectStepY, matLensGreen]
  ];
  for (const [aName, yOff, lensMat] of aspectDefs) {
    const ay = L.headY + yOff;
    const bezel = makeMesh(`signal_bezel_${aName}`, bezelGeo, matSteel);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, ay, L.headZ + 0.010 * S);
    animGroup.add(bezel);

    const lens = markNamedPart(makeMesh(`signal_lens_${aName}`, lensGeo, lensMat, false));
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(0, ay, L.headZ + 0.036 * S);
    animGroup.add(lens);

    const visor = makeMesh(`signal_visor_${aName}`, visorGeo, matHousing);
    visor.position.set(0, ay, L.headZ + 0.082 * S);
    animGroup.add(visor);
  }
  visorGeo.dispose();
  bezelGeo.dispose();
  lensGeo.dispose();

  // 5. Enamel Signal ID Number Plate
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.15 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const plateMesh = markNamedPart(makeMesh('signal_id_plate', plateGeo, matTrim));
  plateMesh.position.set(0, L.plateY, L.rMastBot + 0.036 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const plateClampGeo = makeRoundedBox(0.14 * S, 0.06 * S, L.rMastBot * 1.4, 0.008 * S, 1, 2.4);
  const plateClamp = makeMesh('signal_plate_clamp', plateClampGeo, matSteel);
  plateClamp.position.set(0, L.plateY, L.rMastBot * 0.35);
  animGroup.add(plateClamp);
  plateClampGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_signal_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2329';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2329';
    ctx2d.font = 'bold 68px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S-42', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.08 });
  mountSurfaceDecal('signal_id_plate_decal', plateMesh, matIdDecal, [0.24 * S, 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Articulated Upper-Quadrant Semaphore Arm (lever_pivot)
  if (L.hasSemaphoreArm) {
    const semPivotX = L.rMastBot + 0.056 * S;
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.014 * S, 1, 2.4));
    const bearingMesh = makeMesh('semaphore_bearing_clamp', bearingGeo, matMast);
    bearingMesh.position.set(semPivotX * 0.45, L.semY, 0);
    animGroup.add(bearingMesh);
    bearingGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [semPivotX, L.semY, 0], {
      role: 'semaphore_arm',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 50] },
      defaultOpenRatio: signalState === 'proceed' ? 1.0 : (signalState === 'caution' ? 0.5 : 0.0)
    }));
    const armOffset = makeOffsetGroup(leverPivot, 'semaphore_arm_offset', { rot: [0, 0, L.semAngleRad] });

    const hubGeo = makeLatheProfile([
      [0, -0.036 * S],
      [0.052 * S, -0.036 * S],
      [0.052 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 12);
    const hubMesh = makeMesh('semaphore_pivot_hub', hubGeo, matBrass);
    hubMesh.rotation.x = Math.PI * 0.5;
    armOffset.add(hubMesh);
    hubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.02 * S, -0.058 * S],
      [0.78 * S, -0.072 * S],
      [0.70 * S, 0.0],
      [0.78 * S, 0.072 * S],
      [0.02 * S, 0.058 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    const bladeMesh = markNamedPart(makeMesh('semaphore_blade', bladeGeo, matBlade));
    armOffset.add(bladeMesh);
    bladeGeo.dispose();

    const stripeGeo = makeRoundedBox(0.085 * S, 0.122 * S, 0.034 * S, 0.005 * S, 1, 2.4);
    const stripeMesh = makeMesh('semaphore_blade_stripe', stripeGeo, matTrim);
    stripeMesh.position.set(0.52 * S, 0, 0);
    armOffset.add(stripeMesh);
    stripeGeo.dispose();

    const specArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.056 * S, 0.028 * S, 0.008 * S, 1, 2.4));
    const specArm = makeMesh('semaphore_counterweight_arm', specArmGeo, matSteel);
    specArm.position.set(-0.11 * S, 0, 0);
    armOffset.add(specArm);
    specArmGeo.dispose();

    const counterWeight = makeMesh('semaphore_counterweight', new THREE.SphereGeometry(0.058 * S, 12, 10), matHousing);
    counterWeight.position.set(-0.22 * S, 0, 0);
    armOffset.add(counterWeight);

    // Vertical pull-rod & lower bell-crank housing
    const rodX = L.rMastBot + 0.036 * S;
    makeStrutBetween(
      'semaphore_actuation_rod',
      [rodX, L.plinthH + 0.14 * S, -0.02 * S],
      [rodX, L.semY - 0.02 * S, -0.02 * S],
      0.011 * S,
      matSteel,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const crankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.12 * S, 0.09 * S, 0.012 * S, 1, 2.4));
    const crankBox = makeMesh('semaphore_crank_box', crankGeo, matMast);
    crankBox.position.set(rodX, L.plinthH + 0.14 * S, -0.02 * S);
    animGroup.add(crankBox);
    crankGeo.dispose();
  }

  // 7. Optional Rear Service Ladder & Top Grating Platform (Back-3/4 & Top-Down Polish)
  if (L.hasServiceLadder) {
    const ladBotY = L.plinthH * 0.55;
    const ladTopY = L.platformY + 0.58 * S;
    const ladHalfW = 0.145 * S;

    for (const [sIdx, sx] of [['l', ladHalfW], ['r', -ladHalfW]]) {
      makeStrutBetween(
        `service_ladder_rail_${sIdx}`,
        [sx, ladBotY, L.ladderZ],
        [sx, ladTopY, L.ladderZ],
        L.rRail,
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const rungCount = Math.max(5, Math.floor((ladTopY - ladBotY - 0.25 * S) / (0.28 * S)));
    for (let r = 0; r < rungCount; r++) {
      const ry = ladBotY + 0.22 * S + r * 0.28 * S;
      if (ry > ladTopY - 0.12 * S) break;
      makeStrutBetween(
        `service_ladder_rung_${r + 1}`,
        [-ladHalfW, ry, L.ladderZ],
        [ladHalfW, ry, L.ladderZ],
        L.rRung,
        matSteel,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    for (const [stIdx, sy] of [[1, L.plinthH + 0.65 * S], [2, (L.plinthH + L.platformY) * 0.52], [3, L.platformY - 0.12 * S]]) {
      for (const [sTag, sx] of [['l', ladHalfW], ['r', -ladHalfW]]) {
        makeStrutBetween(
          `ladder_standoff_${stIdx}_${sTag}`,
          [sx * 0.35, sy, -L.rMastTop * 0.75],
          [sx, sy, L.ladderZ],
          0.012 * S,
          matSteel,
          { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    const platW = 0.42 * S;
    const platD = 0.32 * S;
    const platZ = -L.rMastTop - platD * 0.5 - 0.01 * S;
    const platGeo = bakeConvexEdgeHighlight(makeRoundedBox(platW, 0.036 * S, platD, 0.008 * S, 1, 2.5));
    const platMesh = markNamedPart(makeMesh('service_platform_deck', platGeo, matSteel));
    platMesh.position.set(0, L.platformY, platZ);
    animGroup.add(platMesh);
    platGeo.dispose();

    for (const [sTag, sx] of [['l', platW * 0.36], ['r', -platW * 0.36]]) {
      makeStrutBetween(
        `platform_brace_${sTag}`,
        [sx * 0.35, L.platformY - 0.28 * S, -L.rMastTop * 0.7],
        [sx, L.platformY - 0.01 * S, platZ - platD * 0.32],
        0.013 * S,
        matSteel,
        { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const hoopGeo = makeTaperedTube([
      [platW * 0.45, L.platformY, platZ + platD * 0.36],
      [platW * 0.45, L.platformY + 0.46 * S, platZ + platD * 0.36],
      [platW * 0.45, L.platformY + 0.46 * S, platZ - platD * 0.44],
      [-platW * 0.45, L.platformY + 0.46 * S, platZ - platD * 0.44],
      [-platW * 0.45, L.platformY + 0.46 * S, platZ + platD * 0.36],
      [-platW * 0.45, L.platformY, platZ + platD * 0.36]
    ], 0.013 * S, 18, 8, { capEnds: true });
    const hoopMesh = makeMesh('service_platform_railing', hoopGeo, matBrass);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boxY, L.boxZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.mastTopY + 0.245 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.boxY + L.boxH * 0.5 + 0.005 * S, L.boxZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, mastMesh, relayBody], {
    name: 'col_signal_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardMesh, housingMesh], {
    name: 'col_signal_head',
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