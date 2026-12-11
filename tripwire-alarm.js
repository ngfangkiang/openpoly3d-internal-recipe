// Asset: tripwire_alarm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Dual-post tactical tripwire alarm with hinged pull-pin lever, bell striker, tension reel, and optional beacon.
// Rig: hinge_mechanism (lever_pivot, striker_pivot, core_pivot) | Align: bottom-only

export const meta = {
  id: 'tripwire_alarm',
  name: 'Tripwire Alarm',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'trigger_mechanism', 'customizable_colorway'],
  sceneTags: ['trap', 'alarm', 'tripwire', 'security', 'trigger', 'gameplay', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top mount on the main alarm housing for signal boosters or status indicators',
    interior_socket: 'Pull-pin clevis ring on the hinged trigger lever for attaching wire tags or charms',
    slot_1: 'Mid-span tripwire trigger zone for status VFX or hazard markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'tactical_olive', 'crimson_security']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wireSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 0.90,
      max: 1.80,
      step: 0.10
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      label: 'Hazard Perimeter Alarm',
      values: { colorway: 'hazard_amber', accentColor: '', wireSpan: 1.30, hasWarningBeacon: true, triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Snare',
      values: { colorway: 'tactical_olive', accentColor: '', wireSpan: 0.90, hasWarningBeacon: false, triggered: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Vault Tripline',
      values: { colorway: 'crimson_security', accentColor: '', wireSpan: 1.80, hasWarningBeacon: true, triggered: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Breach Alert',
      values: { colorway: 'crimson_security', accentColor: '#FF3B6B', wireSpan: 1.40, hasWarningBeacon: true, triggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stealth Scout Tripwire',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', wireSpan: 1.60, hasWarningBeacon: false, triggered: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pressure_plate_switch',
    'wall_laser_emitter',
    'security_junction_box',
    'portable_barricade_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'tactical_olive', 'crimson_security'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wireSpan = clamp(options.wireSpan, 0.90, 1.80, 1.30);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wireSpan, hasWarningBeacon, triggered, nightMode, scale: scaleVal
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
    hazard_amber:     { body: '#D99B26', trim: '#2E343D', iron: '#444D5A', brass: '#D4A24C', rubber: '#262A30', wire: '#B8C4D0', flag: '#E0483E', glow: '#FF9E2C' },
    tactical_olive:   { body: '#4D6144', trim: '#2B312A', iron: '#3F474E', brass: '#C89B4B', rubber: '#232624', wire: '#9AA6B2', flag: '#E8A838', glow: '#00E5FF' },
    crimson_security: { body: '#B8333D', trim: '#2B3038', iron: '#434B57', brass: '#D8AB54', rubber: '#24272D', wire: '#C4CED9', flag: '#FFB627', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = (wireSpan * 0.5) * S;
  const basePlateH = 0.042 * S;
  const basePlateW = 0.24 * S;
  const basePlateD = 0.22 * S;
  const mainPostH = 0.44 * S;
  const mainPostW = 0.072 * S;
  const boxW = 0.22 * S;
  const boxH = 0.24 * S;
  const boxD = 0.16 * S;
  const boxCenterY = basePlateH + mainPostH + boxH * 0.42;
  const boxTopY = boxCenterY + boxH * 0.5;
  const wireY = basePlateH + 0.22 * S;
  const anchorPostH = 0.38 * S;
  const rAnchorPost = 0.032 * S;
  const rBell = 0.064 * S;
  const bellH = 0.056 * S;
  const rBeacon = 0.048 * S;
  const beaconH = 0.092 * S;
  const rSpool = 0.042 * S;
  const rWire = 0.0055 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.20, 2.55, 2.38);

  const L = strictLayout({
    S,
    halfSpan,
    basePlateH,
    basePlateW,
    basePlateD,
    mainPostH,
    mainPostW,
    boxW,
    boxH,
    boxD,
    boxCenterY,
    boxTopY,
    wireY,
    anchorPostH,
    rAnchorPost,
    rBell,
    bellH,
    rBeacon,
    beaconH,
    rSpool,
    rWire,
    smoothness,
    hasWarningBeacon
  });

  const matBody = makeMat('mat_alarm_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.18
  });
  const matIron = makeMat('mat_alarm_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_alarm_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_alarm_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWire = makeMat('mat_tripwire_cable', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFlag = makeMat('mat_hazard_flag', 'cloth_accent', {
    color: pal.flag,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const activeDayGlow = 0.22 + triggered * 0.95;
  const activeNightGlow = 1.15 + triggered * 0.65;
  const matCore = makeMat('mat_alarm_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? activeNightGlow : activeDayGlow,
    dayEmissive: glowHex,
    dayEmissiveIntensity: activeDayGlow,
    nightEmissive: glowHex,
    nightEmissiveIntensity: activeNightGlow,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    const trig = clamp(applied.triggered, 0.0, 1.0, 0.0);
    if (matByName.mat_alarm_body) matByName.mat_alarm_body.color.set(p.body);
    if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
    if (matByName.mat_alarm_iron) matByName.mat_alarm_iron.color.set(p.iron);
    if (matByName.mat_alarm_brass) matByName.mat_alarm_brass.color.set(p.brass);
    if (matByName.mat_alarm_rubber) matByName.mat_alarm_rubber.color.set(p.rubber);
    if (matByName.mat_tripwire_cable) matByName.mat_tripwire_cable.color.set(p.wire);
    if (matByName.mat_hazard_flag) matByName.mat_hazard_flag.color.set(p.flag);
    if (matByName.mat_alarm_core) {
      matByName.mat_alarm_core.color.set(gHex);
      setDayEmissive(matByName.mat_alarm_core, gHex, 0.22 + trig * 0.95);
      setNightEmissive(matByName.mat_alarm_core, gHex, 1.15 + trig * 0.65);
    }
  });

  // ---- 1. Left Main Alarm Post & Housing Assembly ----
  const mainPostGroup = markNamedPart(makeGroup('alarm_post_assembly'));
  mainPostGroup.position.set(-L.halfSpan, 0, 0);
  animGroup.add(mainPostGroup);

  const mainBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.012 * S, 2, L.smoothness, 0.92));
  const mainBase = markNamedPart(makeMesh('alarm_base_plate', mainBaseGeo, matRubber));
  mainBase.position.set(0, L.basePlateH * 0.5, 0);
  mainPostGroup.add(mainBase);
  mainBaseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW * 0.72, 0.036 * S, L.basePlateD * 0.72, 0.010 * S, 2, L.smoothness, 0.88));
  const plinth = makeMesh('alarm_base_collar', plinthGeo, matIron);
  plinth.position.set(0, L.basePlateH + 0.014 * S, 0);
  mainPostGroup.add(plinth);
  plinthGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`alarm_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.basePlateW * 0.36), L.basePlateH + 0.006 * S, sz * (L.basePlateD * 0.34));
      mainPostGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainPostW, L.mainPostH, L.mainPostW, 0.012 * S, 2, L.smoothness, 0.94));
  const postMesh = markNamedPart(makeMesh('alarm_main_post', postGeo, matTrim));
  postMesh.position.set(0, L.basePlateH + L.mainPostH * 0.5, 0);
  mainPostGroup.add(postMesh);
  postGeo.dispose();

  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainPostW + 0.024 * S, 0.032 * S, L.mainPostW + 0.024 * S, 0.008 * S, 2, L.smoothness));
  for (const [cIdx, cy] of [[1, L.basePlateH + 0.14 * S], [2, L.basePlateH + 0.31 * S]]) {
    const collar = makeMesh(`alarm_post_collar_${cIdx}`, postCollarGeo, matIron);
    collar.position.set(0, cy, 0);
    mainPostGroup.add(collar);
  }
  postCollarGeo.dispose();

  const mainBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, 2, L.smoothness, 0.96));
  const mainBox = markNamedPart(makeMesh('alarm_control_box', mainBoxGeo, matBody));
  mainBox.position.set(0, L.boxCenterY, 0);
  mainPostGroup.add(mainBox);
  mainBoxGeo.dispose();

  const frontRecessGeo = makeRecessedPanel(L.boxW * 0.78, L.boxH * 0.42, 0.028 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const frontRecess = makeMesh('alarm_front_bezel', frontRecessGeo, matTrim);
  frontRecess.position.set(0, L.boxCenterY + L.boxH * 0.16, L.boxD * 0.5 + 0.006 * S);
  mainPostGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_alarm_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2127';
    ctx2d.fillRect(14, 18, w - 28, h - 36);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 18, w - 28, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRIPWIRE', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 112, roughness: 0.45, metalness: 0.10 });

  mountSurfaceDecal('alarm_hazard_plate', mainBox, matHazardDecal, [L.boxW * 0.76, L.boxH * 0.30], {
    face: '+z',
    offsetUV: [0, -L.boxH * 0.24],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: mainPostGroup
  });

  // Back-3/4 battery pack, rear hatch, and conduit detail
  const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.68, L.boxH * 0.66, 0.052 * S, 0.012 * S, 2, L.smoothness));
  const rearPack = makeMesh('alarm_rear_battery_pack', rearPackGeo, matTrim);
  rearPack.position.set(0, L.boxCenterY - 0.01 * S, -L.boxD * 0.5 - 0.018 * S);
  mainPostGroup.add(rearPack);
  rearPackGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.76, 0.022 * S, 0.058 * S, 0.005 * S, 1, 2.8));
  for (const [rIdx, ry] of [[1, L.boxCenterY + 0.032 * S], [2, L.boxCenterY - 0.052 * S]]) {
    const clampBar = makeMesh(`alarm_rear_strap_${rIdx}`, rearClampGeo, matIron);
    clampBar.position.set(0, ry, -L.boxD * 0.5 - 0.020 * S);
    mainPostGroup.add(clampBar);
  }
  rearClampGeo.dispose();

  const conduitPts = [
    [-L.boxW * 0.34, L.boxCenterY - 0.04 * S, -L.boxD * 0.36],
    [-L.boxW * 0.46, L.boxCenterY - 0.11 * S, -L.boxD * 0.34],
    [-L.mainPostW * 0.58, L.basePlateH + 0.24 * S, -L.mainPostW * 0.38],
    [-L.mainPostW * 0.36, L.basePlateH + 0.14 * S, -L.mainPostW * 0.28]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.011 * S, 10, 8, { capEnds: true });
  const conduit = makeMesh('alarm_power_conduit', conduitGeo, matRubber);
  mainPostGroup.add(conduit);
  conduitGeo.dispose();

  const boxRivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`alarm_box_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boxRivetGeo, matBrass);
      rv.position.set(sx * (L.boxW * 0.43), L.boxCenterY + sy * (L.boxH * 0.40), L.boxD * 0.5 + 0.004 * S);
      mainPostGroup.add(rv);
    }
  }
  boxRivetGeo.dispose();

  // ---- 2. Alarm Bell Dome & Hinged Striker Arm (striker_pivot) ----
  const bellCenterX = -L.boxW * 0.5 - 0.036 * S;
  const bellCenterY = L.boxCenterY + 0.02 * S;
  const bellStem = makeStrutBetween(
    'alarm_bell_stem',
    [-L.boxW * 0.46, bellCenterY, 0],
    [bellCenterX - 0.012 * S, bellCenterY, 0],
    0.016 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: mainPostGroup }
  );

  const bellProfile = [
    [0, 0],
    [L.rBell * 0.96, 0],
    [L.rBell, L.bellH * 0.18],
    [L.rBell * 0.92, L.bellH * 0.52],
    [L.rBell * 0.62, L.bellH * 0.85],
    [L.rBell * 0.22, L.bellH * 0.98],
    [0, L.bellH]
  ];
  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellProfile, 18, null, 28));
  const bellMesh = markNamedPart(makeMesh('alarm_bell_dome', bellGeo, matBrass));
  bellMesh.rotation.z = Math.PI * 0.5;
  bellMesh.position.set(bellCenterX + 0.018 * S, bellCenterY, 0);
  mainPostGroup.add(bellMesh);
  bellGeo.dispose();

  const bellNutGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6);
  const bellNut = makeMesh('alarm_bell_capnut', bellNutGeo, matIron);
  bellNut.rotation.z = Math.PI * 0.5;
  bellNut.position.set(bellCenterX - L.bellH + 0.014 * S, bellCenterY, 0);
  mainPostGroup.add(bellNut);
  bellNutGeo.dispose();

  const strikerPivot = markNamedPart(mountPivotAtLocal('striker_pivot', mainPostGroup, [-L.boxW * 0.48, L.boxCenterY - 0.068 * S, 0.018 * S], {
    role: 'bell_striker',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 22] },
    defaultOpenRatio: triggered
  }));
  const strikerOffset = makeOffsetGroup(strikerPivot, 'striker_state_offset', { rot: [0, 0, -triggered * 0.34] });

  const strikerArm = makeStrutBetween(
    'alarm_striker_arm',
    [0, 0, 0],
    [-0.044 * S, 0.068 * S, 0],
    0.008 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 8, parent: strikerOffset }
  );
  const strikerHeadGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const strikerHead = makeMesh('alarm_striker_head', strikerHeadGeo, matBrass);
  strikerHead.position.set(-0.046 * S, 0.072 * S, 0);
  strikerOffset.add(strikerHead);
  strikerHeadGeo.dispose();

  // ---- 3. Top Warning Beacon (Structure Knob) & core_pivot ----
  if (L.hasWarningBeacon) {
    const beaconBaseProfile = [
      [0, 0],
      [L.rBeacon * 1.32, 0],
      [L.rBeacon * 1.26, 0.022 * S],
      [L.rBeacon * 1.08, 0.036 * S],
      [0, 0.036 * S]
    ];
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(beaconBaseProfile, 16, null, 28));
    const beaconBase = markNamedPart(makeMesh('alarm_beacon_plinth', beaconBaseGeo, matTrim));
    beaconBase.position.set(0, L.boxTopY - 0.006 * S, 0);
    mainPostGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', mainPostGroup, [0, L.boxTopY + 0.056 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: triggered > 0.2 ? 90 : 18, spinAxis: 'y' }
    }));

    const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 0.72, L.beaconH * 0.56, L.rBeacon * 0.42, 0.008 * S, 1, 2.6));
    const reflector = makeMesh('alarm_beacon_core', reflectorGeo, matCore, false);
    corePivot.add(reflector);
    reflectorGeo.dispose();

    const domeProfile = [
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.98, L.beaconH * 0.58],
      [L.rBeacon * 0.76, L.beaconH * 0.86],
      [L.rBeacon * 0.36, L.beaconH * 0.98],
      [0, L.beaconH]
    ];
    const domeGeo = makeLatheProfile(domeProfile, 16, null, 40);
    const domeMesh = markNamedPart(makeMesh('alarm_beacon_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.boxTopY + 0.024 * S, 0);
    mainPostGroup.add(domeMesh);
    domeGeo.dispose();

    for (const [cageIdx, ang] of [[1, 0], [2, Math.PI * 0.5]]) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rCage = L.rBeacon + 0.011 * S;
      const cagePts = [
        [-rCage * ca, L.boxTopY + 0.014 * S, -rCage * sa],
        [-rCage * 1.04 * ca, L.boxTopY + 0.072 * S, -rCage * 1.04 * sa],
        [-rCage * 0.62 * ca, L.boxTopY + L.beaconH + 0.032 * S, -rCage * 0.62 * sa],
        [0, L.boxTopY + L.beaconH + 0.042 * S, 0],
        [rCage * 0.62 * ca, L.boxTopY + L.beaconH + 0.032 * S, rCage * 0.62 * sa],
        [rCage * 1.04 * ca, L.boxTopY + 0.072 * S, rCage * 1.04 * sa],
        [rCage * ca, L.boxTopY + 0.014 * S, rCage * sa]
      ];
      const cageGeo = makeTaperedTube(cagePts, 0.0065 * S, 12, 6, { capEnds: true });
      const cageBar = makeMesh(`alarm_beacon_cage_${cageIdx}`, cageGeo, matIron);
      mainPostGroup.add(cageBar);
      cageGeo.dispose();
    }

    const antRod = makeStrutBetween(
      'alarm_whip_antenna',
      [L.boxW * 0.34, L.boxTopY - 0.008 * S, -L.boxD * 0.24],
      [L.boxW * 0.38, L.boxTopY + 0.20 * S, -L.boxD * 0.28],
      [0.009 * S, 0.004 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: mainPostGroup }
    );
    const antTip = makeMesh('alarm_antenna_tip', new THREE.SphereGeometry(0.011 * S, 8, 6), matCore, false);
    antTip.position.set(L.boxW * 0.38, L.boxTopY + 0.20 * S, -L.boxD * 0.28);
    mainPostGroup.add(antTip);
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.84, 0.028 * S, L.boxD * 0.84, 0.008 * S, 2, L.smoothness));
    const capMesh = markNamedPart(makeMesh('alarm_weather_cap', capGeo, matIron));
    capMesh.position.set(0, L.boxTopY + 0.008 * S, 0);
    mainPostGroup.add(capMesh);
    capGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', mainPostGroup, [0, L.boxCenterY + L.boxH * 0.16, L.boxD * 0.5 + 0.012 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z']
    }));
    const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.42, 0.028 * S, 0.018 * S, 0.006 * S, 1, 2.4));
    const ledBar = makeMesh('alarm_status_core', ledGeo, matCore, false);
    corePivot.add(ledBar);
    ledGeo.dispose();
  }

  // Front indicator LED inside recessed bezel (when beacon is active, gives front affordance too)
  if (L.hasWarningBeacon) {
    const ledBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.46, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.4));
    const ledBar = makeMesh('alarm_front_indicator', ledBarGeo, matCore, false);
    ledBar.position.set(0, L.boxCenterY + L.boxH * 0.16, L.boxD * 0.5 + 0.010 * S);
    mainPostGroup.add(ledBar);
    ledBarGeo.dispose();
  }

  // ---- 4. Hinged Trigger Lever & Pull-Pin Mechanism (lever_pivot) ----
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.068 * S, 0.010 * S, 2, L.smoothness));
  const leverHousing = makeMesh('alarm_trigger_housing', leverHousingGeo, matIron);
  leverHousing.position.set(L.mainPostW * 0.5 + 0.012 * S, L.wireY + 0.024 * S, 0);
  mainPostGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivotX = -L.halfSpan + L.mainPostW * 0.5 + 0.032 * S;
  const leverPivotY = L.wireY + 0.032 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverPivotX, leverPivotY, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-10, 48] },
    defaultOpenRatio: triggered
  }));
  const leverAngle = triggered * 0.68;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [0, 0, leverAngle] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.016 * S], [0.072 * S, 0.012 * S], [0.076 * S, -0.028 * S], [0.044 * S, -0.034 * S], [-0.014 * S, -0.016 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('alarm_trigger_lever', leverArmGeo, matBrass));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 14);
  const pullRing = makeMesh('alarm_pull_ring', pullRingGeo, matIron);
  pullRing.position.set(0.078 * S, -0.022 * S, 0);
  leverOffset.add(pullRing);
  pullRingGeo.dispose();

  const leverPinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.036 * S, 8);
  const leverPin = makeMesh('alarm_lever_axle', leverPinGeo, matIron);
  leverPin.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverPin);
  leverPinGeo.dispose();

  // ---- 5. Right Anchor Stake & Tension Spool Assembly ----
  const anchorGroup = markNamedPart(makeGroup('anchor_post_assembly'));
  anchorGroup.position.set(L.halfSpan, 0, 0);
  animGroup.add(anchorGroup);

  const anchorBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.basePlateH, 0.18 * S, 0.012 * S, 2, L.smoothness, 0.90));
  const anchorBase = markNamedPart(makeMesh('anchor_base_plate', anchorBaseGeo, matRubber));
  anchorBase.position.set(0, L.basePlateH * 0.5, 0);
  anchorGroup.add(anchorBase);
  anchorBaseGeo.dispose();

  const anchorCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.009 * S, 2, L.smoothness));
  const anchorCollar = makeMesh('anchor_base_collar', anchorCollarGeo, matIron);
  anchorCollar.position.set(0, L.basePlateH + 0.012 * S, 0);
  anchorGroup.add(anchorCollar);
  anchorCollarGeo.dispose();

  const stakeProfile = [
    [0, 0],
    [L.rAnchorPost * 1.12, 0],
    [L.rAnchorPost, L.anchorPostH * 0.18],
    [L.rAnchorPost * 0.94, L.anchorPostH * 0.82],
    [L.rAnchorPost * 1.14, L.anchorPostH * 0.88],
    [L.rAnchorPost * 1.05, L.anchorPostH * 0.96],
    [0, L.anchorPostH]
  ];
  const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile(stakeProfile, 12, null, 28));
  const stakeMesh = markNamedPart(makeMesh('anchor_stake_post', stakeGeo, matTrim));
  stakeMesh.position.set(0, L.basePlateH - 0.006 * S, 0);
  anchorGroup.add(stakeMesh);
  stakeGeo.dispose();

  const capGlowGeo = new THREE.CylinderGeometry(L.rAnchorPost * 0.86, L.rAnchorPost * 0.96, 0.022 * S, 12);
  const capGlow = makeMesh('anchor_reflector_cap', capGlowGeo, matCore, false);
  capGlow.position.set(0, L.basePlateH + L.anchorPostH - 0.002 * S, 0);
  anchorGroup.add(capGlow);
  capGlowGeo.dispose();

  const spoolProfile = [
    [0, -0.026 * S],
    [L.rSpool, -0.026 * S],
    [L.rSpool, -0.016 * S],
    [L.rSpool * 0.62, -0.014 * S],
    [L.rSpool * 0.62, 0.014 * S],
    [L.rSpool, 0.016 * S],
    [L.rSpool, 0.026 * S],
    [0, 0.026 * S]
  ];
  const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile(spoolProfile, 14, null, 28));
  const spoolMesh = markNamedPart(makeMesh('anchor_tension_spool', spoolGeo, matBrass));
  spoolMesh.rotation.x = Math.PI * 0.5;
  spoolMesh.position.set(0, L.wireY, L.rAnchorPost + 0.020 * S);
  anchorGroup.add(spoolMesh);
  spoolGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_spool_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.20 });

  mountSurfaceDecal('anchor_tension_dial', spoolMesh, matDialDecal, [L.rSpool * 1.56, L.rSpool * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: anchorGroup
  });

  const anchorEyeletGeo = new THREE.TorusGeometry(0.017 * S, 0.0055 * S, 8, 14);
  const anchorEyelet = makeMesh('anchor_wire_eyelet', anchorEyeletGeo, matIron);
  anchorEyelet.position.set(-L.rAnchorPost - 0.012 * S, L.wireY, 0);
  anchorGroup.add(anchorEyelet);
  anchorEyeletGeo.dispose();

  // Diagonal ground stabilizer struts on both posts
  makeStrutBetween(
    'alarm_rear_brace',
    [0, L.basePlateH + 0.14 * S, -L.mainPostW * 0.35],
    [0, L.basePlateH * 0.72, -L.basePlateD * 0.38],
    0.012 * S,
    matIron,
    { embed: 0.010 * S, radialSeg: 8, parent: mainPostGroup }
  );
  makeStrutBetween(
    'anchor_outer_brace',
    [L.rAnchorPost * 0.65, L.basePlateH + 0.14 * S, 0],
    [0.068 * S, L.basePlateH * 0.72, 0],
    0.011 * S,
    matIron,
    { embed: 0.010 * S, radialSeg: 8, parent: anchorGroup }
  );

  // ---- 6. Stretched Tripwire Cable & Hanging Warning Pennants ----
  const cosL = Math.cos(leverAngle);
  const sinL = Math.sin(leverAngle);
  const rxLocal = 0.078 * S;
  const ryLocal = -0.022 * S;
  const wireStartX = leverPivotX + (rxLocal * cosL - ryLocal * sinL);
  const wireStartY = leverPivotY + (rxLocal * sinL + ryLocal * cosL);
  const wireEndX = L.halfSpan - L.rAnchorPost - 0.012 * S;
  const wireEndY = L.wireY;
  const wireSag = (0.014 + triggered * 0.045) * S;

  const wirePts = [
    [wireStartX - 0.004 * S, wireStartY, 0],
    [wireStartX + (wireEndX - wireStartX) * 0.25, wireStartY * 0.72 + wireEndY * 0.28 - wireSag * 0.65, 0],
    [(wireStartX + wireEndX) * 0.5, (wireStartY + wireEndY) * 0.5 - wireSag, 0],
    [wireStartX + (wireEndX - wireStartX) * 0.75, wireStartY * 0.28 + wireEndY * 0.72 - wireSag * 0.65, 0],
    [wireEndX + 0.004 * S, wireEndY, 0]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 16, 8, { capEnds: true });
  const wireMesh = markNamedPart(makeMesh('tripwire_cable', wireGeo, matWire));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const flagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0], [0.024 * S, 0], [0.004 * S, -0.056 * S], [-0.004 * S, -0.056 * S]],
    0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const clipRingGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 6, 10);
  const flagFracs = [0.28, 0.50, 0.72];
  for (const [fIdx, frac] of flagFracs.entries()) {
    const fx = wireStartX + (wireEndX - wireStartX) * frac;
    const arch = 4 * frac * (1 - frac);
    const fy = wireStartY * (1 - frac) + wireEndY * frac - wireSag * arch;
    const flagMesh = makeMesh(`tripwire_flag_${fIdx + 1}`, flagGeo, matFlag);
    flagMesh.position.set(fx, fy - 0.004 * S, 0);
    flagMesh.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.08);
    animGroup.add(flagMesh);

    const clipRing = makeMesh(`tripwire_flag_clip_${fIdx + 1}`, clipRingGeo, matBrass);
    clipRing.rotation.y = Math.PI * 0.5;
    clipRing.position.set(fx, fy, 0);
    animGroup.add(clipRing);
  }
  flagGeo.dispose();
  clipRingGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [-L.halfSpan, L.boxTopY + (L.hasWarningBeacon ? L.beaconH + 0.044 * S : 0.024 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', leverOffset, [0.078 * S, -0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [(wireStartX + wireEndX) * 0.5, (wireStartY + wireEndY) * 0.5 - wireSag, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(mainPostGroup, {
    name: 'col_alarm_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(anchorGroup, {
    name: 'col_anchor_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_tripwire_zone',
    type: 'box',
    parentNode: animGroup,
    center: [(wireStartX + wireEndX) * 0.5, L.wireY, 0],
    halfExtents: [Math.max(0.15 * S, (wireEndX - wireStartX) * 0.48), 0.055 * S, 0.035 * S],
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