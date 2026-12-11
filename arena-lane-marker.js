// Asset: arena_lane_marker | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Sculpted stylized arena lane marker pylon with illuminated chevron display, aero wings, and beacon core.
export const meta = {
  id: 'arena_lane_marker',
  name: 'Arena Lane Marker',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'directional_wayfinder', 'customizable_colorway'],
  sceneTags: ['arena', 'lane', 'marker', 'pylon', 'signage', 'esports', 'racing', 'wayfinder'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown platform for stacking mini drones, trophies, or status holos',
    slot_1: 'Front display bezel anchor for attaching holographic status badges or VFX',
    slot_2: 'Rear service port for daisy-chaining power conduits or barrier cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_amber',
      options: ['cyber_amber', 'esports_cobalt', 'hazard_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    markerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    chevronCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSideWings: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Amber Lane Pylon',
      values: { colorway: 'cyber_amber', accentColor: '', markerHeight: 1.65, chevronCount: 2, hasSideWings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bollard Marker',
      values: { colorway: 'esports_cobalt', accentColor: '', markerHeight: 1.20, chevronCount: 1, hasSideWings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Arena Tower',
      values: { colorway: 'hazard_crimson', accentColor: '', markerHeight: 2.20, chevronCount: 3, hasSideWings: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Tournament Beacon',
      values: { colorway: 'cyber_amber', accentColor: '#00E5FF', markerHeight: 1.75, chevronCount: 2, hasSideWings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Sleek Triple-Fin',
      values: { colorway: 'esports_cobalt', accentColor: '#FF9E2C', markerHeight: 1.95, chevronCount: 3, hasSideWings: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_barrier_segment',
    'arena_start_gate',
    'arena_scoreboard_totem',
    'arena_boost_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_amber', 'esports_cobalt', 'hazard_crimson'], 'cyber_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const markerHeight = clamp(options.markerHeight, 1.20, 2.20, 1.65);
  const chevronCount = clampInt(options.chevronCount, 1, 3, 2);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, markerHeight, chevronCount, hasSideWings, nightMode, scale: scaleVal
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
    cyber_amber:    { primary: '#3A4250', trim: '#F2A922', metal: '#B8C4D0', rubber: '#252A32', glow: '#00E5FF', label: 'LANE 01', sub: 'SECTOR A' },
    esports_cobalt: { primary: '#DCE4EE', trim: '#2F6FD6', metal: '#475262', rubber: '#262B34', glow: '#00E5FF', label: 'LANE 02', sub: 'MID APEX' },
    hazard_crimson: { primary: '#343A44', trim: '#C93B4B', metal: '#BCC7D4', rubber: '#22262E', glow: '#FF9E2C', label: 'LANE 03', sub: 'HOT ZONE' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = markerHeight * S;
  const baseW = 0.64 * S;
  const baseD = 0.56 * S;
  const baseH = 0.14 * S;
  const collarW = 0.48 * S;
  const collarD = 0.42 * S;
  const collarH = 0.08 * S;
  const mastBaseY = baseH + collarH - 0.012 * S;
  const crownH = 0.10 * S;
  const beaconDeckH = 0.22 * S;
  const mastH = Math.max(0.72 * S, totalH - mastBaseY - crownH - beaconDeckH);
  const mastW = 0.36 * S;
  const mastD = 0.28 * S;
  const mastTopY = mastBaseY + mastH;
  const signW = 0.42 * S;
  const signH = Math.min(0.46 * S, mastH * 0.46);
  const signD = 0.075 * S;
  const signY = mastBaseY + mastH * 0.62;
  const signZ = mastD * 0.5 + signD * 0.5 - 0.014 * S;
  const crownY = mastTopY + crownH * 0.5 - 0.010 * S;
  const topCapY = mastTopY + crownH - 0.010 * S;
  const beaconY = topCapY + 0.11 * S;
  const rearHatchY = mastBaseY + mastH * 0.34;
  const wingThick = 0.032 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalH, baseW, baseD, baseH, collarW, collarD, collarH,
    mastBaseY, mastH, mastW, mastD, mastTopY,
    signW, signH, signD, signY, signZ,
    crownH, crownY, topCapY, beaconY, rearHatchY,
    wingThick, chevronCount, hasSideWings, smoothVal
  });

  const matPrimary = makeMat('mat_marker_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.54, metalness: 0.08,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_marker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.10,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_marker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_marker_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_marker_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_marker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFrontScreen = makeCanvasDecal('mat_marker_front_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(28, 28, w - 56, 78);
    ctx2d.fillStyle = '#141B24';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, 68, w - 76);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 18;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (let i = 0; i < 3; i++) {
      const cy = 175 + i * 56;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26, cy + 28);
      ctx2d.lineTo(w * 0.5, cy - 16);
      ctx2d.lineTo(w * 0.74, cy + 28);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h - 54, w - 72);
  }, {
    width: 384, height: 384, roughness: 0.26, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.10,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
  });

  const matRearStatus = makeCanvasDecal('mat_marker_rear_status', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.trim;
    for (let x = 24; x < w - 30; x += 42) {
      ctx2d.fillRect(x, 22, 22, 28);
    }
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 04 // OK', w * 0.5, h * 0.68, w - 44);
  }, {
    width: 256, height: 128, roughness: 0.32, metalness: 0.10,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.45 : 0.06,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_marker_primary) matByName.mat_marker_primary.color.set(p.primary);
    if (matByName.mat_marker_trim) matByName.mat_marker_trim.color.set(p.trim);
    if (matByName.mat_marker_metal) matByName.mat_marker_metal.color.set(p.metal);
    if (matByName.mat_marker_rubber) matByName.mat_marker_rubber.color.set(p.rubber);
    if (matByName.mat_marker_glow) {
      matByName.mat_marker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_marker_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_marker_glow, gHex, 1.55);
    }
    if (matByName.mat_marker_front_screen) {
      setDayEmissive(matByName.mat_marker_front_screen, '#FFFFFF', 0.10);
      setNightEmissive(matByName.mat_marker_front_screen, '#FFFFFF', 0.65);
    }
    if (matByName.mat_marker_rear_status) {
      setDayEmissive(matByName.mat_marker_rear_status, '#FFFFFF', 0.06);
      setNightEmissive(matByName.mat_marker_rear_status, '#FFFFFF', 0.45);
    }
  });

  // --- Primary Base Plinth & Anchor Hardware ---
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smoothVal, 0.88));
  const baseMesh = markNamedPart(makeMesh('marker_base_plinth', baseGeo, matRubber));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.018 * S, 2, L.smoothVal, 0.92));
  const collarMesh = markNamedPart(makeMesh('marker_base_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.baseH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rBolt = 0.022 * S;
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rBolt, rBolt * 1.12, 0.032 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`marker_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.37), L.baseH - 0.004 * S, sz * (L.baseD * 0.36));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.52, 0.062 * S, 0.052 * S, 0.014 * S, 2, L.smoothVal));
  for (const sz of [-1, 1]) {
    const bumper = makeMesh(`marker_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
    bumper.position.set(0, 0.048 * S, sz * (L.baseD * 0.48));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // --- Primary Tapered Pylon Column ---
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, L.mastH, L.mastD, 0.026 * S, 2, L.smoothVal, 0.84));
  const mastMesh = markNamedPart(makeMesh('marker_pylon_core', mastGeo, matPrimary));
  mastMesh.position.set(0, L.mastBaseY + L.mastH * 0.5, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.mastH * 0.78, 0.11 * S, 0.010 * S, 2, L.smoothVal, 0.90));
  const sideLedGeo = makeRoundedBox(0.016 * S, L.mastH * 0.54, 0.022 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rib = makeMesh(`marker_side_rib_${tag}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.mastW * 0.46), L.mastBaseY + L.mastH * 0.48, 0);
    animGroup.add(rib);

    const led = makeMesh(`marker_side_led_${tag}`, sideLedGeo, matGlow, false);
    led.position.set(sx * (L.mastW * 0.46 + 0.018 * S), L.mastBaseY + L.mastH * 0.50, 0.026 * S);
    animGroup.add(led);
  }
  sideRibGeo.dispose();
  sideLedGeo.dispose();

  // --- Rear Service Hatch & Conduit (Back 3/4 Detail) ---
  const hatchW = L.mastW * 0.66;
  const hatchH = L.mastH * 0.28;
  const hatchD = 0.048 * S;
  const hatchGeo = makeRecessedPanel(hatchW, hatchH, hatchD, 0.024 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' });
  const hatchMesh = markNamedPart(makeMesh('marker_rear_hatch', hatchGeo, matMetal));
  hatchMesh.position.set(0, L.rearHatchY, -L.mastD * 0.48);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const rearPlateGeo = makeRoundedBox(hatchW * 0.76, hatchH * 0.64, 0.012 * S, 0.004 * S, 1, 2.4);
  const rearPlate = makeMesh('marker_rear_plate', rearPlateGeo, matRubber);
  rearPlate.position.set(0, L.rearHatchY, -L.mastD * 0.48 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('marker_rear_status_decal', rearPlate, matRearStatus, [hatchW * 0.72, hatchH * 0.58], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitPts = [
    [-0.08 * S, L.rearHatchY - hatchH * 0.36, -L.mastD * 0.44],
    [-0.08 * S, L.rearHatchY - hatchH * 0.48, -L.mastD * 0.64],
    [0.08 * S, L.rearHatchY - hatchH * 0.48, -L.mastD * 0.64],
    [0.08 * S, L.rearHatchY - hatchH * 0.36, -L.mastD * 0.44]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.015 * S, lodSeg(14, 10), lodSeg(8, 6));
  const conduitMesh = makeMesh('marker_rear_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // --- Front Illuminated Sign Housing & Recessed Screen ---
  const signHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.signW, L.signH, L.signD, 0.032 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' }));
  const signHousing = markNamedPart(makeMesh('marker_sign_housing', signHousingGeo, matMetal));
  signHousing.position.set(0, L.signY, L.signZ);
  animGroup.add(signHousing);
  signHousingGeo.dispose();

  const screenPlateGeo = makeRoundedBox(L.signW - 0.072 * S, L.signH - 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const screenPlate = makeMesh('marker_screen_plate', screenPlateGeo, matRubber);
  screenPlate.position.set(0, L.signY, L.signZ + L.signD * 0.5 - 0.020 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('marker_front_screen_decal', screenPlate, matFrontScreen, [L.signW - 0.078 * S, L.signH - 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.signW - 0.068 * S, L.signH - 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const glassMesh = makeMesh('marker_sign_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.signY, L.signZ + L.signD * 0.5 - 0.004 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const hoodPts = [
    [-L.signW * 0.50, 0],
    [L.signW * 0.50, 0],
    [L.signW * 0.44, 0.036 * S],
    [-L.signW * 0.44, 0.036 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.088 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const hoodMesh = markNamedPart(makeMesh('marker_sign_hood', hoodGeo, matTrim));
  hoodMesh.position.set(0, L.signY + L.signH * 0.5 - 0.006 * S, L.signZ + 0.012 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // --- Stacked Directional Chevron Blades (Structure Knob) ---
  const chevPts = [
    [-0.14 * S, -0.024 * S],
    [0, 0.044 * S],
    [0.14 * S, -0.024 * S],
    [0.105 * S, -0.056 * S],
    [0, 0.004 * S],
    [-0.105 * S, -0.056 * S]
  ];
  const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const chevLedGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const chevBaseY = L.mastBaseY + L.mastH * 0.16;
  const chevStepY = 0.095 * S;
  for (let i = 0; i < L.chevronCount; i++) {
    const cy = chevBaseY + i * chevStepY;
    const chev = markNamedPart(makeMesh(`marker_chevron_${i + 1}`, chevGeo, matTrim));
    chev.position.set(0, cy, L.mastD * 0.5 + 0.010 * S);
    animGroup.add(chev);

    const cLed = makeMesh(`marker_chevron_led_${i + 1}`, chevLedGeo, matGlow, false);
    cLed.position.set(0, cy + 0.020 * S, L.mastD * 0.5 + 0.030 * S);
    animGroup.add(cLed);
  }
  chevGeo.dispose();
  chevLedGeo.dispose();

  // --- Optional Side Aero Deflector Wings (Structure Knob) ---
  if (L.hasSideWings) {
    const wingY = L.signY - 0.02 * S;
    const wingLedGeo = makeRoundedBox(0.016 * S, 0.24 * S, 0.020 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wPts = sx > 0
        ? [[0, -0.14 * S], [0.16 * S, -0.22 * S], [0.19 * S, 0.14 * S], [0.05 * S, 0.22 * S], [0, 0.14 * S]]
        : [[0, 0.14 * S], [-0.05 * S, 0.22 * S], [-0.19 * S, 0.14 * S], [-0.16 * S, -0.22 * S], [0, -0.14 * S]];
      const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wPts, L.wingThick, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
      const wingMesh = markNamedPart(makeMesh(`marker_wing_${tag}`, wingGeo, matPrimary));
      wingMesh.position.set(sx * (L.mastW * 0.5 + 0.048 * S), wingY, -0.01 * S);
      animGroup.add(wingMesh);
      wingGeo.dispose();

      const wLed = makeMesh(`marker_wing_led_${tag}`, wingLedGeo, matGlow, false);
      wLed.position.set(sx * (L.mastW * 0.5 + 0.225 * S), wingY - 0.02 * S, 0.008 * S);
      animGroup.add(wLed);

      makeStrutBetween(
        `marker_wing_strut_top_${tag}`,
        [sx * (L.mastW * 0.42), wingY + 0.08 * S, -0.01 * S],
        [sx * (L.mastW * 0.5 + 0.075 * S), wingY + 0.08 * S, -0.01 * S],
        0.016 * S, matMetal, { embed: 0.016 * S, parent: animGroup }
      );
      makeStrutBetween(
        `marker_wing_strut_bot_${tag}`,
        [sx * (L.mastW * 0.42), wingY - 0.08 * S, -0.01 * S],
        [sx * (L.mastW * 0.5 + 0.075 * S), wingY - 0.08 * S, -0.01 * S],
        0.016 * S, matMetal, { embed: 0.016 * S, parent: animGroup }
      );
    }
    wingLedGeo.dispose();
  }

  // --- Crown Cap, Protective Roll-Cage & Energy Core Beacon ---
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW * 1.06, L.crownH, L.mastD * 1.08, 0.018 * S, 2, L.smoothVal, 0.86));
  const crownMesh = markNamedPart(makeMesh('marker_crown_cap', crownGeo, matMetal));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const rBeaconBase = 0.085 * S;
  const beaconSeatGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rBeaconBase * 0.82, rBeaconBase, 0.044 * S, 8)));
  const beaconSeat = makeMesh('marker_beacon_seat', beaconSeatGeo, matRubber);
  beaconSeat.position.set(0, L.topCapY + 0.016 * S, 0);
  animGroup.add(beaconSeat);
  beaconSeatGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const rBeacon = 0.068 * S;
  const beaconCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBeacon, 0)));
  const beaconCrystal = markNamedPart(makeMesh('marker_beacon_core', beaconCrystalGeo, matGlow, false));
  beaconCrystal.scale.set(0.92, 1.38, 0.92);
  corePivot.add(beaconCrystal);
  beaconCrystalGeo.dispose();

  const beaconRingGeo = new THREE.TorusGeometry(rBeacon * 1.18, 0.010 * S, 8, lodSeg(16, 10));
  const beaconRing = makeMesh('marker_beacon_ring', beaconRingGeo, matTrim);
  beaconRing.rotation.x = Math.PI * 0.5;
  corePivot.add(beaconRing);
  beaconRingGeo.dispose();

  const rCage = 0.013 * S;
  const cageArchX = [
    [-0.145 * S, L.topCapY - 0.010 * S, 0],
    [-0.135 * S, L.beaconY + 0.08 * S, 0],
    [0, L.beaconY + 0.135 * S, 0],
    [0.135 * S, L.beaconY + 0.08 * S, 0],
    [0.145 * S, L.topCapY - 0.010 * S, 0]
  ];
  const cageArchZ = [
    [0, L.topCapY - 0.010 * S, -0.115 * S],
    [0, L.beaconY + 0.08 * S, -0.105 * S],
    [0, L.beaconY + 0.135 * S, 0],
    [0, L.beaconY + 0.08 * S, 0.105 * S],
    [0, L.topCapY - 0.010 * S, 0.115 * S]
  ];
  const cageGeoX = makeTaperedTube(cageArchX, rCage, lodSeg(14, 10), lodSeg(8, 6));
  const cageGeoZ = makeTaperedTube(cageArchZ, rCage, lodSeg(14, 10), lodSeg(8, 6));
  animGroup.add(markNamedPart(makeMesh('marker_cage_arch_x', cageGeoX, matMetal)));
  animGroup.add(makeMesh('marker_cage_arch_z', cageGeoZ, matMetal));
  cageGeoX.dispose();
  cageGeoZ.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.beaconY + 0.148 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.signY, L.signZ + L.signD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.rearHatchY, -L.mastD * 0.5 - 0.032 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([baseMesh, collarMesh], {
    name: 'col_marker_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, signHousing, crownMesh], {
    name: 'col_marker_column',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}