// Asset: pressurized_gas_tank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pressurized_gas_tank',
  name: 'Pressurized Gas Tank',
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
  sceneTags: ['industrial', 'hazard', 'gas_tank', 'cylinder', 'prop', 'destructible', 'pressurized'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of valve guard ring for stacking small hazard beacons or props',
    slot_1: 'Left brass regulator outlet port for attaching pressure hoses or VFX exhaust',
    slot_2: 'Rear safety relief vent for steam or pressure-bleed VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'industrial_yellow', 'cryo_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasProtectiveCage: {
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
      label: 'Hazard Red Tank',
      values: { colorway: 'hazard_red', accentColor: '', tankHeight: 1.18, hasProtectiveCage: true, valveOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Cylinder',
      values: { colorway: 'industrial_yellow', accentColor: '', tankHeight: 0.85, hasProtectiveCage: false, valveOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Tank',
      values: { colorway: 'hazard_red', accentColor: '#FF9E2C', tankHeight: 1.50, hasProtectiveCage: true, valveOpen: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Pressurized Cryo Tank',
      values: { colorway: 'cryo_teal', accentColor: '#00E5FF', tankHeight: 1.25, hasProtectiveCage: true, valveOpen: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Yellow Utility Tank',
      values: { colorway: 'industrial_yellow', accentColor: '#FF3B6B', tankHeight: 1.05, hasProtectiveCage: false, valveOpen: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_oil_drum',
    'hazard_warning_cone',
    'welding_torch_cart',
    'pressurized_pipe_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'industrial_yellow', 'cryo_teal'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.85, 1.55, 1.18);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasProtectiveCage, valveOpen, nightMode, scale: scaleVal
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
    hazard_red:        { tank: '#C93B4B', iron: '#383F48', rubber: '#262A30', brass: '#D4A24C', wheel: '#E6B84C', led: '#FF9E2C' },
    industrial_yellow: { tank: '#D99B26', iron: '#3A414A', rubber: '#282C32', brass: '#C8A054', wheel: '#C93B4B', led: '#FF3B6B' },
    cryo_teal:         { tank: '#2E7D8C', iron: '#3B4552', rubber: '#242A32', brass: '#B8C4D0', wheel: '#2F6FD6', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rTank = 0.225 * S;
  const rFoot = 0.242 * S;
  const footH = 0.072 * S;
  const bodyH = tankHeight * S;
  const shoulderY = footH + bodyH * 0.74;
  const domeTopY = footH + bodyH * 0.90;
  const rNeck = 0.068 * S;
  const neckTopY = footH + bodyH;
  const manifoldH = 0.115 * S;
  const manifoldY = neckTopY + manifoldH * 0.45;
  const wheelY = neckTopY + manifoldH + 0.085 * S;
  const rWheel = 0.088 * S;
  const rHoop = 0.168 * S;
  const hoopY = wheelY + 0.055 * S;
  const rGauge = 0.056 * S;
  const gaugeX = 0.105 * S;
  const gaugeY = manifoldY + 0.015 * S;
  const gaugeZ = rNeck + 0.062 * S;
  const bandLowY = footH + bodyH * 0.22;
  const bandHighY = footH + bodyH * 0.62;
  const L = strictLayout({
    S, rTank, rFoot, footH, bodyH, shoulderY, domeTopY, rNeck, neckTopY,
    manifoldH, manifoldY, wheelY, rWheel, rHoop, hoopY, rGauge,
    gaugeX, gaugeY, gaugeZ, bandLowY, bandHighY, hasProtectiveCage
  });

  const matTank = makeMat('mat_tank_body', 'primary_surface', {
    color: pal.tank,
    roughness: 0.42,
    metalness: 0.18,
    hdrMetalness: 0.36,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_tank_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.50,
    metalness: 0.48,
    hdrMetalness: 0.78,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWheel = makeMat('mat_tank_wheel', 'secondary_trim', {
    color: pal.wheel,
    roughness: 0.38,
    metalness: 0.14
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tank_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F3E6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#383F48';
    ctx2d.stroke();

    ctx2d.lineWidth = 18;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.48);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.48, Math.PI * 1.84);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.84, Math.PI * 2.22);
    ctx2d.stroke();

    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * (0.78 + (i / 12) * 1.44);
      const r0 = i % 3 === 0 ? r * 0.58 : r * 0.68;
      ctx2d.strokeStyle = '#22262C';
      ctx2d.lineWidth = i % 3 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.42, r * 0.9);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('MAX 300', cx, cy + r * 0.64, r * 0.9);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.05,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#D8F6FF',
    nightEmissiveIntensity: 0.75
  });

  const matHazardDecal = makeCanvasDecal('mat_tank_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillRect(10, h - 44, w - 20, 34);
    ctx2d.fillStyle = '#24282E';
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10);
      ctx2d.lineTo(x + 22, 10);
      ctx2d.lineTo(x + 8, 44);
      ctx2d.lineTo(x - 14, 44);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 44);
      ctx2d.lineTo(x + 22, h - 44);
      ctx2d.lineTo(x + 8, h - 10);
      ctx2d.lineTo(x - 14, h - 10);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F7F3E6';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESSURIZED', w * 0.5, h * 0.49, w - 44);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('HIGH PSI · GAS', w * 0.5, h * 0.71, w - 44);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.08 });

  const matRearPlateDecal = makeCanvasDecal('mat_tank_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#383F48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#24282E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SPEC ISO-9809', w * 0.5, 52, w - 32);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TEST 450 BAR · LOT 04', w * 0.5, 88, w - 32);
    for (let i = 0; i < 18; i++) {
      ctx2d.fillRect(28 + i * 11, 102, i % 3 === 0 ? 6 : 3, 28);
    }
  }, { width: 256, height: 144, roughness: 0.32, metalness: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.tank);
    if (matByName.mat_tank_iron) matByName.mat_tank_iron.color.set(p.iron);
    if (matByName.mat_tank_rubber) matByName.mat_tank_rubber.color.set(p.rubber);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_wheel) matByName.mat_tank_wheel.color.set(p.wheel);
    if (matByName.mat_tank_led) {
      matByName.mat_tank_led.color.set(lHex);
      setDayEmissive(matByName.mat_tank_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tank_led, lHex, 1.45);
    }
    if (matByName.mat_tank_gauge_decal) {
      setDayEmissive(matByName.mat_tank_gauge_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_tank_gauge_decal, '#D8F6FF', 0.75);
    }
  });

  // 1. Primary Foot Skirt + Base Rubber Pads
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot, 0.018 * S],
    [L.rFoot * 0.96, 0.028 * S],
    [L.rFoot * 0.93, L.footH],
    [L.rTank * 0.88, L.footH + 0.018 * S],
    [0, L.footH + 0.018 * S]
  ], 28);
  const footMesh = markNamedPart(makeMesh('tank_foot_ring', footGeo, matIron));
  animGroup.add(footMesh);
  footGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.052 * S, 0.008 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const pad = makeMesh(`tank_foot_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(Math.cos(ang) * (L.rFoot - 0.014 * S), 0.011 * S, Math.sin(ang) * (L.rFoot - 0.014 * S));
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);

    const rivet = makeMesh(`tank_foot_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rFoot * 0.945), L.footH * 0.65, Math.sin(ang) * (L.rFoot * 0.945));
    animGroup.add(rivet);
  }
  padGeo.dispose();

  // 2. Primary Pressurized Vessel Body (Watertight Lathe with Weld Beads & Domed Crown)
  const vesselGeo = makeLatheProfile([
    [0, L.footH - 0.010 * S],
    [L.rTank * 0.86, L.footH - 0.010 * S],
    [L.rTank * 0.98, L.footH + 0.025 * S],
    [L.rTank * 1.01, L.footH + L.bodyH * 0.14],
    [L.rTank * 1.025, L.footH + L.bodyH * 0.155],
    [L.rTank * 1.005, L.footH + L.bodyH * 0.17],
    [L.rTank, L.footH + L.bodyH * 0.45],
    [L.rTank * 1.01, L.footH + L.bodyH * 0.70],
    [L.rTank * 1.022, L.footH + L.bodyH * 0.715],
    [L.rTank * 0.99, L.shoulderY],
    [L.rTank * 0.88, L.footH + L.bodyH * 0.81],
    [L.rTank * 0.66, L.footH + L.bodyH * 0.865],
    [L.rTank * 0.40, L.domeTopY],
    [L.rNeck * 1.15, L.domeTopY + 0.012 * S],
    [L.rNeck, L.domeTopY + 0.028 * S],
    [L.rNeck, L.neckTopY],
    [0, L.neckTopY]
  ], 32);
  const vesselMesh = markNamedPart(makeMesh('tank_vessel_body', vesselGeo, matTank));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  mountSurfaceDecal('tank_front_placard', vesselMesh, matHazardDecal, [L.rTank * 1.18, L.rTank * 0.58], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('tank_rear_spec_plate', vesselMesh, matRearPlateDecal, [L.rTank * 0.78, L.rTank * 0.42], {
    face: '-z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Neck Collar & Brass Valve Manifold
  const neckCollarGeo = makeLatheProfile([
    [0, L.domeTopY - 0.010 * S],
    [L.rNeck * 1.48, L.domeTopY - 0.010 * S],
    [L.rNeck * 1.48, L.domeTopY + 0.036 * S],
    [L.rNeck * 1.32, L.domeTopY + 0.052 * S],
    [L.rNeck * 1.12, L.neckTopY + 0.006 * S],
    [0, L.neckTopY + 0.006 * S]
  ], 18);
  const neckCollar = markNamedPart(makeMesh('tank_neck_collar', neckCollarGeo, matIron));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const hexNutGeo = makeLatheProfile([
    [0, L.neckTopY - 0.012 * S],
    [L.rNeck * 0.96, L.neckTopY - 0.012 * S],
    [L.rNeck * 0.96, L.neckTopY + 0.034 * S],
    [0, L.neckTopY + 0.034 * S]
  ], 6);
  const hexNut = makeMesh('tank_neck_hex_nut', hexNutGeo, matBrass);
  animGroup.add(hexNut);
  hexNutGeo.dispose();

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, L.manifoldH, 0.112 * S, 0.016 * S, 2, 2.4));
  const manifoldMesh = markNamedPart(makeMesh('tank_valve_manifold', manifoldGeo, matBrass));
  manifoldMesh.position.set(0, L.manifoldY, 0);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  // Status Pressure LED Bezel (Front Upper Manifold Shoulder)
  const ledBezelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.022 * S, -0.012 * S],
    [0.022 * S, 0.012 * S],
    [0.016 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const ledBezel = makeMesh('tank_led_bezel', ledBezelGeo, matIron);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(-0.034 * S, L.manifoldY + 0.024 * S, 0.056 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLens = markNamedPart(makeMesh('tank_status_led', new THREE.SphereGeometry(0.015 * S, 12, 10), matLed, false));
  ledLens.position.set(-0.034 * S, L.manifoldY + 0.024 * S, 0.072 * S);
  animGroup.add(ledLens);

  // 4. Articulated Shutoff Lever (`lever_pivot` -> `lever_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.manifoldY - 0.012 * S, 0.054 * S], {
    role: 'shutoff_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-valveOpen * 1.35, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.022 * S, -0.014 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const leverHub = makeMesh('tank_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.020 * S, 0.095 * S, 0.005 * S, 1, 2.4));
  const leverArm = makeMesh('tank_lever_arm', leverArmGeo, matIron);
  leverArm.position.set(0, 0, 0.052 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.030 * S, 0.072 * S, 0.009 * S, 2, 2.2));
  const leverGrip = markNamedPart(makeMesh('tank_lever_grip', leverGripGeo, matWheel));
  leverGrip.position.set(0, 0, 0.105 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 5. Rotary Top Handwheel Valve (`valve_wheel_pivot` -> `valve_wheel_offset`)
  const valveWheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.wheelY, 0], {
    role: 'valve_handwheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const valveWheelOffset = makeOffsetGroup(valveWheelPivot, 'valve_wheel_offset', { rot: [0, valveOpen * Math.PI * 1.5, 0] });

  const stemGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.024 * S, -0.095 * S],
    [0.020 * S, -0.024 * S],
    [0.028 * S, -0.012 * S],
    [0.028 * S, 0.016 * S],
    [0.016 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 16);
  const valveStem = makeMesh('tank_valve_stem', stemGeo, matBrass);
  valveWheelOffset.add(valveStem);
  stemGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.016 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('tank_valve_handwheel', wheelRimGeo, matWheel));
  wheelRim.rotation.x = Math.PI * 0.5;
  valveWheelOffset.add(wheelRim);
  wheelRimGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + Math.PI * 0.25;
    makeStrutBetween(
      `tank_wheel_spoke_${i + 1}`,
      [0, 0, 0],
      [Math.cos(a) * L.rWheel, 0, Math.sin(a) * L.rWheel],
      0.010 * S,
      matWheel,
      { embed: 0.010 * S, radialSeg: 8, parent: valveWheelOffset }
    );
  }

  // 6. Front-Left Pressure Gauge Assembly (Axis-Aligned +Z Dial + Physical Needle + Clear Glass)
  const gaugeGroup = makeGroup('tank_gauge_assembly');
  gaugeGroup.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
  animGroup.add(gaugeGroup);

  makeStrutBetween(
    'tank_gauge_stem',
    [0.040 * S, L.manifoldY, 0.010 * S],
    [L.gaugeX, L.gaugeY, L.gaugeZ - 0.012 * S],
    0.016 * S,
    matBrass,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  const gaugeHousingGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rGauge * 0.92, -0.028 * S],
    [L.rGauge * 1.04, -0.014 * S],
    [L.rGauge * 1.04, 0.018 * S],
    [L.rGauge * 0.94, 0.024 * S],
    [L.rGauge * 0.86, 0.014 * S],
    [0, 0.014 * S]
  ], 24);
  const gaugeHousing = markNamedPart(makeMesh('tank_gauge_housing', gaugeHousingGeo, matBrass));
  gaugeHousing.rotation.x = Math.PI * 0.5;
  gaugeGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  const dialBackGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.008 * S, 24);
  const dialBack = makeMesh('tank_gauge_dial_plate', dialBackGeo, matIron, false);
  dialBack.rotation.x = Math.PI * 0.5;
  dialBack.position.set(0, 0, 0.012 * S);
  gaugeGroup.add(dialBack);
  dialBackGeo.dispose();

  mountSurfaceDecal('tank_gauge_dial', dialBack, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: gaugeGroup
  });

  const needlePivot = makeGroup('tank_gauge_needle_pivot');
  needlePivot.position.set(0, 0, 0.019 * S);
  needlePivot.rotation.z = 0.72 - valveOpen * 1.85;
  gaugeGroup.add(needlePivot);
  const needleGeo = makeRoundedBox(0.006 * S, L.rGauge * 0.68, 0.003 * S, 0.001 * S, 1, 2.2);
  const needleMesh = makeMesh('tank_gauge_needle', needleGeo, matWheel, false);
  needleMesh.position.set(0, L.rGauge * 0.24, 0);
  needlePivot.add(needleMesh);
  needleGeo.dispose();

  const glassLensGeo = new THREE.CylinderGeometry(L.rGauge * 0.89, L.rGauge * 0.89, 0.006 * S, 20);
  const glassLens = markNamedPart(makeMesh('tank_gauge_glass', glassLensGeo, matGlass, false));
  glassLens.rotation.x = Math.PI * 0.5;
  glassLens.position.set(0, 0, 0.024 * S);
  gaugeGroup.add(glassLens);
  glassLensGeo.dispose();

  // 7. Side Brass Outlet Port (-X) & Rear Safety Relief Vent (-Z)
  const outletGeo = makeLatheProfile([
    [0, -0.015 * S],
    [0.026 * S, -0.015 * S],
    [0.026 * S, 0.032 * S],
    [0.032 * S, 0.036 * S],
    [0.032 * S, 0.058 * S],
    [0.020 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 12);
  const outletMesh = markNamedPart(makeMesh('tank_outlet_nozzle', outletGeo, matBrass));
  outletMesh.rotation.z = Math.PI * 0.5;
  outletMesh.position.set(-0.056 * S, L.manifoldY, 0);
  animGroup.add(outletMesh);
  outletGeo.dispose();

  const reliefGeo = makeLatheProfile([
    [0, -0.015 * S],
    [0.022 * S, -0.015 * S],
    [0.022 * S, 0.024 * S],
    [0.028 * S, 0.032 * S],
    [0.018 * S, 0.054 * S],
    [0, 0.054 * S]
  ], 12);
  const reliefMesh = markNamedPart(makeMesh('tank_relief_vent', reliefGeo, matBrass));
  reliefMesh.rotation.x = -Math.PI * 0.5;
  reliefMesh.position.set(0, L.manifoldY + 0.008 * S, -0.054 * S);
  animGroup.add(reliefMesh);
  reliefGeo.dispose();

  // 8. Structure Toggle: Protective Valve Cage + Rubber Bumper Bands + Side Delivery Hose
  if (hasProtectiveCage) {
    const hoopGeo = new THREE.TorusGeometry(L.rHoop, 0.019 * S, 10, 28);
    const guardHoop = markNamedPart(makeMesh('tank_guard_hoop', hoopGeo, matIron));
    guardHoop.rotation.x = Math.PI * 0.5;
    guardHoop.position.set(0, L.hoopY, 0);
    animGroup.add(guardHoop);
    hoopGeo.dispose();

    for (const [idx, angDeg] of [[1, 130], [2, 230], [3, 35]]) {
      const a = (angDeg * Math.PI) / 180;
      const pBot = [Math.cos(a) * (L.rTank * 0.72), L.footH + L.bodyH * 0.82, Math.sin(a) * (L.rTank * 0.72)];
      const pTop = [Math.cos(a) * L.rHoop, L.hoopY, Math.sin(a) * L.rHoop];
      makeStrutBetween(`tank_cage_pillar_${idx}`, pBot, pTop, [0.018 * S, 0.016 * S], matIron, {
        embed: 0.020 * S,
        radialSeg: 10,
        parent: animGroup
      });
    }

    const bumperGeo = makeLatheProfile([
      [L.rTank - 0.006 * S, -0.032 * S],
      [L.rTank + 0.022 * S, -0.024 * S],
      [L.rTank + 0.026 * S, 0],
      [L.rTank + 0.022 * S, 0.024 * S],
      [L.rTank - 0.006 * S, 0.032 * S],
      [L.rTank - 0.006 * S, -0.032 * S]
    ], 32);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.036 * S, 0.008 * S, 1, 2.4));
    for (const [bIdx, by] of [[1, L.bandLowY], [2, L.bandHighY]]) {
      const band = markNamedPart(makeMesh(`tank_bumper_band_${bIdx}`, bumperGeo, matRubber));
      band.position.set(0, by, 0);
      animGroup.add(band);

      const clamp = makeMesh(`tank_band_clamp_${bIdx}`, clampGeo, matBrass);
      clamp.position.set(0, by, -(L.rTank + 0.020 * S));
      animGroup.add(clamp);

      const bolt = makeMesh(`tank_band_bolt_${bIdx}`, rivetGeo, matIron);
      bolt.position.set(0, by, -(L.rTank + 0.038 * S));
      animGroup.add(bolt);
    }
    bumperGeo.dispose();
    clampGeo.dispose();

    const hosePts = [
      [-0.112 * S, L.manifoldY, 0],
      [-(L.rTank + 0.042 * S), L.domeTopY + 0.02 * S, -0.01 * S],
      [-(L.rTank + 0.048 * S), L.bandHighY + 0.06 * S, -0.05 * S],
      [-(L.rTank + 0.046 * S), (L.bandHighY + L.bandLowY) * 0.5, 0.04 * S],
      [-(L.rTank + 0.044 * S), L.bandLowY + 0.02 * S, 0.02 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.018 * S, 24, 10, { capEnds: true });
    const hoseMesh = markNamedPart(makeMesh('tank_delivery_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.056 * S, 0.010 * S, 1, 2.4));
    const holster = makeMesh('tank_hose_holster', holsterGeo, matIron);
    holster.position.set(-(L.rTank + 0.034 * S), L.bandLowY + 0.01 * S, 0.02 * S);
    animGroup.add(holster);
    holsterGeo.dispose();

    const nozzleTipGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.022 * S, -0.028 * S],
      [0.024 * S, 0.012 * S],
      [0.014 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 12);
    const nozzleTip = makeMesh('tank_hose_nozzle', nozzleTipGeo, matBrass);
    nozzleTip.rotation.x = Math.PI;
    nozzleTip.position.set(-(L.rTank + 0.044 * S), L.bandLowY - 0.028 * S, 0.02 * S);
    animGroup.add(nozzleTip);
    nozzleTipGeo.dispose();
  } else {
    const lugPts = [
      [-0.034 * S, 0],
      [0.034 * S, 0],
      [0.026 * S, 0.064 * S],
      [-0.026 * S, 0.064 * S]
    ];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.022 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.008 * S,
      bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`tank_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
      lug.position.set(sx * (L.rTank * 0.52), L.footH + L.bodyH * 0.83, 0);
      lug.rotation.z = -sx * 0.34;
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  const topStackY = hasProtectiveCage ? L.hoopY + 0.019 * S : L.wheelY + 0.026 * S;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.120 * S, L.manifoldY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('slot_2', animGroup, [0, L.manifoldY + 0.008 * S, -0.108 * S], [0, Math.PI, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider(animGroup, {
    name: 'col_gas_tank_body',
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