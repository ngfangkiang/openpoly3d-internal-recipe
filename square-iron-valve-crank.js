// Asset: square_iron_valve_crank | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-mounted cast-iron valve manifold with zeroed Z-axis square iron crank (lever_pivot),
// recessed front ratchet bay, bolted side pipe ports, rear inspection plate, and optional top brass pressure gauge.

export const meta = {
  id: 'square_iron_valve_crank',
  name: 'Square Iron Valve Crank',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'rotary_valve_trigger', 'pipe_inline_connect', 'customizable_colorway'],
  sceneTags: ['valve', 'crank', 'iron', 'industrial', 'trigger', 'mechanism', 'steam', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged pipe port (-X) for inline steam or water conduits',
    port_b: 'Right flanged pipe port (+X) for inline steam or water conduits',
    top_stack: 'Top manifold or gauge crown mount for small props or status VFX',
    slot_1: 'Crank handle interaction anchor on the rotating square valve frame'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'foundry_rust', 'brass_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crankSize: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasPressureGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    turnAmount: {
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
      label: 'Forged Iron Valve Crank',
      values: { colorway: 'forged_iron', accentColor: '', crankSize: 0.46, hasPressureGauge: true, turnAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Foundry Valve',
      values: { colorway: 'foundry_rust', accentColor: '', crankSize: 0.36, hasPressureGauge: false, turnAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Vault Crank',
      values: { colorway: 'brass_vault', accentColor: '', crankSize: 0.58, hasPressureGauge: true, turnAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Pressurized Valve',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', crankSize: 0.48, hasPressureGauge: true, turnAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Industrial Shutoff',
      values: { colorway: 'foundry_rust', accentColor: '#FF9E2C', crankSize: 0.54, hasPressureGauge: false, turnAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_pressure_pipe',
    'wall_mounted_lever_switch',
    'brass_steam_regulator',
    'riveted_floor_grate_hatch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'foundry_rust', 'brass_vault'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crankSize = clamp(options.crankSize, 0.36, 0.58, 0.46);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const turnAmount = clamp(options.turnAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crankSize, hasPressureGauge, turnAmount, nightMode, scale: scaleVal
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
    forged_iron:  { body: '#464E59', crank: '#2E343D', brass: '#D4A24C', grip: '#8B5A32', stone: '#68707A', glow: '#FF9E2C' },
    foundry_rust: { body: '#5C4740', crank: '#3A2E2B', brass: '#C48A45', grip: '#6E4226', stone: '#6D6864', glow: '#FF5A36' },
    brass_vault:  { body: '#3B4854', crank: '#2A333C', brass: '#E2B454', grip: '#7A3E2E', stone: '#5F6975', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.56 * S;
  const plinthH = 0.072 * S;
  const plinthD = 0.48 * S;
  const footW = 0.44 * S;
  const footH = 0.046 * S;
  const footD = 0.36 * S;
  const pedW = 0.28 * S;
  const pedH = 0.33 * S;
  const pedD = 0.24 * S;
  const bodyW = 0.42 * S;
  const bodyH = 0.42 * S;
  const bodyD = 0.34 * S;
  const bodyCenterY = plinthH + footH + pedH + bodyH * 0.5 - 0.024 * S;
  const bodyTopY = bodyCenterY + bodyH * 0.5;
  const crankW = crankSize * S;
  const crankHalfSpan = crankW * 0.5 - 0.028 * S;
  const crankBar = 0.038 * S;
  const crankDepth = 0.036 * S;
  const crankShaftLen = 0.115 * S;
  const crankPivotZ = bodyD * 0.5 + crankShaftLen;
  const rHub = 0.064 * S;
  const rPipe = 0.072 * S;
  const rPipeFlange = 0.112 * S;
  const pipeOutX = bodyW * 0.5 + 0.115 * S;
  const rGearOuter = 0.105 * S;
  const rGearInner = 0.082 * S;
  const rGrip = 0.023 * S;
  const gripLen = 0.132 * S;
  const rGauge = 0.078 * S;
  const gaugeCenterY = bodyTopY + 0.155 * S;
  const gaugeTopY = gaugeCenterY + rGauge + 0.018 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footW, footH, footD, pedW, pedH, pedD,
    bodyW, bodyH, bodyD, bodyCenterY, bodyTopY,
    crankW, crankHalfSpan, crankBar, crankDepth, crankShaftLen, crankPivotZ,
    rHub, rPipe, rPipeFlange, pipeOutX, rGearOuter, rGearInner,
    rGrip, gripLen, rGauge, gaugeCenterY, gaugeTopY, hasPressureGauge
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const matStone = makeMat('mat_valve_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_valve_iron', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matCrank = makeMat('mat_valve_crank', 'secondary_trim', {
    color: pal.crank, roughness: 0.40, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_valve_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_valve_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_valve_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_valve_plinth) matByName.mat_valve_plinth.color.set(p.stone);
    if (matByName.mat_valve_iron) matByName.mat_valve_iron.color.set(p.body);
    if (matByName.mat_valve_crank) matByName.mat_valve_crank.color.set(p.crank);
    if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.grip);
    if (matByName.mat_valve_indicator) {
      matByName.mat_valve_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_valve_indicator, gHex, 0.22);
      setNightEmissive(matByName.mat_valve_indicator, gHex, 1.45);
    }
  });

  // --- Primary Base Plinth, Flange & Pedestal ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, 2.6, 0.94));
  const plinthMesh = markNamedPart(makeMesh('valve_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2, smoothVal, 0.95));
  const footMesh = markNamedPart(makeMesh('valve_base_flange', footGeo, matCrank));
  footMesh.position.set(0, L.plinthH + L.footH * 0.5 - 0.010 * S, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.028 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.footW * 0.5 - 0.042 * S), L.plinthH + L.footH - 0.006 * S, sz * (L.footD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.018 * S, 2, smoothVal, 0.88));
  const pedMesh = markNamedPart(makeMesh('valve_pedestal_column', pedGeo, matIron));
  pedMesh.position.set(0, L.plinthH + L.footH + L.pedH * 0.5 - 0.020 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const gussetPts = [
    [0, 0],
    [0.082 * S, 0],
    [0.082 * S, 0.022 * S],
    [0.018 * S, 0.145 * S],
    [0, 0.145 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`pedestal_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matCrank);
    gusset.position.set(sx * (L.pedW * 0.5 - 0.016 * S), L.plinthH + L.footH - 0.014 * S, 0);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // --- Main Square Cast-Iron Valve Housing ---
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 2, smoothVal, 0.96));
  const bodyMesh = markNamedPart(makeMesh('valve_iron_housing', bodyGeo, matIron));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.82, 0.032 * S, L.bodyD * 0.82, 0.010 * S, 2, 2.5));
  const topCap = markNamedPart(makeMesh('valve_top_cap', topCapGeo, matCrank));
  topCap.position.set(0, L.bodyTopY + 0.008 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const bleedNutGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.026 * S, 6);
  const bleedNut = makeMesh('valve_top_bleed_nut', bleedNutGeo, matBrass);
  bleedNut.position.set(L.bodyW * 0.24, L.bodyTopY + 0.028 * S, 0.04 * S);
  animGroup.add(bleedNut);
  bleedNutGeo.dispose();

  // --- Front Recessed Ratchet Bay, Gear & Indicator ---
  const frontBayDepth = 0.038 * S;
  const frontBayGeo = makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.72, frontBayDepth, 0.032 * S, 0.020 * S, 0.007 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('valve_front_recess_bay', frontBayGeo, matCrank));
  frontBay.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + frontBayDepth * 0.5 - 0.008 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const gearPts = makeCogPoints(12, L.rGearOuter, L.rGearInner, 0.44);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const ratchetGear = markNamedPart(makeMesh('valve_ratchet_gear', gearGeo, matBrass));
  ratchetGear.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.028 * S);
  animGroup.add(ratchetGear);
  gearGeo.dispose();

  const glandPts = [
    [0, 0],
    [0.058 * S, 0],
    [0.058 * S, 0.028 * S],
    [0.044 * S, 0.036 * S],
    [0.044 * S, 0.068 * S],
    [0.034 * S, 0.074 * S],
    [0.034 * S, L.crankShaftLen + 0.018 * S],
    [0, L.crankShaftLen + 0.018 * S]
  ];
  const glandGeo = makeLatheProfile(glandPts, 16);
  const glandMesh = markNamedPart(makeMesh('valve_drive_shaft', glandGeo, matBrass));
  glandMesh.rotation.x = Math.PI * 0.5;
  glandMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  // Status Indicator Lamp on Upper-Left Shoulder
  const lampX = -L.bodyW * 0.34;
  const lampY = L.bodyCenterY + L.bodyH * 0.34;
  const lampZ = L.bodyD * 0.5 + 0.006 * S;
  const lampBezelGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.028 * S, 0.018 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const lampBezel = makeMesh('valve_indicator_bezel', lampBezelGeo, matBrass);
  lampBezel.rotation.x = Math.PI * 0.5;
  lampBezel.position.set(lampX, lampY, lampZ - 0.008 * S);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const lampGem = markNamedPart(makeMesh('valve_indicator_lamp', lampGemGeo, matGlow, false));
  lampGem.position.set(lampX, lampY, lampZ + 0.018 * S);
  animGroup.add(lampGem);
  lampGemGeo.dispose();

  // --- Side Pipe Flanges (-X / +X) ---
  const pipePts = [
    [0, 0],
    [L.rPipe, 0],
    [L.rPipe, 0.088 * S],
    [L.rPipeFlange, 0.092 * S],
    [L.rPipeFlange, 0.126 * S],
    [L.rPipe * 0.72, 0.128 * S],
    [L.rPipe * 0.72, 0.106 * S],
    [0, 0.106 * S]
  ];
  const pipeGeo = makeLatheProfile(pipePts, 18);
  const flangeBoltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const pipe = markNamedPart(makeMesh(`valve_pipe_port_${sideTag}`, pipeGeo, matCrank));
    pipe.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    pipe.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyCenterY, 0);
    animGroup.add(pipe);

    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi / 6) * Math.PI * 2;
      const fb = makeMesh(`pipe_flange_bolt_${sideTag}_${bi + 1}`, flangeBoltGeo, matBrass);
      fb.rotation.z = Math.PI * 0.5;
      fb.position.set(
        sx * (L.bodyW * 0.5 + 0.096 * S),
        L.bodyCenterY + Math.cos(ang) * (L.rPipeFlange - 0.018 * S),
        Math.sin(ang) * (L.rPipeFlange - 0.018 * S)
      );
      animGroup.add(fb);
    }
  }
  pipeGeo.dispose();
  flangeBoltGeo.dispose();

  // --- Back Inspection Cover & Industrial Serial Decal (-Z) ---
  const backCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.74, L.bodyH * 0.70, 0.026 * S, 0.008 * S, 2, 2.5));
  const backCover = markNamedPart(makeMesh('valve_rear_inspection_plate', backCoverGeo, matCrank));
  backCover.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const rearBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rb = makeMesh(`rear_cover_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearBoltGeo, matBrass);
      rb.rotation.x = Math.PI * 0.5;
      rb.position.set(sx * L.bodyW * 0.29, L.bodyCenterY + sy * L.bodyH * 0.26, -L.bodyD * 0.5 - 0.018 * S);
      animGroup.add(rb);
    }
  }
  rearBoltGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_valve_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VALVE NO. 04', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX 240 PSI', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('valve_rear_spec_plate', backCover, matRearPlateDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Optional Top Brass Pressure Gauge (Structure Knob) ---
  if (L.hasPressureGauge) {
    const siphonGeo = makeTaperedTube(
      [
        [0, L.bodyTopY - 0.012 * S, -0.02 * S],
        [0, L.bodyTopY + 0.045 * S, -0.02 * S],
        [-0.036 * S, L.bodyTopY + 0.070 * S, -0.02 * S],
        [0, L.gaugeCenterY - L.rGauge + 0.012 * S, -0.02 * S]
      ],
      0.016 * S, 14, 10
    );
    const siphon = markNamedPart(makeMesh('valve_gauge_siphon', siphonGeo, matBrass));
    animGroup.add(siphon);
    siphonGeo.dispose();

    const gaugeCasePts = [
      [0, 0],
      [L.rGauge, 0],
      [L.rGauge, 0.056 * S],
      [L.rGauge * 1.08, 0.060 * S],
      [L.rGauge * 1.08, 0.076 * S],
      [L.rGauge * 0.90, 0.078 * S],
      [0, 0.078 * S]
    ];
    const gaugeCaseGeo = makeLatheProfile(gaugeCasePts, 20);
    const gaugeCase = markNamedPart(makeMesh('valve_pressure_gauge', gaugeCaseGeo, matBrass));
    gaugeCase.rotation.x = Math.PI * 0.5;
    gaugeCase.position.set(0, L.gaugeCenterY, -0.056 * S);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_valve_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#F7F1E1';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      for (let ti = 0; ti <= 8; ti++) {
        const a = Math.PI * 0.78 + (ti / 8) * Math.PI * 1.44;
        ctx2d.strokeStyle = ti >= 6 ? '#D63838' : '#2B3038';
        ctx2d.lineWidth = ti % 2 === 0 ? 5 : 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2B3038';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + rad * 0.48, rad * 0.9);
      const needleAng = Math.PI * 1.15 + turnAmount * Math.PI * 0.85;
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.72, cy + Math.sin(needleAng) * rad * 0.72);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B3038';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

    const dialDia = L.rGauge * 1.66;
    mountSurfaceDecal('valve_gauge_dial_face', gaugeCase, matDialDecal, [dialDia, dialDia], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.008 * S, 20);
    const lensMesh = makeMesh('valve_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, L.gaugeCenterY, -0.056 * S + 0.088 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  // --- Articulated Square Iron Valve Crank (Zeroed Rest Pose on lever_pivot) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.bodyCenterY, L.crankPivotZ], {
    role: 'valve_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: turnAmount
  }));
  const crankOffset = makeOffsetGroup(leverPivot, 'crank_turn_offset', { rot: [0, 0, -turnAmount * Math.PI * 1.5] });

  // Central Square Cast-Iron Hub & Brass Locknut
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHub * 2.0, L.rHub * 2.0, L.crankDepth * 1.45, 0.012 * S, 2, 2.4));
  const hubMesh = markNamedPart(makeMesh('crank_center_hub', hubGeo, matCrank));
  crankOffset.add(hubMesh);
  hubGeo.dispose();

  const capNutGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.032 * S, 6);
  const capNut = markNamedPart(makeMesh('crank_center_cap_nut', capNutGeo, matBrass));
  capNut.rotation.x = Math.PI * 0.5;
  capNut.position.set(0, 0, L.crankDepth * 0.85);
  crankOffset.add(capNut);
  capNutGeo.dispose();

  // Four Heavy Square Iron Frame Rails (Butt-Fitted Between Corner Bosses)
  const innerRailSpan = Math.max(0.08 * S, L.crankHalfSpan * 2 - 0.038 * S);
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerRailSpan, L.crankBar, L.crankDepth, 0.009 * S, 2, 2.5));
  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crankBar, innerRailSpan, L.crankDepth, 0.009 * S, 2, 2.5));

  for (const sy of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`crank_frame_rail_${sy > 0 ? 'top' : 'bot'}`, railHGeo, matCrank));
    rail.position.set(0, sy * L.crankHalfSpan, 0);
    crankOffset.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`crank_frame_rail_${sx > 0 ? 'l' : 'r'}`, railVGeo, matCrank));
    rail.position.set(sx * L.crankHalfSpan, 0, 0);
    crankOffset.add(rail);
  }
  railHGeo.dispose();
  railVGeo.dispose();

  // Four Chunky Corner Bosses + Rivets + Diagonal Forged Spokes
  const cornerBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crankBar * 1.42, L.crankBar * 1.42, L.crankDepth * 1.28, 0.010 * S, 2, 2.4));
  const cornerRivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * L.crankHalfSpan;
      const cy = sy * L.crankHalfSpan;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;

      const boss = markNamedPart(makeMesh(`crank_corner_boss_${tag}`, cornerBossGeo, matIron));
      boss.position.set(cx, cy, 0);
      crankOffset.add(boss);

      const rivet = makeMesh(`crank_corner_rivet_${tag}`, cornerRivetGeo, matBrass);
      rivet.position.set(cx, cy, L.crankDepth * 0.64);
      crankOffset.add(rivet);

      makeStrutBetween(
        `crank_spoke_${tag}`,
        [0, 0, 0],
        [cx, cy, 0],
        [0.017 * S, 0.014 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: crankOffset }
      );
    }
  }
  cornerBossGeo.dispose();
  cornerRivetGeo.dispose();

  // Brass Direction Index Tab on Top Frame Rail
  const indexTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, L.crankDepth * 1.24, 0.005 * S, 1, 2.8));
  const indexTab = makeMesh('crank_top_index_tab', indexTabGeo, matBrass);
  indexTab.position.set(0, L.crankHalfSpan + L.crankBar * 0.42, 0);
  crankOffset.add(indexTab);
  indexTabGeo.dispose();

  // Ergonomic Offset Crank Handle (Top-Right Corner Boss, +Z)
  const gripPts = [
    [0, 0],
    [0.016 * S, 0],
    [0.018 * S, 0.016 * S],
    [L.rGrip * 0.92, 0.024 * S],
    [L.rGrip * 1.08, L.gripLen * 0.52],
    [L.rGrip * 0.90, L.gripLen - 0.018 * S],
    [0.016 * S, L.gripLen - 0.008 * S],
    [0.016 * S, L.gripLen],
    [0, L.gripLen]
  ];
  const gripGeo = makeLatheProfile(gripPts, 16);
  const gripMesh = markNamedPart(makeMesh('crank_turning_handle', gripGeo, matGrip));
  gripMesh.rotation.x = Math.PI * 0.5;
  gripMesh.position.set(L.crankHalfSpan, L.crankHalfSpan, L.crankDepth * 0.46);
  crankOffset.add(gripMesh);
  gripGeo.dispose();

  const gripCapGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const gripCap = makeMesh('crank_handle_cap', gripCapGeo, matBrass);
  gripCap.position.set(L.crankHalfSpan, L.crankHalfSpan, L.crankDepth * 0.46 + L.gripLen + 0.004 * S);
  crankOffset.add(gripCap);
  gripCapGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, [-L.pipeOutX, L.bodyCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pipeOutX, L.bodyCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.hasPressureGauge ? L.gaugeTopY : L.bodyTopY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', crankOffset, [L.crankHalfSpan, L.crankHalfSpan, L.crankDepth * 0.46 + L.gripLen * 0.5], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, bodyMesh], {
    name: 'col_valve_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crankOffset, {
    name: 'col_valve_crank',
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