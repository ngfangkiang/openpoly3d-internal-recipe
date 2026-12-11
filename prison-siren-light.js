// Asset: prison_siren_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'prison_siren_light',
  name: 'Prison Siren Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_wall', 'rotary_beacon', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['prison', 'siren', 'alarm', 'beacon', 'security', 'industrial', 'lamp', 'light'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Rotating inner bulb center for volumetric warning beam or strobe flare VFX',
    port_a: 'Rear armored conduit gland port for power cable or pipe hookups',
    top_stack: 'Top crown anchor for alert signifiers or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lockdown_red',
      options: ['lockdown_red', 'quarantine_amber', 'security_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.02
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSirenHorn: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cellblock Lockdown Beacon',
      values: { colorway: 'lockdown_red', accentColor: '', domeHeight: 0.34, hasGuardCage: true, hasSirenHorn: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Strobe',
      values: { colorway: 'security_blue', accentColor: '', domeHeight: 0.24, hasGuardCage: false, hasSirenHorn: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Watchtower Heavy Klaxon',
      values: { colorway: 'quarantine_amber', accentColor: '', domeHeight: 0.48, hasGuardCage: true, hasSirenHorn: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Red Alert Night Strobe',
      values: { colorway: 'lockdown_red', accentColor: '#FF2A3C', domeHeight: 0.38, hasGuardCage: true, hasSirenHorn: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Uncaged Tall Quarantine Beacon',
      values: { colorway: 'quarantine_amber', accentColor: '#FF9E2C', domeHeight: 0.44, hasGuardCage: false, hasSirenHorn: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'security_wall_spotlight',
    'prison_alarm_pull_box',
    'armored_cctv_camera',
    'industrial_hazard_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lockdown_red', 'quarantine_amber', 'security_blue'], 'lockdown_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeHeight = clamp(options.domeHeight, 0.24, 0.48, 0.34);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const hasSirenHorn = options.hasSirenHorn !== undefined ? Boolean(options.hasSirenHorn) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeHeight, hasGuardCage, hasSirenHorn, nightMode, scale: scaleVal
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
    lockdown_red:     { housing: '#3B424C', hazard: '#D9A326', hardware: '#B5C0CC', brass: '#C99846', dome: '#E52E3D', glow: '#FF2A3C', led: '#3FB950' },
    quarantine_amber: { housing: '#434A42', hazard: '#D47B24', hardware: '#ADB6BF', brass: '#C29448', dome: '#F29422', glow: '#FF9E2C', led: '#00E5FF' },
    security_blue:    { housing: '#343D4B', hazard: '#7D8A99', hardware: '#C4D0DC', brass: '#B89B5A', dome: '#2F78E6', glow: '#00C8FF', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.lockdown_red;
  const glowHex = resolveHex(accentColor, pal.glow);
  const domeTintHex = resolveHex(accentColor, pal.dome);

  const S = scaleVal;
  const plinthH = 0.042 * S;
  const rPlinth = 0.215 * S;
  const housingH = 0.165 * S;
  const rHousing = 0.162 * S;
  const gasketH = 0.026 * S;
  const rDome = 0.132 * S;
  const domeH = domeHeight * S;
  const housingY0 = plinthH - 0.008 * S;
  const gasketY0 = housingY0 + housingH - 0.006 * S;
  const domeY0 = gasketY0 + gasketH - 0.008 * S;
  const rotorY = domeY0 + 0.012 * S;
  const bulbLocalY = domeH * 0.42;
  const rCage = rDome + 0.024 * S;
  const cageTopY = domeY0 + domeH + 0.026 * S;
  const totalTopY = hasGuardCage ? cageTopY + 0.022 * S : domeY0 + domeH;
  const rearBoxD = 0.082 * S;
  const rearBoxZ = -(rHousing + rearBoxD * 0.35);
  const conduitY = housingY0 + housingH * 0.48;
  const rearPortZ = rHousing + rearBoxD * 0.88;

  const L = strictLayout({
    S,
    plinthH,
    rPlinth,
    housingH,
    rHousing,
    gasketH,
    rDome,
    domeH,
    housingY0,
    gasketY0,
    domeY0,
    rotorY,
    bulbLocalY,
    rCage,
    cageTopY,
    totalTopY,
    rearBoxD,
    rearBoxZ,
    conduitY,
    rearPortZ,
    hasGuardCage: hasGuardCage ? 1 : 0,
    hasSirenHorn: hasSirenHorn ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matHousing = makeMat('mat_siren_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.46,
    metalness: 0.48,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal',
    weathering: weatherVal
  });
  const matRubber = makeMat('mat_siren_rubber', 'secondary_trim', {
    color: '#2A2F36',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHazard = makeMat('mat_siren_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.50,
    metalness: 0.10,
    weathering: weatherVal
  });
  const matHardware = makeMat('mat_siren_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_siren_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlassDome = makeMat('mat_siren_dome', 'glass_clear', {
    color: domeTintHex,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.50,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.48 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });
  const matBulbCore = makeMat('mat_siren_bulb_core', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.20 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.20,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_siren_status_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.14,
    metalness: 0.10,
    emissive: nightMode ? glowHex : pal.led,
    emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lockdown_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const dHex = rHex(applied.accentColor, p.dome);
    if (matByName.mat_siren_housing) matByName.mat_siren_housing.color.set(p.housing);
    if (matByName.mat_siren_hazard) matByName.mat_siren_hazard.color.set(p.hazard);
    if (matByName.mat_siren_hardware) matByName.mat_siren_hardware.color.set(p.hardware);
    if (matByName.mat_siren_brass) matByName.mat_siren_brass.color.set(p.brass);
    if (matByName.mat_siren_dome) {
      matByName.mat_siren_dome.color.set(dHex);
      setDayEmissive(matByName.mat_siren_dome, gHex, 0.08);
      setNightEmissive(matByName.mat_siren_dome, gHex, 0.48);
    }
    if (matByName.mat_siren_bulb_core) {
      setDayEmissive(matByName.mat_siren_bulb_core, gHex, 0.35);
      setNightEmissive(matByName.mat_siren_bulb_core, gHex, 2.20);
    }
    if (matByName.mat_siren_status_led) {
      matByName.mat_siren_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_siren_status_led, p.led, 0.25);
      setNightEmissive(matByName.mat_siren_status_led, gHex, 1.50);
    }
  });

  // 1. Octagonal Heavy Cast-Iron Mounting Plinth
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.009 * S, {
    axis: 'y',
    cornerRadius: 0.018 * S,
    cornerSegments: 2,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('siren_base_plinth', plinthGeo, matHousing));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 Anchor Hex Bolts + Washers at Plinth Corners
  const hexPts = [];
  const rBolt = 0.017 * S;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * rBolt, Math.sin(a) * rBolt]);
  }
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.020 * S, 0.003 * S, {
    axis: 'y',
    bevelSegments: 1
  }));
  const washerGeo = makeLatheProfile([
    [0, 0], [rBolt * 1.42, 0], [rBolt * 1.42, 0.007 * S], [rBolt * 1.15, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(12, 8));
  const boltDist = L.rPlinth * 0.78;
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bx = Math.cos(ang) * boltDist;
    const bz = Math.sin(ang) * boltDist;
    const washer = makeMesh(`siren_bolt_washer_${i + 1}`, washerGeo, matBrass);
    washer.position.set(bx, L.plinthH - 0.002 * S, bz);
    animGroup.add(washer);
    const bolt = makeMesh(`siren_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, L.plinthH + 0.012 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Cylindrical Ribbed Motor Housing + Hazard Collar
  const housingPts = [
    [0, 0],
    [L.rHousing * 1.04, 0],
    [L.rHousing * 1.04, L.housingH * 0.16],
    [L.rHousing * 0.96, L.housingH * 0.22],
    [L.rHousing * 0.96, L.housingH * 0.36],
    [L.rHousing * 1.02, L.housingH * 0.42],
    [L.rHousing * 1.02, L.housingH * 0.56],
    [L.rHousing * 0.96, L.housingH * 0.62],
    [L.rHousing * 0.94, L.housingH * 0.84],
    [L.rHousing * 1.00, L.housingH * 0.90],
    [L.rHousing * 0.96, L.housingH],
    [0, L.housingH]
  ];
  const housingGeo = bakeConvexEdgeHighlight(makeLatheProfile(housingPts, lodSeg(24, 14), null, 38));
  const housingMesh = markNamedPart(makeMesh('siren_motor_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.housingY0, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const hazardBandGeo = makeLatheProfile([
    [0, 0],
    [L.rHousing * 1.035, 0],
    [L.rHousing * 1.045, 0.012 * S],
    [L.rHousing * 1.045, 0.032 * S],
    [L.rHousing * 1.035, 0.040 * S],
    [0, 0.040 * S]
  ], lodSeg(24, 14), null, 35);
  const hazardBand = markNamedPart(makeMesh('siren_hazard_collar', hazardBandGeo, matHazard));
  hazardBand.position.set(0, L.housingY0 + L.housingH * 0.62, 0);
  animGroup.add(hazardBand);
  hazardBandGeo.dispose();

  // 3. Weatherproof Rubber Gasket Seal
  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 1.14, 0],
    [L.rDome * 1.18, L.gasketH * 0.45],
    [L.rDome * 1.15, L.gasketH],
    [0, L.gasketH]
  ], lodSeg(24, 14), null, 45);
  const gasketMesh = markNamedPart(makeMesh('siren_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.gasketY0, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 4. Front Recessed Control/Warning Plate + 256x128 Hazard Stencil Decal + Status LED
  const panelW = 0.145 * S;
  const panelH = 0.088 * S;
  const panelD = 0.036 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const panelMesh = markNamedPart(makeMesh('siren_front_panel', panelGeo, matHardware));
  panelMesh.position.set(0, L.housingY0 + L.housingH * 0.44, L.rHousing * 0.94 + panelD * 0.32);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const matWarningDecal = makeCanvasDecal('mat_siren_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A822';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillRect(0, h - 24, w, 24);
    ctx2d.fillStyle = '#1D2228';
    for (let x = -24; x < w + 24; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 24);
      ctx2d.lineTo(x - 10, 24);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 24);
      ctx2d.lineTo(x + 14, h - 24);
      ctx2d.lineTo(x + 4, h);
      ctx2d.lineTo(x - 10, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FF3B47';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCKDOWN', w * 0.5, h * 0.46, w - 24);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SEC-04 ALARM', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('siren_warning_plate_decal', panelMesh, matWarningDecal, [panelW * 0.80, panelH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.012 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const ledBezel = makeMesh('siren_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(panelW * 0.42, L.housingY0 + L.housingH * 0.76, L.rHousing * 0.96);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('siren_status_led', ledGeo, matLed, false));
  ledMesh.position.set(panelW * 0.42, L.housingY0 + L.housingH * 0.76, L.rHousing * 0.96 + 0.014 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 5. Rear Armored Conduit Junction Box + Twin Brass Cable Glands (Back 3/4 Detail)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.105 * S, L.rearBoxD, 0.014 * S, 2, smoothVal));
  const rearBox = markNamedPart(makeMesh('siren_rear_junction', rearBoxGeo, matHousing));
  rearBox.position.set(0, L.conduitY, L.rearBoxZ);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.015 * S, 0.018 * S],
    [0.015 * S, 0.030 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const [gi, gx] of [-0.028 * S, 0.028 * S].entries()) {
    const gland = makeMesh(`siren_cable_gland_${gi + 1}`, glandGeo, matBrass);
    gland.rotation.x = -Math.PI * 0.5;
    gland.position.set(gx, L.conduitY, L.rearBoxZ - L.rearBoxD * 0.42);
    animGroup.add(gland);
  }
  glandGeo.dispose();

  const cablePts = [
    [-0.028 * S, L.conduitY, L.rearBoxZ - L.rearBoxD * 0.76],
    [-0.028 * S, L.conduitY - 0.025 * S, L.rearBoxZ - L.rearBoxD * 0.92],
    [-0.028 * S, L.plinthH + 0.016 * S, L.rearBoxZ - L.rearBoxD * 0.45],
    [-0.028 * S, L.plinthH * 0.55, -(L.rPlinth * 0.65)]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0095 * S, lodSeg(12, 8), 8, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('siren_armored_cable', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 6. Rotary Beacon Core (rotor_pivot -> turntable, parabolic reflector, core_pivot -> bulb)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'beacon_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 72, spinAxis: 'y' }
  }));

  const turntableGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 0.78, 0],
    [L.rDome * 0.78, 0.018 * S],
    [L.rDome * 0.66, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(18, 12));
  const turntable = markNamedPart(makeMesh('rotor_turntable', turntableGeo, matHardware));
  rotorPivot.add(turntable);
  turntableGeo.dispose();

  const reflectorH = L.domeH * 0.58;
  const reflectorW = L.rDome * 1.18;
  const reflectorGeo = bakeConvexEdgeHighlight(makeCurvedPatch(reflectorW, reflectorH, 0.012 * S, 0.42, 0.24, {
    segX: 12,
    segY: 8,
    oval: 0.35
  }));
  const reflector = markNamedPart(makeMesh('rotor_parabolic_reflector', reflectorGeo, matHardware));
  reflector.position.set(0, L.bulbLocalY + 0.006 * S, -L.rDome * 0.22);
  reflector.rotation.y = Math.PI;
  rotorPivot.add(reflector);
  reflectorGeo.dispose();

  const reflectorSupport = makeStrutBetween(
    'rotor_reflector_strut',
    [0, 0.016 * S, -L.rDome * 0.38],
    [0, L.bulbLocalY, -L.rDome * 0.30],
    0.011 * S,
    matBrass,
    { embed: 0.010 * S, parent: rotorPivot }
  );
  markNamedPart(reflectorSupport);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.bulbLocalY, 0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bulbSocketGeo = makeLatheProfile([
    [0, -L.bulbLocalY + 0.018 * S],
    [0.024 * S, -L.bulbLocalY + 0.018 * S],
    [0.022 * S, -0.024 * S],
    [0.026 * S, -0.018 * S],
    [0, -0.018 * S]
  ], 12);
  const bulbSocket = makeMesh('rotor_bulb_socket', bulbSocketGeo, matBrass);
  corePivot.add(bulbSocket);
  bulbSocketGeo.dispose();

  const rBulb = 0.032 * S;
  const bulbGeo = makeLatheProfile([
    [0, -0.022 * S],
    [rBulb * 0.65, -0.016 * S],
    [rBulb, 0.004 * S],
    [rBulb * 0.96, 0.032 * S],
    [rBulb * 0.62, 0.056 * S],
    [0, 0.064 * S]
  ], lodSeg(16, 10));
  const bulbMesh = markNamedPart(makeMesh('rotor_halogen_bulb', bulbGeo, matBulbCore, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 7. Outer Fresnel-Ribbed Translucent Glass Dome
  const domeProfile = [
    [0, 0],
    [L.rDome * 1.02, 0],
    [L.rDome * 1.02, L.domeH * 0.08]
  ];
  const fresnelBands = 4;
  const bandStartY = L.domeH * 0.10;
  const bandEndY = L.domeH * 0.64;
  for (let i = 0; i < fresnelBands; i++) {
    const t0 = i / fresnelBands;
    const t1 = (i + 0.5) / fresnelBands;
    const t2 = (i + 1) / fresnelBands;
    const y0 = bandStartY + (bandEndY - bandStartY) * t0;
    const y1 = bandStartY + (bandEndY - bandStartY) * t1;
    const y2 = bandStartY + (bandEndY - bandStartY) * t2;
    const taper = 1.0 - t0 * 0.05;
    domeProfile.push([L.rDome * taper * 0.97, y0]);
    domeProfile.push([L.rDome * taper * 1.015, y1]);
    domeProfile.push([L.rDome * (1.0 - t2 * 0.05) * 0.975, y2]);
  }
  const capSegs = 6;
  const capStartR = L.rDome * 0.94;
  const capBaseY = bandEndY;
  const capH = L.domeH - capBaseY;
  for (let i = 1; i <= capSegs; i++) {
    const ang = (i / capSegs) * (Math.PI * 0.5);
    const rx = Math.max(0, Math.cos(ang) * capStartR);
    const ry = capBaseY + Math.sin(ang) * capH;
    domeProfile.push([i === capSegs ? 0 : rx, ry]);
  }
  const domeGeo = makeLatheProfile(domeProfile, lodSeg(28, 16), null, 50);
  const domeMesh = markNamedPart(makeMesh('siren_glass_dome', domeGeo, matGlassDome, false));
  domeMesh.position.set(0, L.domeY0, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 8. Optional Heavy Protective Wire Guard Cage (Structure Toggle #1)
  if (hasGuardCage) {
    const lowerRingGeo = new THREE.TorusGeometry(L.rCage, 0.0095 * S, 8, lodSeg(24, 14));
    const lowerRing = markNamedPart(makeMesh('siren_cage_lower_ring', lowerRingGeo, matHardware));
    lowerRing.rotation.x = Math.PI * 0.5;
    lowerRing.position.set(0, L.domeY0 + 0.018 * S, 0);
    animGroup.add(lowerRing);
    lowerRingGeo.dispose();

    const midRingGeo = new THREE.TorusGeometry(L.rCage * 0.97, 0.008 * S, 8, lodSeg(24, 14));
    const midRing = makeMesh('siren_cage_mid_ring', midRingGeo, matHardware);
    midRing.rotation.x = Math.PI * 0.5;
    midRing.position.set(0, L.domeY0 + L.domeH * 0.52, 0);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.048 * S, 0.012 * S],
      [0.036 * S, 0.022 * S],
      [0.016 * S, 0.028 * S],
      [0, 0.028 * S]
    ], lodSeg(16, 10)));
    const crownCap = markNamedPart(makeMesh('siren_cage_crown_cap', crownCapGeo, matHousing));
    crownCap.position.set(0, L.cageTopY - 0.006 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rCage * 0.96), L.gasketY0 + L.gasketH * 0.4, sa * (L.rCage * 0.96)],
        [ca * L.rCage, L.domeY0 + L.domeH * 0.28, sa * L.rCage],
        [ca * (L.rCage * 0.97), L.domeY0 + L.domeH * 0.58, sa * (L.rCage * 0.97)],
        [ca * (L.rCage * 0.78), L.domeY0 + L.domeH * 0.88, sa * (L.rCage * 0.78)],
        [ca * (0.034 * S), L.cageTopY + 0.006 * S, sa * (0.034 * S)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0085 * S, lodSeg(14, 10), 8, { capEnds: true });
      const rib = makeMesh(`siren_cage_rib_${i + 1}`, ribGeo, matHardware);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  }

  // 9. Optional Side-Mounted Acoustic Klaxon / Siren Horn (Structure Toggle #2 + Hero Asymmetry)
  if (hasSirenHorn) {
    const hornAnchorX = L.rHousing * 0.92;
    const hornAnchorY = L.housingY0 + L.housingH * 0.56;

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.058 * S, 0.009 * S, 2, smoothVal));
    const bracket = markNamedPart(makeMesh('siren_horn_bracket', bracketGeo, matHousing));
    bracket.position.set(hornAnchorX + 0.018 * S, hornAnchorY, 0);
    animGroup.add(bracket);
    bracketGeo.dispose();

    makeStrutBetween(
      'siren_horn_gusset',
      [L.rHousing * 0.86, L.plinthH + 0.006 * S, 0],
      [hornAnchorX + 0.036 * S, hornAnchorY - 0.012 * S, 0],
      0.012 * S,
      matHardware,
      { embed: 0.012 * S, parent: animGroup }
    );

    const hornGroup = new THREE.Group();
    hornGroup.name = 'siren_horn_assembly';
    hornGroup.position.set(hornAnchorX + 0.045 * S, hornAnchorY + 0.012 * S, 0.008 * S);
    hornGroup.rotation.set(0, -0.22, 0.14);
    animGroup.add(hornGroup);

    const hornLen = 0.155 * S;
    const rHornMouth = 0.068 * S;
    const hornBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S],
      [0.032 * S, -0.024 * S],
      [0.035 * S, 0.012 * S],
      [0.022 * S, 0.036 * S],
      [0.030 * S, 0.072 * S],
      [0.048 * S, 0.115 * S],
      [rHornMouth, hornLen - 0.008 * S],
      [rHornMouth * 1.04, hornLen],
      [rHornMouth * 0.90, hornLen],
      [0.020 * S, 0.055 * S],
      [0, 0.048 * S]
    ], lodSeg(20, 12), null, 40));
    const hornBell = markNamedPart(makeMesh('siren_klaxon_horn', hornBellGeo, matHazard));
    hornBell.rotation.z = -Math.PI * 0.5;
    hornGroup.add(hornBell);
    hornBellGeo.dispose();

    const driverCapGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.020 * S, 0.024 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const driverCap = makeMesh('siren_horn_driver', driverCapGeo, matBrass);
    driverCap.rotation.z = -Math.PI * 0.5;
    driverCap.position.set(0.068 * S, 0, 0);
    hornGroup.add(driverCap);
    driverCapGeo.dispose();

    const mouthRingGeo = new THREE.TorusGeometry(rHornMouth * 0.96, 0.0065 * S, 8, lodSeg(18, 12));
    const mouthRing = makeMesh('siren_horn_rim', mouthRingGeo, matHardware);
    mouthRing.rotation.y = Math.PI * 0.5;
    mouthRing.position.set(hornLen, 0, 0);
    hornGroup.add(mouthRing);
    mouthRingGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('vfx_origin', rotorPivot, [0, L.bulbLocalY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('port_a', animGroup, [0, L.conduitY, -L.rearPortZ], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_siren_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.housingH) * 0.5, 0],
    halfExtents: [L.rPlinth, (L.plinthH + L.housingH) * 0.5, L.rPlinth],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_siren_dome',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.domeY0 + L.domeH * 0.5, 0],
    radius: hasGuardCage ? L.rCage : L.rDome,
    height: L.domeH,
    axis: 'y',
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