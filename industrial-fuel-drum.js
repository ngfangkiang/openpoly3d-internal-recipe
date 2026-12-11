// Asset: industrial_fuel_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial heavy-hazard 55-gallon fuel drum with corrugated hoops, top valve lever, pressure gauge & optional roll-cage
// Rig: hinge_mechanism (lever_pivot) | Sockets: top_stack, slot_1

export const meta = {
  id: 'industrial_fuel_drum',
  name: 'Industrial Fuel Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['industrial', 'fuel', 'drum', 'barrel', 'hazard', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of drum chime rim for stacking small tools, cans, or props',
    slot_1: 'Front dispense nozzle port for hose coupling or fuel leak VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'toxic_yellow', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.12,
      step: 0.04
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 4,
      step: 1
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    valveOpen: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Red Fuel Drum',
      values: { colorway: 'hazard_red', accentColor: '', drumHeight: 0.92, ribCount: 2, hasSafetyCage: true, valveOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Olive Field Drum',
      values: { colorway: 'military_olive', accentColor: '', drumHeight: 0.76, ribCount: 2, hasSafetyCage: false, valveOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Hazmat Tall Drum',
      values: { colorway: 'toxic_yellow', accentColor: '', drumHeight: 1.12, ribCount: 4, hasSafetyCage: true, valveOpen: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Pressurized Night Valve Drum',
      values: { colorway: 'hazard_red', accentColor: '#FF9E2C', drumHeight: 0.96, ribCount: 3, hasSafetyCage: true, valveOpen: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stripped Quad-Rib Yellow Drum',
      values: { colorway: 'toxic_yellow', accentColor: '#00E5FF', drumHeight: 0.88, ribCount: 4, hasSafetyCage: false, valveOpen: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_hazard_crate',
    'industrial_gas_cylinder',
    'caution_barricade_cone',
    'steel_jerry_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'toxic_yellow', 'military_olive'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.76, 1.12, 0.92);
  const ribCount = clampInt(options.ribCount, 2, 4, 2);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, drumHeight, ribCount, hasSafetyCage, valveOpen, nightMode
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
    hazard_red:     { body: '#C93B4B', band: '#F2B83B', steel: '#3A414A', brass: '#D4A24C', rubber: '#2B3038', grip: '#E0A82E', glow: '#FF9E2C' },
    toxic_yellow:   { body: '#E0A82E', band: '#2E333B', steel: '#363D46', brass: '#C9973E', rubber: '#262A30', grip: '#C93B4B', glow: '#00E5FF' },
    military_olive: { body: '#4B6344', band: '#D9A74A', steel: '#343B42', brass: '#C49A45', rubber: '#2A2E33', grip: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = drumHeight / 0.92;
  const skidH = hasSafetyCage ? 0.044 * S : 0.0;
  const drumH = drumHeight;
  const rDrum = 0.295 * S;
  const rRim = rDrum + 0.014 * S;
  const rBelly = rDrum + 0.008 * S;
  const deckY = skidH + drumH - 0.028 * S;
  const topY = skidH + drumH;
  const rHoopOuter = rBelly + 0.018 * S;
  const rBungMain = 0.044 * S;
  const rBungVent = 0.028 * S;
  const rGauge = 0.056 * S;
  const valveX = 0.0;
  const valveZ = rDrum * 0.44;
  const valveY = deckY + 0.072 * S;
  const spoutTipZ = valveZ + 0.145 * S;
  const L = strictLayout({
    S, skidH, drumH, rDrum, rRim, rBelly, deckY, topY,
    rHoopOuter, rBungMain, rBungVent, rGauge,
    valveX, valveZ, valveY, spoutTipZ, ribCount, hasSafetyCage
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.28,
    hdrMetalness: 0.52,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBand = makeMat('mat_drum_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.66,
    metalness: 0.08,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_valve_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#AEE3F8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_band) matByName.mat_drum_band.color.set(p.band);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.grip);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_drum_glow, gHex, 1.40);
    }
  });

  // 1. Primary drum shell (watertight lathe with rolled chimes & recessed top deck)
  const drumProfile = [
    [0, 0.004 * S],
    [L.rDrum - 0.018 * S, 0.004 * S],
    [L.rDrum, 0.0],
    [L.rRim, 0.008 * S],
    [L.rRim, 0.032 * S],
    [L.rDrum, 0.044 * S],
    [L.rBelly, L.drumH * 0.25],
    [L.rBelly + 0.003 * S, L.drumH * 0.50],
    [L.rBelly, L.drumH * 0.75],
    [L.rDrum, L.drumH - 0.044 * S],
    [L.rRim, L.drumH - 0.032 * S],
    [L.rRim, L.drumH - 0.006 * S],
    [L.rRim - 0.010 * S, L.drumH],
    [L.rDrum - 0.014 * S, L.drumH],
    [L.rDrum - 0.020 * S, L.drumH - 0.028 * S],
    [0, L.drumH - 0.028 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(28, 16), null, 38);
  const drumMesh = markNamedPart(makeMesh('fuel_drum_body', drumGeo, matBody));
  drumMesh.position.set(0, L.skidH, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Subtle painted shoulder accent band (non-coplanar stepped radius)
  const bandGeo = makeLatheProfile([
    [L.rDrum - 0.004 * S, L.drumH * 0.79],
    [L.rBelly + 0.006 * S, L.drumH * 0.795],
    [L.rBelly + 0.006 * S, L.drumH * 0.875],
    [L.rDrum - 0.004 * S, L.drumH * 0.88]
  ], lodSeg(28, 16), null, 35);
  const bandMesh = makeMesh('drum_shoulder_band', bandGeo, matBand);
  bandMesh.position.set(0, L.skidH, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // 2. Corrugated rolling hoops & rear bolted expansion clamps (keep center [0.38..0.62] clear for stencil)
  const hoopFracsByCount = {
    2: [0.30, 0.70],
    3: [0.20, 0.32, 0.70],
    4: [0.18, 0.30, 0.70, 0.82]
  };
  const hoopFracs = hoopFracsByCount[L.ribCount] || hoopFracsByCount[2];
  const hoopProfile = [
    [L.rDrum - 0.006 * S, -0.024 * S],
    [L.rHoopOuter - 0.004 * S, -0.018 * S],
    [L.rHoopOuter, -0.008 * S],
    [L.rHoopOuter, 0.008 * S],
    [L.rHoopOuter - 0.004 * S, 0.018 * S],
    [L.rDrum - 0.006 * S, 0.024 * S]
  ];
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopProfile, lodSeg(28, 16), null, 36));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.034 * S, 0.007 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.068 * S, 6);
  boltGeo.rotateZ(Math.PI / 2);

  for (const [hIdx, frac] of hoopFracs.entries()) {
    const hy = L.skidH + L.drumH * frac;
    const hoop = markNamedPart(makeMesh(`drum_hoop_${hIdx + 1}`, hoopGeo, matSteel));
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);

    const clampLug = makeMesh(`drum_hoop_clamp_${hIdx + 1}`, clampGeo, matSteel);
    clampLug.position.set(0, hy, -(L.rHoopOuter + 0.006 * S));
    animGroup.add(clampLug);

    const clampBolt = makeMesh(`drum_hoop_bolt_${hIdx + 1}`, boltGeo, matBrass);
    clampBolt.position.set(0, hy, -(L.rHoopOuter + 0.014 * S));
    animGroup.add(clampBolt);
  }
  hoopGeo.dispose();
  clampGeo.dispose();
  boltGeo.dispose();

  // Rear vertical weld seam + rivets for back_34 polish
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.drumH * 0.84, 0.014 * S, 0.004 * S, 1, 2.8));
  const seamMesh = makeMesh('drum_rear_seam', seamGeo, matSteel);
  seamMesh.position.set(0, L.skidH + L.drumH * 0.50, -(L.rBelly + 0.001 * S));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [rIdx, rFrac] of [0.14, 0.44, 0.56, 0.86].entries()) {
    const rMesh = makeMesh(`drum_rear_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rMesh.position.set(0, L.skidH + L.drumH * rFrac, -(L.rBelly + 0.008 * S));
    animGroup.add(rMesh);
  }
  rivetGeo.dispose();

  // 3. Top deck bungs (2-inch main bung + 3/4-inch vent plug)
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBungMain, Math.sin(a) * L.rBungMain]);
  }
  const bungMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.036 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const bungMain = markNamedPart(makeMesh('drum_bung_main', bungMainGeo, matBrass));
  bungMain.position.set(-L.rDrum * 0.44, L.deckY + 0.012 * S, L.rDrum * 0.18);
  animGroup.add(bungMain);
  bungMainGeo.dispose();

  const bungBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBungMain * 1.45, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const bungBar = makeMesh('drum_bung_bar', bungBarGeo, matSteel);
  bungBar.position.set(-L.rDrum * 0.44, L.deckY + 0.032 * S, L.rDrum * 0.18);
  animGroup.add(bungBar);
  bungBarGeo.dispose();

  const ventPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ventPts.push([Math.cos(a) * L.rBungVent, Math.sin(a) * L.rBungVent]);
  }
  const bungVentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ventPts, 0.028 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const bungVent = makeMesh('drum_bung_vent', bungVentGeo, matBrass);
  bungVent.position.set(L.rDrum * 0.42, L.deckY + 0.010 * S, -L.rDrum * 0.34);
  animGroup.add(bungVent);
  bungVentGeo.dispose();

  // 4. Pressure gauge assembly (+X, +Z top deck quadrant)
  const gaugeBasePos = [L.rDrum * 0.42, L.deckY - 0.008 * S, L.rDrum * 0.24];
  const gaugeHeadPos = [L.rDrum * 0.42, L.deckY + 0.088 * S, L.rDrum * 0.24];
  makeStrutBetween('pressure_gauge_stem', gaugeBasePos, gaugeHeadPos, [0.014 * S, 0.012 * S], matBrass, {
    embed: 0.012 * S,
    radialSeg: 10,
    parent: animGroup
  });

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rGauge * 0.92, -0.018 * S],
    [L.rGauge, -0.012 * S],
    [L.rGauge, 0.016 * S],
    [L.rGauge * 0.88, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(20, 12), null, 36);
  gaugeBezelGeo.rotateX(Math.PI / 2);
  const gaugeHousing = markNamedPart(makeMesh('pressure_gauge_housing', gaugeBezelGeo, matBrass));
  gaugeHousing.position.set(gaugeHeadPos[0], gaugeHeadPos[1], gaugeHeadPos[2]);
  gaugeHousing.rotation.set(-0.28, 0.26, 0);
  animGroup.add(gaugeHousing);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F6F1E3';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = w * 0.07;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 0.78, Math.PI * 1.45);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 1.45, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 1.85, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.46, w * 0.48);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = w * 0.035;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.42);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.05 });

  const dialDiam = L.rGauge * 1.62;
  mountSurfaceDecal('pressure_gauge_dial', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: gaugeHousing
  });

  const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.84, L.rGauge * 0.84, 0.005 * S, 18);
  lensGeo.rotateX(Math.PI / 2);
  const gaugeLens = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
  gaugeLens.position.set(0, 0, 0.023 * S);
  gaugeHousing.add(gaugeLens);
  lensGeo.dispose();

  // 5. Interactive Fuel Valve Manifold + Hinged Lever (`lever_pivot`)
  const riserGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.034 * S, 0.022 * S],
    [0.024 * S, 0.030 * S],
    [0.024 * S, 0.082 * S],
    [0, 0.082 * S]
  ], lodSeg(16, 10), null, 36);
  const valveRiser = markNamedPart(makeMesh('valve_manifold_riser', riserGeo, matBrass));
  valveRiser.position.set(L.valveX, L.deckY - 0.012 * S, L.valveZ);
  animGroup.add(valveRiser);
  riserGeo.dispose();

  const valveBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.074 * S, 0.010 * S, 1, 2.6));
  const valveBlock = markNamedPart(makeMesh('valve_manifold_body', valveBlockGeo, matSteel));
  valveBlock.position.set(L.valveX, L.valveY, L.valveZ);
  animGroup.add(valveBlock);
  valveBlockGeo.dispose();

  const spoutGeo = makeTaperedTube(
    [
      [L.valveX, L.valveY, L.valveZ + 0.020 * S],
      [L.valveX, L.valveY, L.valveZ + 0.095 * S],
      [L.valveX, L.valveY - 0.018 * S, L.spoutTipZ]
    ],
    [0.020 * S, 0.017 * S, 0.014 * S],
    { tubularSeg: 12, radialSeg: 10, capEnds: true }
  );
  const spoutMesh = markNamedPart(makeMesh('valve_dispense_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Localized emissive pressure status beacon on valve manifold
  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const statusLed = markNamedPart(makeMesh('valve_status_beacon', ledGeo, matGlow, false));
  statusLed.position.set(L.valveX - 0.038 * S, L.valveY + 0.014 * S, L.valveZ + 0.010 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.valveX, L.valveY + 0.026 * S, L.valveZ - 0.008 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-valveOpen * 1.48, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 10);
  const leverHub = makeMesh('valve_lever_hub', leverHubGeo, matBrass);
  leverHub.position.set(0, 0.008 * S, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.115 * S, 0.004 * S, 1, 2.8));
  const leverArm = makeMesh('valve_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(0, 0.018 * S, -0.052 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.095 * S, 0.009 * S, 2, 2.4));
  const leverGrip = markNamedPart(makeMesh('valve_lever_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0, 0.020 * S, -0.118 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Optional Heavy Safety Roll-Cage & Containment Skid (`hasSafetyCage`)
  if (L.hasSafetyCage) {
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRim * 2.18, L.skidH, L.rRim * 2.18, 0.012 * S, 2, 2.55));
    const skidMesh = markNamedPart(makeMesh('drum_containment_skid', skidGeo, matSteel));
    skidMesh.position.set(0, L.skidH * 0.5, 0);
    animGroup.add(skidMesh);
    skidGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.skidH + 0.012 * S, 0.095 * S, 0.012 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`skid_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(sx * (L.rRim * 1.02), (L.skidH + 0.012 * S) * 0.5, sz * (L.rRim * 1.02));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();

    // Twin side tubular roll-bars wrapping ±X with top/bottom mounting flanges
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.072 * S, 0.008 * S, 1, 2.8));
    for (const [sIdx, sx] of [-1, 1].entries()) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const barX = sx * (L.rHoopOuter + 0.046 * S);
      const barPts = [
        [sx * (L.rDrum - 0.012 * S), L.skidH + 0.048 * S, 0],
        [barX, L.skidH + 0.072 * S, 0],
        [barX, L.skidH + L.drumH * 0.50, 0],
        [barX, L.topY - 0.068 * S, 0],
        [sx * (L.rDrum - 0.012 * S), L.topY - 0.042 * S, 0]
      ];
      const barGeo = makeTaperedTube(barPts, 0.017 * S, { tubularSeg: 18, radialSeg: 10, capEnds: true });
      const barMesh = markNamedPart(makeMesh(`drum_rollbar_${sideTag}`, barGeo, matSteel));
      animGroup.add(barMesh);
      barGeo.dispose();

      const topFlange = makeMesh(`rollbar_flange_top_${sIdx + 1}`, flangeGeo, matRubber);
      topFlange.position.set(sx * (L.rDrum + 0.010 * S), L.topY - 0.044 * S, 0);
      animGroup.add(topFlange);

      const botFlange = makeMesh(`rollbar_flange_bot_${sIdx + 1}`, flangeGeo, matRubber);
      botFlange.position.set(sx * (L.rDrum + 0.010 * S), L.skidH + 0.050 * S, 0);
      animGroup.add(botFlange);
    }
    flangeGeo.dispose();
  }

  // 7. Surface Decals: Front Flammable Hazard Stencil + Rear Serial Plate
  const matHazardDecal = makeCanvasDecal('mat_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);

    // Top & bottom yellow hazard chevron stripes
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h * 0.16);
    ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
    ctx2d.fillStyle = '#242930';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 6, h * 0.16);
      ctx2d.lineTo(x - 16, h * 0.16);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h * 0.84);
      ctx2d.lineTo(x + 22, h * 0.84);
      ctx2d.lineTo(x + 6, h);
      ctx2d.lineTo(x - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Flammable diamond emblem on left
    const dx = w * 0.22;
    const dy = h * 0.50;
    const dr = h * 0.24;
    ctx2d.fillStyle = '#D93B3B';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - dr);
    ctx2d.lineTo(dx + dr, dy);
    ctx2d.lineTo(dx, dy + dr);
    ctx2d.lineTo(dx - dr, dy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();

    // Stylized flame icon inside diamond
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - dr * 0.52);
    ctx2d.quadraticCurveTo(dx + dr * 0.38, dy + dr * 0.08, dx, dy + dr * 0.45);
    ctx2d.quadraticCurveTo(dx - dr * 0.38, dy + dr * 0.08, dx, dy - dr * 0.52);
    ctx2d.fill();

    // Stencil text on right (explicit maxWidth)
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FLAMMABLE', w * 0.38, h * 0.48, w * 0.56);

    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('FUEL-04  208L', w * 0.38, h * 0.70, w * 0.56);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('drum_front_hazard_decal', drumMesh, matHazardDecal, [L.rDrum * 1.28, L.drumH * 0.24], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 12,
    parent: animGroup
  });

  const matSerialDecal = makeCanvasDecal('mat_serial_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E343D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOT-55G-A9', w * 0.5, h * 0.46, w * 0.80);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX 45 PSI', w * 0.5, h * 0.76, w * 0.80);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35 });

  mountSurfaceDecal('drum_rear_serial_decal', drumMesh, matSerialDecal, [L.rDrum * 0.62, L.drumH * 0.14], {
    face: '-z',
    offsetUV: [0, L.drumH * 0.06],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 8,
    parent: animGroup
  });

  // 8. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.valveX, L.valveY - 0.018 * S, L.spoutTipZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_fuel_drum_body',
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