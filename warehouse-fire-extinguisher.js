// Asset: warehouse_fire_extinguisher | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'warehouse_fire_extinguisher',
  name: 'Warehouse Fire Extinguisher',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'pressurized_hazard', 'customizable_colorway'],
  sceneTags: ['warehouse', 'fire_extinguisher', 'industrial', 'safety', 'hazard', 'prop', 'cylinder'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_fx: 'Discharge horn mouth for foam, CO2, or dry-chemical spray VFX',
    top_stack: 'Top crown of floor safety station or valve cap for status signifiers',
    slot_1: 'Collar inspection tag mount on the cylinder neck'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_red',
      options: ['safety_red', 'co2_cobalt', 'foam_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasFloorStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverSqueeze: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Warehouse Station',
      values: { colorway: 'safety_red', accentColor: '', tankHeight: 0.62, hasFloorStand: true, leverSqueeze: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Portable Cylinder',
      values: { colorway: 'co2_cobalt', accentColor: '', tankHeight: 0.48, hasFloorStand: false, leverSqueeze: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Foam Station',
      values: { colorway: 'foam_amber', accentColor: '', tankHeight: 0.78, hasFloorStand: true, leverSqueeze: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Emergency Night Station',
      values: { colorway: 'safety_red', accentColor: '#FF9E2C', tankHeight: 0.66, hasFloorStand: true, leverSqueeze: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Tall CO2 Tank',
      values: { colorway: 'co2_cobalt', accentColor: '#00E5FF', tankHeight: 0.72, hasFloorStand: false, leverSqueeze: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'warehouse_fire_alarm_box',
    'industrial_hazard_barrel',
    'warehouse_safety_cone_stack',
    'emergency_eyewash_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_red', 'co2_cobalt', 'foam_amber'], 'safety_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.48, 0.80, 0.62);
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const leverSqueeze = clamp(options.leverSqueeze, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasFloorStand, leverSqueeze, nightMode, scale: scaleVal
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
    safety_red: {
      tank: '#C92A2A',
      hazard: '#F2B83B',
      iron: '#343B46',
      rubber: '#252930',
      brass: '#D4A24C',
      glow: '#2ECC71',
      labelCode: 'ABC'
    },
    co2_cobalt: {
      tank: '#28559A',
      hazard: '#E87A24',
      iron: '#2E343E',
      rubber: '#22262C',
      brass: '#B8C4D0',
      glow: '#00E5FF',
      labelCode: 'CO2'
    },
    foam_amber: {
      tank: '#D99226',
      hazard: '#C93B4B',
      iron: '#333840',
      rubber: '#25282E',
      brass: '#C5CFD9',
      glow: '#FF9E2C',
      labelCode: 'AFFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const standBaseH = hasFloorStand ? 0.036 * S : 0;
  const tankBaseY = standBaseH;
  const tankH = tankHeight * S;
  const rTank = 0.095 * S;
  const rNeck = 0.027 * S;
  const rHose = 0.013 * S;
  const rGauge = 0.024 * S;
  const rHornTip = 0.034 * S;
  const bootH = 0.078 * S;
  const neckTopY = tankBaseY + tankH;
  const valveY = neckTopY + 0.048 * S;
  const leverPivotY = valveY + 0.024 * S;
  const leverPivotZ = 0.012 * S;
  const standW = 0.34 * S;
  const standD = 0.36 * S;
  const standCenterZ = -0.035 * S;
  const postZ = -0.176 * S;
  const postW = 0.046 * S;
  const postD = 0.034 * S;
  const signW = 0.25 * S;
  const signH = 0.24 * S;
  const signD = 0.026 * S;
  const signCenterY = valveY + 0.29 * S;
  const postH = signCenterY - standBaseH + 0.02 * S;

  const L = strictLayout({
    S, standBaseH, tankBaseY, tankH, rTank, rNeck, rHose, rGauge, rHornTip,
    bootH, neckTopY, valveY, leverPivotY, leverPivotZ,
    standW, standD, standCenterZ, postZ, postW, postD,
    signW, signH, signD, signCenterY, postH, hasFloorStand: hasFloorStand ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matTank = makeMat('mat_ext_tank', 'primary_surface', {
    color: pal.tank,
    roughness: 0.34,
    metalness: 0.14,
    weathering: 'subtle',
    aoAxis: 'y'
  });
  const matHazard = makeMat('mat_ext_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.46,
    metalness: 0.06,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_ext_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_ext_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ext_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ext_glass', 'glass_clear', {
    color: '#D6F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_ext_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matLabelDecal = makeCanvasDecal('mat_ext_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(10, 10, w - 20, 62);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(`${pal.labelCode} DRY CHEM`, w * 0.5, 52, w - 34);

    ctx2d.strokeStyle = '#C92A2A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 82, w - 24, h - 94);

    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSTRUCTIONS', w * 0.5, 114, w - 40);

    const steps = ['1. PULL SAFETY PIN', '2. AIM AT BASE', '3. SQUEEZE LEVER', '4. SWEEP SIDE-SIDE'];
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    for (let i = 0; i < steps.length; i++) {
      ctx2d.fillStyle = '#252930';
      ctx2d.fillText(steps[i], 24, 150 + i * 32, w - 48);
    }

    const classes = [['A', '#2ECC71'], ['B', '#C92A2A'], ['C', '#28559A']];
    for (let i = 0; i < classes.length; i++) {
      const bx = 28 + i * 72;
      ctx2d.fillStyle = classes[i][1];
      ctx2d.fillRect(bx, 282, 56, 48);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(classes[i][0], bx + 28, 316, 48);
    }

    ctx2d.fillStyle = '#1E2228';
    for (let i = 0; i < 18; i++) {
      const bw = i % 3 === 0 ? 5 : 2;
      ctx2d.fillRect(32 + i * 11, 344, bw, 22);
    }
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.04 });

  const matBackDecal = makeCanvasDecal('mat_ext_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INSPECTION LOG', w * 0.5, 44, w - 30);
    for (let r = 0; r < 3; r++) {
      ctx2d.fillStyle = '#FFFDF5';
      ctx2d.fillRect(20, 62 + r * 36, w - 40, 28);
      ctx2d.strokeStyle = '#343B46';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(20, 62 + r * 36, w - 40, 28);
    }
    ctx2d.fillStyle = '#C92A2A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRESSURIZED 195 PSI', w * 0.5, 198, w - 30);
  }, { width: 256, height: 224, roughness: 0.48, metalness: 0.04 });

  const matGaugeDecal = makeCanvasDecal('mat_ext_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1B2026';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 22;
    ctx2d.strokeStyle = '#C92A2A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.75, Math.PI * 1.25);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2ECC71';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.25, Math.PI * 1.75);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C92A2A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.75, Math.PI * 2.25);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F7F9FC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx, cy - r * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OK', cx, cy + r * 0.58, w * 0.5);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.05,
    dayEmissive: '#112218',
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ext_tank) matByName.mat_ext_tank.color.set(p.tank);
    if (matByName.mat_ext_hazard) matByName.mat_ext_hazard.color.set(p.hazard);
    if (matByName.mat_ext_iron) matByName.mat_ext_iron.color.set(p.iron);
    if (matByName.mat_ext_rubber) matByName.mat_ext_rubber.color.set(p.rubber);
    if (matByName.mat_ext_brass) matByName.mat_ext_brass.color.set(p.brass);
    if (matByName.mat_ext_emissive) {
      matByName.mat_ext_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_ext_emissive, gHex, 0.20);
      setNightEmissive(matByName.mat_ext_emissive, gHex, 1.35);
    }
    if (matByName.mat_ext_gauge_decal) {
      setDayEmissive(matByName.mat_ext_gauge_decal, '#112218', 0.12);
      setNightEmissive(matByName.mat_ext_gauge_decal, gHex, 0.85);
    }
  });

  const shoulderY = L.tankH * 0.78;
  const tankProfile = [
    [0, 0.008 * S],
    [L.rTank * 0.90, 0.008 * S],
    [L.rTank, 0.022 * S],
    [L.rTank, shoulderY],
    [L.rTank * 0.96, shoulderY + L.tankH * 0.055],
    [L.rTank * 0.80, shoulderY + L.tankH * 0.115],
    [L.rTank * 0.54, shoulderY + L.tankH * 0.165],
    [L.rNeck * 1.18, L.tankH - 0.028 * S],
    [L.rNeck, L.tankH - 0.020 * S],
    [L.rNeck, L.tankH],
    [0, L.tankH]
  ];
  const tankGeo = makeLatheProfile(tankProfile, 24);
  const tankMesh = markNamedPart(makeMesh('extinguisher_tank', tankGeo, matTank));
  tankMesh.position.set(0, L.tankBaseY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const bootProfile = [
    [0, 0],
    [L.rTank + 0.008 * S, 0],
    [L.rTank + 0.011 * S, 0.012 * S],
    [L.rTank + 0.009 * S, L.bootH - 0.012 * S],
    [L.rTank + 0.004 * S, L.bootH],
    [L.rTank * 0.96, L.bootH],
    [0, L.bootH]
  ];
  const bootGeo = makeLatheProfile(bootProfile, 24);
  const bootMesh = markNamedPart(makeMesh('tank_bottom_boot', bootGeo, matRubber));
  bootMesh.position.set(0, L.tankBaseY, 0);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const weldRingGeo = new THREE.TorusGeometry(L.rTank + 0.0025 * S, 0.0045 * S, 8, 24);
  const weldBot = makeMesh('tank_weld_ring_bot', weldRingGeo, matTank);
  weldBot.rotation.x = Math.PI * 0.5;
  weldBot.position.set(0, L.tankBaseY + L.bootH + 0.016 * S, 0);
  animGroup.add(weldBot);

  const weldTop = makeMesh('tank_weld_ring_top', weldRingGeo, matTank);
  weldTop.rotation.x = Math.PI * 0.5;
  weldTop.position.set(0, L.tankBaseY + shoulderY - 0.006 * S, 0);
  animGroup.add(weldTop);
  weldRingGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rNeck + 0.009 * S, 0.006 * S, 8, 18);
  const collarRing = makeMesh('tank_hazard_collar', collarRingGeo, matHazard);
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.neckTopY - 0.018 * S, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  mountSurfaceDecal('tank_front_label', tankMesh, matLabelDecal, [0.145 * S, Math.min(0.24 * S, L.tankH * 0.44)], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  mountSurfaceDecal('tank_back_label', tankMesh, matBackDecal, [0.125 * S, 0.115 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * (L.rNeck + 0.012 * S), Math.sin(a) * (L.rNeck + 0.012 * S)]);
  }
  const neckNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.024 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  const neckNut = markNamedPart(makeMesh('valve_neck_nut', neckNutGeo, matBrass));
  neckNut.position.set(0, L.neckTopY + 0.004 * S, 0);
  animGroup.add(neckNut);
  neckNutGeo.dispose();

  const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.068 * S, 0.010 * S, 2, smoothVal));
  const valveBody = markNamedPart(makeMesh('valve_body', valveBodyGeo, matBrass));
  valveBody.position.set(0, L.valveY, -0.002 * S);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const valveCapGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.014 * S],
    [0.015 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const valveCap = makeMesh('valve_top_cap', valveCapGeo, matBrass);
  valveCap.position.set(0, L.valveY + 0.026 * S, 0);
  animGroup.add(valveCap);
  valveCapGeo.dispose();

  const gaugeStemGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12);
  const gaugeStem = makeMesh('gauge_stem', gaugeStemGeo, matBrass);
  gaugeStem.rotation.x = Math.PI * 0.5;
  gaugeStem.position.set(0, L.valveY + 0.004 * S, 0.024 * S);
  animGroup.add(gaugeStem);
  gaugeStemGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.88, 0],
    [L.rGauge, 0.005 * S],
    [L.rGauge, 0.018 * S],
    [L.rGauge * 0.86, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.valveY + 0.004 * S, 0.044 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const dialDiam = L.rGauge * 1.62;
  mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, matGaugeDecal, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.84, 0],
    [L.rGauge * 0.72, 0.0045 * S],
    [0, 0.006 * S]
  ], 16);
  const gaugeGlass = makeMesh('pressure_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(0, L.valveY + 0.004 * S, 0.068 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  const lowerHandlePts = [
    [-0.010 * S, -0.012 * S],
    [-0.125 * S, -0.024 * S],
    [-0.140 * S, -0.016 * S],
    [-0.136 * S, -0.002 * S],
    [-0.010 * S, 0.006 * S]
  ];
  const lowerHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerHandlePts, 0.026 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  const lowerHandle = markNamedPart(makeMesh('carry_handle_lower', lowerHandleGeo, matIron));
  lowerHandle.position.set(0, L.valveY - 0.004 * S, -0.010 * S);
  animGroup.add(lowerHandle);
  lowerHandleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 0] },
    defaultOpenRatio: leverSqueeze
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_squeeze_offset', { rot: [-leverSqueeze * 0.36, 0, 0] });

  const upperLeverPts = [
    [0.010 * S, -0.008 * S],
    [-0.028 * S, 0.016 * S],
    [-0.148 * S, 0.052 * S],
    [-0.156 * S, 0.044 * S],
    [-0.144 * S, 0.032 * S],
    [-0.030 * S, -0.002 * S],
    [0.010 * S, -0.016 * S]
  ];
  const upperLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperLeverPts, 0.028 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  const upperLever = markNamedPart(makeMesh('squeeze_lever_upper', upperLeverGeo, matIron));
  upperLever.position.set(0, 0, 0);
  leverOffset.add(upperLever);
  upperLeverGeo.dispose();

  const leverTipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.028 * S, 0.005 * S, 2, smoothVal));
  const leverTipCap = makeMesh('squeeze_lever_grip', leverTipCapGeo, matHazard);
  leverTipCap.position.set(0, 0.042 * S, -0.146 * S);
  leverOffset.add(leverTipCap);
  leverTipCapGeo.dispose();

  const pinStemGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.072 * S, 8);
  const pinStem = makeMesh('safety_pin_stem', pinStemGeo, matBrass);
  pinStem.rotation.z = Math.PI * 0.5;
  pinStem.position.set(0.006 * S, L.valveY + 0.014 * S, -0.016 * S);
  animGroup.add(pinStem);
  pinStemGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.021 * S, 0.0042 * S, 8, 18);
  const pullRing = markNamedPart(makeMesh('safety_pull_ring', pullRingGeo, matHazard));
  pullRing.rotation.y = Math.PI * 0.5;
  pullRing.position.set(0.052 * S, L.valveY + 0.014 * S, -0.016 * S);
  animGroup.add(pullRing);
  pullRingGeo.dispose();

  const sealTagGeo = makeRoundedBox(0.006 * S, 0.042 * S, 0.022 * S, 0.002 * S, 1, 2.4);
  const sealTag = makeMesh('tamper_seal_tag', sealTagGeo, matHazard);
  sealTag.position.set(0.042 * S, L.valveY - 0.018 * S, -0.016 * S);
  sealTag.rotation.z = 0.14;
  animGroup.add(sealTag);
  sealTagGeo.dispose();

  const hoseBossGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.026 * S],
    [0.014 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 12);
  const hoseBoss = makeMesh('valve_hose_boss', hoseBossGeo, matBrass);
  hoseBoss.rotation.z = Math.PI * 0.5;
  hoseBoss.position.set(-0.022 * S, L.valveY - 0.004 * S, 0.004 * S);
  animGroup.add(hoseBoss);
  hoseBossGeo.dispose();

  const hoseBotY = L.tankBaseY + L.bootH + 0.055 * S;
  const hoseNozzleX = -(L.rTank + 0.030 * S);
  const hoseNozzleY = L.tankBaseY + L.tankH * 0.44;
  const hoseNozzleZ = 0.032 * S;
  const hosePts = [
    [-0.048 * S, L.valveY - 0.004 * S, 0.004 * S],
    [-0.095 * S, L.valveY - 0.018 * S, 0.006 * S],
    [-(L.rTank + 0.036 * S), L.tankBaseY + L.tankH * 0.80, 0.004 * S],
    [-(L.rTank + 0.036 * S), L.tankBaseY + L.tankH * 0.36, -0.010 * S],
    [-(L.rTank + 0.026 * S), hoseBotY, 0.008 * S],
    [hoseNozzleX, hoseBotY + 0.055 * S, 0.028 * S],
    [hoseNozzleX, hoseNozzleY, hoseNozzleZ]
  ];
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, 26, 10, { profile: 'round', capEnds: true });
  const hoseMesh = markNamedPart(makeMesh('discharge_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const strapY = L.tankBaseY + L.tankH * 0.30;
  const strapGeo = new THREE.TorusGeometry(L.rTank + 0.005 * S, 0.006 * S, 8, 24);
  const strapMesh = makeMesh('hose_retention_strap', strapGeo, matIron);
  strapMesh.rotation.x = Math.PI * 0.5;
  strapMesh.position.set(0, strapY, 0);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const clipArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.038 * S, 0.006 * S, 2, smoothVal));
  const clipArm = makeMesh('hose_clip_cradle', clipArmGeo, matIron);
  clipArm.position.set(-(L.rTank + 0.018 * S), strapY, 0.016 * S);
  animGroup.add(clipArm);
  clipArmGeo.dispose();

  const hornProfile = [
    [0, 0],
    [L.rHose * 1.18, 0],
    [L.rHose * 1.15, 0.028 * S],
    [0.022 * S, 0.068 * S],
    [L.rHornTip, 0.128 * S],
    [L.rHornTip * 0.86, 0.132 * S],
    [0.014 * S, 0.065 * S],
    [0, 0.045 * S]
  ];
  const hornGeo = makeLatheProfile(hornProfile, 18);
  const hornMesh = markNamedPart(makeMesh('discharge_horn', hornGeo, matRubber));
  hornMesh.position.set(hoseNozzleX, hoseNozzleY - 0.006 * S, hoseNozzleZ);
  hornMesh.rotation.set(0.12, 0, -0.05);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  const hornCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rHose * 1.32, 0],
    [L.rHose * 1.32, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const hornCollar = makeMesh('discharge_horn_collar', hornCollarGeo, matBrass);
  hornCollar.position.set(hoseNozzleX, hoseNozzleY - 0.012 * S, hoseNozzleZ);
  animGroup.add(hornCollar);
  hornCollarGeo.dispose();

  const standNodes = [];
  if (hasFloorStand) {
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.010 * S, 2, smoothVal));
    const basePlate = markNamedPart(makeMesh('stand_base_plate', basePlateGeo, matIron));
    basePlate.position.set(0, L.standBaseH * 0.5, L.standCenterZ);
    animGroup.add(basePlate);
    standNodes.push(basePlate);
    basePlateGeo.dispose();

    const cradleGeo = new THREE.TorusGeometry(L.rTank + 0.018 * S, 0.010 * S, 8, 24);
    const cradleRing = makeMesh('stand_cradle_ring', cradleGeo, matHazard);
    cradleRing.rotation.x = Math.PI * 0.5;
    cradleRing.position.set(0, L.standBaseH + 0.008 * S, 0);
    animGroup.add(cradleRing);
    standNodes.push(cradleRing);
    cradleGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`stand_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(
          sx * (L.standW * 0.5 - 0.032 * S),
          L.standBaseH + 0.004 * S,
          L.standCenterZ + sz * (L.standD * 0.5 - 0.032 * S)
        );
        animGroup.add(bolt);
        standNodes.push(bolt);
      }
    }
    boltGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.008 * S, 2, smoothVal));
    const rearPost = markNamedPart(makeMesh('stand_rear_post', postGeo, matIron));
    rearPost.position.set(0, L.standBaseH + L.postH * 0.5 - 0.006 * S, L.postZ);
    animGroup.add(rearPost);
    standNodes.push(rearPost);
    postGeo.dispose();

    const gussetPts = [
      [0, 0],
      [0.072 * S, 0],
      [0, 0.095 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, {
      axis: 'x',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const gusset = makeMesh(`stand_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matHazard);
      gusset.position.set(sx * (L.postW * 0.5 + 0.002 * S), L.standBaseH - 0.004 * S, L.postZ + L.postD * 0.42);
      animGroup.add(gusset);
      standNodes.push(gusset);
    }
    gussetGeo.dispose();

    const armY = L.tankBaseY + L.tankH * 0.56;
    const armLen = Math.abs(L.postZ) - L.rTank + 0.012 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, armLen, 0.006 * S, 2, smoothVal));
    const retainArm = makeMesh('stand_retaining_arm', armGeo, matIron);
    retainArm.position.set(0, armY, L.postZ + armLen * 0.5);
    animGroup.add(retainArm);
    standNodes.push(retainArm);
    armGeo.dispose();

    const clampRingGeo = new THREE.TorusGeometry(L.rTank + 0.009 * S, 0.008 * S, 8, 24);
    const clampRing = makeMesh('stand_clamp_ring', clampRingGeo, matHazard);
    clampRing.rotation.x = Math.PI * 0.5;
    clampRing.position.set(0, armY, 0);
    animGroup.add(clampRing);
    standNodes.push(clampRing);
    clampRingGeo.dispose();

    const signGeo = makeRecessedPanel(L.signW, L.signH, L.signD, 0.018 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' });
    const signFrame = markNamedPart(makeMesh('stand_sign_frame', signGeo, matIron));
    signFrame.position.set(0, L.signCenterY, L.postZ + L.postD * 0.35);
    animGroup.add(signFrame);
    standNodes.push(signFrame);
    signGeo.dispose();

    const matSignFront = makeCanvasDecal('mat_ext_sign_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#C92A2A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FIRE', w * 0.5, 76, w - 42);
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('EXTINGUISHER', w * 0.5, 114, w - 38);

      ctx2d.fillStyle = '#F2B83B';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 218);
      ctx2d.lineTo(w * 0.5 - 48, 152);
      ctx2d.lineTo(w * 0.5 - 18, 152);
      ctx2d.lineTo(w * 0.5 - 18, 130);
      ctx2d.lineTo(w * 0.5 + 18, 130);
      ctx2d.lineTo(w * 0.5 + 18, 152);
      ctx2d.lineTo(w * 0.5 + 48, 152);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05 });

    const matSignBack = makeCanvasDecal('mat_ext_sign_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#22262C';
      for (let i = -2; i < 8; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo(i * 44, 0);
        ctx2d.lineTo(i * 44 + 22, 0);
        ctx2d.lineTo(i * 44 - 38, h);
        ctx2d.lineTo(i * 44 - 60, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(24, 92, w - 48, 72);
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SAFETY ZONE', w * 0.5, 136, w - 62);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.05 });

    mountSurfaceDecal('stand_sign_front_decal', signFrame, matSignFront, [L.signW - 0.036 * S, L.signH - 0.036 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.006 * S,
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    mountSurfaceDecal('stand_sign_back_decal', signFrame, matSignBack, [L.signW - 0.024 * S, L.signH - 0.024 * S], {
      face: '-z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.56, 0.024 * S, 0.024 * S, 0.006 * S, 2, smoothVal));
    const beaconMesh = markNamedPart(makeMesh('stand_night_beacon', beaconGeo, matEmissive, false));
    beaconMesh.position.set(0, L.signCenterY + L.signH * 0.5 + 0.009 * S, L.postZ + L.postD * 0.35);
    animGroup.add(beaconMesh);
    standNodes.push(beaconMesh);
    beaconGeo.dispose();
  }

  addSocket('nozzle_fx', animGroup, [hoseNozzleX, hoseNozzleY + 0.125 * S, hoseNozzleZ + 0.015 * S], [0.12, 0, -0.05], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    hasFloorStand
      ? [0, L.signCenterY + L.signH * 0.5 + 0.022 * S, L.postZ + L.postD * 0.35]
      : [0, L.valveY + 0.048 * S, 0],
    [0, 0, 0],
    { accepts: ['vfx_status', 'prop_small'] }
  );
  addSocket('slot_1', animGroup, [0.056 * S, L.valveY - 0.020 * S, -0.016 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([tankMesh, bootMesh, valveBody, hoseMesh, hornMesh], {
    name: 'col_extinguisher_cylinder',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasFloorStand && standNodes.length > 0) {
    addAutoCollider(standNodes, {
      name: 'col_extinguisher_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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