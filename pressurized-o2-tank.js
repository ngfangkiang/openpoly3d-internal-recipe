// Asset: pressurized_o2_tank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Pressurized O2 cylinder with sculpted ogive dome, rubber shock boot, machined brass regulator,
// analog pressure gauge, articulated purge lever & handwheel, optional roll-cage + transfer hose.

export const meta = {
  id: 'pressurized_o2_tank',
  name: 'Pressurized O2 Tank',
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
  affordances: ['placeable_floor', 'interactive_valve', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['oxygen', 'o2', 'tank', 'pressurized', 'cylinder', 'industrial', 'hazard', 'medical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    pipe_outlet: 'Front brass regulator outlet port for hoses, manifolds, or gas jet VFX',
    top_stack: 'Upper cage crown or valve top anchor for status signifiers or beacons',
    vfx_exhaust: 'Side pressure-relief nozzle for venting oxygen mist or sparks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'medical_white',
      options: ['medical_white', 'industrial_teal', 'orbital_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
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
      label: 'Medical O2 Cylinder',
      values: { colorway: 'medical_white', accentColor: '', tankHeight: 1.22, hasProtectiveCage: true, valveOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Bottle',
      values: { colorway: 'industrial_teal', accentColor: '', tankHeight: 0.85, hasProtectiveCage: false, valveOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Orbital Reserve',
      values: { colorway: 'orbital_amber', accentColor: '', tankHeight: 1.50, hasProtectiveCage: true, valveOpen: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Venting Cryo-O2',
      values: { colorway: 'industrial_teal', accentColor: '#00E5FF', tankHeight: 1.25, hasProtectiveCage: true, valveOpen: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncaged Reserve Tank',
      values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', tankHeight: 1.05, hasProtectiveCage: false, valveOpen: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hazard_pressure_manifold',
    'industrial_gas_rack',
    'emergency_oxygen_mask',
    'corrugated_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['medical_white', 'industrial_teal', 'orbital_amber'], 'medical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.85, 1.55, 1.22);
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
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    medical_white:   { body: '#EBF0F5', shoulder: '#2D936C', valve: '#C93B4B', rubber: '#2A3038', brass: '#D4A24C', steel: '#B4C0CC', led: '#00E5FF' },
    industrial_teal: { body: '#2E7D87', shoulder: '#E6B84C', valve: '#D9483B', rubber: '#242930', brass: '#D4A24C', steel: '#9AA6B4', led: '#3FB950' },
    orbital_amber:   { body: '#D98C2B', shoulder: '#3A424E', valve: '#E0463A', rubber: '#25282E', brass: '#DFB056', steel: '#BCC7D4', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.medical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rTank = 0.165 * S;
  const rNeck = 0.044 * S;
  const rBoot = rTank + 0.017 * S;
  const bootH = (hasProtectiveCage ? 0.125 : 0.075) * S;
  const cylBodyH = tankHeight * 0.64 * S;
  const shoulderH = 0.175 * S;
  const neckH = 0.064 * S;
  const yTankBot = 0.022 * S;
  const yShoulderStart = yTankBot + cylBodyH;
  const yNeckStart = yShoulderStart + shoulderH;
  const yNeckTop = yNeckStart + neckH;
  const regW = 0.092 * S;
  const regH = 0.096 * S;
  const regD = 0.092 * S;
  const yRegCenter = yNeckTop + regH * 0.44;
  const yWheel = yRegCenter + regH * 0.5 + 0.056 * S;
  const rWheel = 0.078 * S;
  const rGauge = 0.046 * S;
  const yCageTop = yWheel + 0.072 * S;

  const L = strictLayout({
    S, rTank, rNeck, rBoot, bootH, cylBodyH, shoulderH, neckH,
    yTankBot, yShoulderStart, yNeckStart, yNeckTop,
    regW, regH, regD, yRegCenter, yWheel, rWheel, rGauge, yCageTop
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_tank_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.40,
    metalness: 0.14,
    hdrMetalness: 0.30,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.18,
    weathering: 'subtle'
  });
  const matShoulder = makeMat('mat_tank_shoulder', 'secondary_trim', {
    color: pal.shoulder,
    roughness: 0.44,
    metalness: 0.12,
    hdrMetalness: 0.25,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.28
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matValve = makeMat('mat_valve_accent', 'cloth_accent', {
    color: pal.valve,
    roughness: 0.36,
    metalness: 0.20,
    hdrMetalness: 0.42
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : (0.24 + valveOpen * 0.28),
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24 + valveOpen * 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.medical_white;
    const gHex = rHex(applied.accentColor, p.led);
    const vOpen = clamp(applied.valveOpen, 0, 1, 0);
    if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.body);
    if (matByName.mat_tank_shoulder) matByName.mat_tank_shoulder.color.set(p.shoulder);
    if (matByName.mat_tank_rubber) matByName.mat_tank_rubber.color.set(p.rubber);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
    if (matByName.mat_valve_accent) matByName.mat_valve_accent.color.set(p.valve);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_status_led, gHex, 0.24 + vOpen * 0.28);
      setNightEmissive(matByName.mat_status_led, gHex, 1.45);
    }
  });

  // 1. Primary Tank Cylinder & Sculpted Ogive Dome (Watertight Lathe)
  const radSeg = lodSeg(28, 16);
  const tankProfile = [
    [0, 0],
    [L.rTank * 0.86, 0],
    [L.rTank * 0.96, 0.018 * S],
    [L.rTank, 0.045 * S],
    [L.rTank, L.cylBodyH],
    [L.rTank * 0.985, L.cylBodyH + L.shoulderH * 0.16],
    [L.rTank * 0.92, L.cylBodyH + L.shoulderH * 0.36],
    [L.rTank * 0.78, L.cylBodyH + L.shoulderH * 0.58],
    [L.rTank * 0.56, L.cylBodyH + L.shoulderH * 0.78],
    [L.rNeck * 1.38, L.cylBodyH + L.shoulderH * 0.92],
    [L.rNeck * 1.12, L.cylBodyH + L.shoulderH],
    [0, L.cylBodyH + L.shoulderH]
  ];
  const tankGeo = makeLatheProfile(tankProfile, radSeg, null, 38);
  const tankMesh = markNamedPart(makeMesh('tank_cylinder_body', tankGeo, matBody));
  tankMesh.position.set(0, L.yTankBot, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Contrasting O2 Identification Shoulder Band (Stepped +6.5mm Proud)
  const rBand = L.rTank + 0.0065 * S;
  const bandH = 0.095 * S;
  const bandProfile = [
    [L.rTank - 0.004 * S, 0],
    [rBand, 0.008 * S],
    [rBand, bandH - 0.008 * S],
    [L.rTank * 0.985 + 0.005 * S, bandH + 0.018 * S],
    [L.rTank * 0.95, bandH + 0.022 * S],
    [L.rTank - 0.004 * S, bandH * 0.5],
    [L.rTank - 0.004 * S, 0]
  ];
  const bandGeo = makeLatheProfile(bandProfile, radSeg, null, 36);
  const bandMesh = markNamedPart(makeMesh('tank_shoulder_band', bandGeo, matShoulder));
  bandMesh.position.set(0, L.yShoulderStart - bandH + 0.008 * S, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // 2. Heavy Rubber Shock-Boot & Anti-Roll Floor Ribs
  const bootProfile = [
    [0, 0],
    [L.rBoot * 0.96, 0],
    [L.rBoot * 1.03, 0.014 * S],
    [L.rBoot * 1.02, L.bootH * 0.65],
    [L.rBoot * 0.97, L.bootH * 0.92],
    [L.rTank - 0.003 * S, L.bootH],
    [L.rTank - 0.003 * S, 0.012 * S],
    [0, 0.012 * S]
  ];
  const bootGeo = makeLatheProfile(bootProfile, radSeg, null, 36);
  const bootMesh = markNamedPart(makeMesh('tank_base_boot', bootGeo, matRubber));
  bootMesh.position.set(0, 0, 0);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const ribGeo = makeRoundedBox(0.036 * S, L.bootH * 0.78, 0.028 * S, 0.008 * S, 1, smoothVal);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rib = makeMesh(`boot_bumper_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(Math.sin(ang) * (L.rBoot - 0.002 * S), L.bootH * 0.44, Math.cos(ang) * (L.rBoot - 0.002 * S));
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Twin Rubber Bumper Rings & Rear Industrial Clamp Spine (Back-3/4 Polish)
  const ringGeo = new THREE.TorusGeometry(L.rTank + 0.007 * S, 0.013 * S, 10, radSeg);
  const yRingLower = L.yTankBot + L.cylBodyH * 0.28;
  const yRingUpper = L.yTankBot + L.cylBodyH * 0.76;
  for (const [rName, ry] of [['tank_bumper_lower', yRingLower], ['tank_bumper_upper', yRingUpper]]) {
    const ring = markNamedPart(makeMesh(rName, ringGeo, matRubber));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const spineH = (yRingUpper - yRingLower) + 0.09 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, spineH, 0.026 * S, 0.007 * S, 1, smoothVal));
  const rearSpine = markNamedPart(makeMesh('tank_rear_spine', spineGeo, matSteel));
  rearSpine.position.set(0, (yRingLower + yRingUpper) * 0.5, -(L.rTank + 0.011 * S));
  animGroup.add(rearSpine);
  spineGeo.dispose();

  const clampBandGeo = new THREE.TorusGeometry(L.rTank + 0.004 * S, 0.0075 * S, 8, radSeg);
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
  for (const [cIdx, cy] of [[1, yRingLower + 0.032 * S], [2, yRingUpper - 0.032 * S]]) {
    const cBand = makeMesh(`tank_steel_clamp_${cIdx}`, clampBandGeo, matSteel);
    cBand.rotation.x = Math.PI / 2;
    cBand.position.set(0, cy, 0);
    animGroup.add(cBand);

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`clamp_bolt_${cIdx}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(sx * 0.022 * S, cy, -(L.rTank + 0.024 * S));
      animGroup.add(bolt);
    }
  }
  clampBandGeo.dispose();

  // 4. Threaded Brass Neck Collar & Hex Union Nut
  const neckProfile = [
    [0, -0.015 * S],
    [L.rNeck * 1.18, -0.015 * S],
    [L.rNeck * 1.18, 0.016 * S],
    [L.rNeck * 0.94, 0.022 * S],
    [L.rNeck * 0.94, L.neckH - 0.010 * S],
    [L.rNeck * 1.08, L.neckH],
    [0, L.neckH]
  ];
  const neckGeo = makeLatheProfile(neckProfile, 16, null, 34);
  const neckMesh = markNamedPart(makeMesh('tank_neck_collar', neckGeo, matSteel));
  neckMesh.position.set(0, L.yNeckStart, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    hexPts.push([Math.cos(a) * L.rNeck * 1.24, Math.sin(a) * L.rNeck * 1.24]);
  }
  const hexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.028 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
  const hexNut = markNamedPart(makeMesh('tank_neck_hex_nut', hexGeo, matBrass));
  hexNut.position.set(0, L.yNeckStart + L.neckH * 0.62, 0);
  animGroup.add(hexNut);
  hexGeo.dispose();

  // 5. Machined Brass Regulator Manifold Block & Outlet Port
  const regGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.regW, L.regH, L.regD, 0.016 * S, 2, smoothVal));
  const regMesh = markNamedPart(makeMesh('regulator_manifold', regGeo, matBrass));
  regMesh.position.set(0, L.yRegCenter, 0);
  animGroup.add(regMesh);
  regGeo.dispose();

  const rNozzle = 0.022 * S;
  const nozzleLen = 0.068 * S;
  const nozzleProfile = [
    [0, 0],
    [rNozzle * 1.25, 0],
    [rNozzle * 1.25, 0.016 * S],
    [rNozzle * 0.92, 0.020 * S],
    [rNozzle * 0.92, nozzleLen - 0.016 * S],
    [rNozzle * 1.16, nozzleLen - 0.014 * S],
    [rNozzle * 1.16, nozzleLen],
    [rNozzle * 0.65, nozzleLen],
    [0, nozzleLen - 0.008 * S]
  ];
  const nozzleGeo = makeLatheProfile(nozzleProfile, 14, null, 34);
  const outletMesh = markNamedPart(makeMesh('regulator_outlet_port', nozzleGeo, matBrass));
  outletMesh.rotation.x = Math.PI / 2;
  outletMesh.position.set(0, L.yRegCenter - 0.006 * S, L.regD * 0.42);
  animGroup.add(outletMesh);
  nozzleGeo.dispose();

  // 6. Left-Side (+X) Analog Pressure Gauge with Circular Dial Decal & Clear Lens
  const gaugePos = [L.regW * 0.5 + 0.048 * S, L.yRegCenter + 0.008 * S, 0.028 * S];
  makeStrutBetween('gauge_brass_stem', [L.regW * 0.36, L.yRegCenter + 0.006 * S, 0.006 * S], gaugePos, 0.013 * S, matBrass, {
    embed: 0.012 * S, radialSeg: 10, parent: animGroup
  });

  const gaugeGroup = new THREE.Group();
  gaugeGroup.name = 'pressure_gauge_assembly';
  gaugeGroup.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
  gaugeGroup.rotation.y = 0.32;
  animGroup.add(gaugeGroup);

  const gaugeBodyProfile = [
    [0, -0.018 * S],
    [L.rGauge * 0.94, -0.018 * S],
    [L.rGauge * 1.04, -0.008 * S],
    [L.rGauge * 1.04, 0.012 * S],
    [L.rGauge * 0.96, 0.016 * S],
    [0, 0.016 * S]
  ];
  const gaugeBodyGeo = makeLatheProfile(gaugeBodyProfile, 20, null, 34);
  const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_housing', gaugeBodyGeo, matSteel));
  gaugeMesh.rotation.x = Math.PI / 2;
  gaugeGroup.add(gaugeMesh);
  gaugeBodyGeo.dispose();

  const gaugeBezel = makeMesh('pressure_gauge_bezel', new THREE.TorusGeometry(L.rGauge * 0.96, 0.0065 * S, 8, 20), matBrass);
  gaugeBezel.position.set(0, 0, 0.015 * S);
  gaugeGroup.add(gaugeBezel);

  const matGaugeDial = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F4EA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Pressure zones: Green safe, Amber mid, Red high
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#2D936C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.80, Math.PI * 0.78, Math.PI * 1.55);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.80, Math.PI * 1.55, Math.PI * 1.92);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.80, Math.PI * 1.92, Math.PI * 2.22);
    ctx2d.stroke();

    // Tick marks
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2', cx, cy - 22, w * 0.55);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('2200 PSI', cx, cy + 56, w * 0.68);

    // Needle pointing to active pressure
    const needleAng = Math.PI * 1.78;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleAng) * 16, cy - Math.sin(needleAng) * 16);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.72, cy + Math.sin(needleAng) * rad * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2A3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('pressure_gauge_face', gaugeMesh, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: gaugeGroup
  });

  const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.90, L.rGauge * 0.90, 0.004 * S, 18);
  const gaugeLens = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
  gaugeLens.rotation.x = Math.PI / 2;
  gaugeLens.position.set(0, 0, 0.020 * S);
  gaugeGroup.add(gaugeLens);
  lensGeo.dispose();

  // 7. Right-Side (-X) Pressure Relief Burst Valve & Telemetry LED Pod
  const reliefTip = [-(L.regW * 0.5 + 0.056 * S), L.yRegCenter - 0.004 * S, 0];
  makeStrutBetween('relief_valve_stem', [-L.regW * 0.36, L.yRegCenter - 0.004 * S, 0], reliefTip, [0.015 * S, 0.012 * S], matBrass, {
    embed: 0.010 * S, radialSeg: 10, parent: animGroup
  });
  const reliefCapGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.036 * S, 0.007 * S, 1, smoothVal);
  const reliefPod = markNamedPart(makeMesh('relief_telemetry_pod', reliefCapGeo, matSteel));
  reliefPod.position.set(reliefTip[0] + 0.012 * S, reliefTip[1], reliefTip[2]);
  animGroup.add(reliefPod);
  reliefCapGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 16);
  const statusLed = markNamedPart(makeMesh('pressure_status_led', ledRingGeo, matLed, false));
  statusLed.rotation.y = Math.PI / 2;
  statusLed.position.set(reliefTip[0] - 0.002 * S, reliefTip[1], reliefTip[2]);
  animGroup.add(statusLed);
  ledRingGeo.dispose();

  // 8. Articulated Quick-Release Purge Lever (Zeroed Rest Pose + makeOffsetGroup)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.yRegCenter + 0.026 * S, L.regD * 0.44], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-valveOpen * 0.85, 0, 0] });

  const leverClevisGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, smoothVal);
  const leverClevis = makeMesh('purge_lever_clevis', leverClevisGeo, matSteel);
  leverClevis.position.set(0, 0, 0.008 * S);
  leverOffset.add(leverClevis);
  leverClevisGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, smoothVal));
  const leverArm = markNamedPart(makeMesh('purge_lever_arm', leverArmGeo, matValve));
  leverArm.position.set(0, 0.004 * S, 0.044 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnob = makeMesh('purge_lever_knob', new THREE.SphereGeometry(0.016 * S, 10, 8), matValve);
  leverKnob.position.set(0, 0.005 * S, 0.082 * S);
  leverOffset.add(leverKnob);

  // 9. Articulated Top Handwheel Valve (Zeroed Rest Pose + Centered Spin)
  makeStrutBetween('valve_spindle_stem', [0, L.yRegCenter + L.regH * 0.35, 0], [0, L.yWheel, 0], 0.014 * S, matBrass, {
    embed: 0.010 * S, radialSeg: 10, parent: animGroup
  });

  const valveWheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.yWheel, 0], {
    role: 'valve_handwheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: valveOpen
  }));
  const wheelOffset = makeOffsetGroup(valveWheelPivot, 'valve_wheel_offset', { rot: [0, valveOpen * Math.PI * 1.5, 0] });

  const hubGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.024 * S, 12);
  const wheelHub = makeMesh('valve_wheel_hub', hubGeo, matBrass);
  wheelOffset.add(wheelHub);
  hubGeo.dispose();

  const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', new THREE.TorusGeometry(L.rWheel, 0.012 * S, 10, 22), matValve));
  wheelRim.rotation.x = Math.PI / 2;
  wheelOffset.add(wheelRim);

  const lobeGeo = new THREE.SphereGeometry(0.0145 * S, 8, 6);
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    const tipX = Math.cos(a) * L.rWheel;
    const tipZ = Math.sin(a) * L.rWheel;
    makeStrutBetween(`valve_spoke_${i + 1}`, [0, 0, 0], [tipX, 0, tipZ], 0.0075 * S, matValve, {
      embed: 0.006 * S, radialSeg: 6, parent: wheelOffset
    });
    const lobe = makeMesh(`valve_grip_lobe_${i + 1}`, lobeGeo, matValve);
    lobe.position.set(tipX * 1.03, 0, tipZ * 1.03);
    wheelOffset.add(lobe);
  }
  lobeGeo.dispose();

  // 10. Optional Protective Steel Roll-Cage & Side Transfer Hose (hasProtectiveCage Structure Knob)
  if (hasProtectiveCage) {
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, smoothVal));
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const baseX = sx * (L.rTank * 0.72);
      const baseY = L.yShoulderStart + L.shoulderH * 0.56;

      const flange = makeMesh(`cage_mount_flange_${sTag}`, flangeGeo, matSteel);
      flange.position.set(baseX, baseY, 0);
      flange.rotation.z = -sx * 0.52;
      animGroup.add(flange);

      const archPts = [
        [baseX, baseY - 0.012 * S, 0],
        [sx * (L.rTank * 0.94), L.yNeckTop + 0.020 * S, 0],
        [sx * (L.rTank * 0.92), L.yWheel + 0.024 * S, 0],
        [sx * (L.rTank * 0.56), L.yCageTop, 0],
        [sx * 0.042 * S, L.yCageTop, 0]
      ];
      const archGeo = makeTaperedTube(archPts, 0.015 * S, 18, 10, { capEnds: true });
      const archMesh = markNamedPart(makeMesh(`cage_guard_arch_${sTag}`, archGeo, matSteel));
      animGroup.add(archMesh);
      archGeo.dispose();
    }
    flangeGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.046 * S, 0.009 * S, 1, smoothVal));
    const cageBridge = markNamedPart(makeMesh('cage_top_bridge', bridgeGeo, matRubber));
    cageBridge.position.set(0, L.yCageTop, 0);
    animGroup.add(cageBridge);
    bridgeGeo.dispose();

    // Rear diagonal cage brace for structural triangulation
    makeStrutBetween('cage_rear_brace', [0, L.yShoulderStart + L.shoulderH * 0.56, -L.rTank * 0.70], [0, L.yCageTop - 0.006 * S, -0.012 * S], 0.012 * S, matSteel, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });

    // Side flexible transfer hose curving from rear regulator port to lower side holster clip
    const hosePts = [
      [0, L.yRegCenter - 0.005 * S, -L.regD * 0.42],
      [-0.085 * S, L.yRegCenter - 0.020 * S, -0.105 * S],
      [-(L.rTank + 0.036 * S), L.yShoulderStart + 0.04 * S, -0.065 * S],
      [-(L.rTank + 0.040 * S), yRingUpper, -0.022 * S],
      [-(L.rTank + 0.036 * S), (yRingUpper + yRingLower) * 0.5, 0.016 * S],
      [-(L.rTank + 0.026 * S), yRingLower + 0.032 * S, 0.005 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0115 * S, 24, 8, { capEnds: true });
    const hoseMesh = markNamedPart(makeMesh('transfer_hose_line', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.040 * S, 0.008 * S, 1, smoothVal));
    const holsterClip = makeMesh('hose_holster_clip', holsterGeo, matBrass);
    holsterClip.position.set(-(L.rTank + 0.018 * S), yRingLower + 0.032 * S, 0.004 * S);
    animGroup.add(holsterClip);
    holsterGeo.dispose();
  }

  // Collar rivets around top of shoulder band
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const b = makeMesh(`shoulder_rivet_${i + 1}`, boltGeo, matSteel);
    b.position.set(Math.sin(a) * (rBand - 0.002 * S), L.yShoulderStart - 0.024 * S, Math.cos(a) * (rBand - 0.002 * S));
    b.rotation.set(Math.PI / 2, 0, -a);
    animGroup.add(b);
  }
  boltGeo.dispose();

  // 11. Front O2 Identification Stencil & Rear Hydrostatic Spec Plate Decals
  const matFrontLabel = makeCanvasDecal('mat_o2_front_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    // Crisp semi-opaque technical placard
    ctx2d.fillStyle = '#1B242E';
    ctx2d.fillRect(10, 12, w - 20, h - 24);
    ctx2d.strokeStyle = '#2D936C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 20, w - 36, h - 40);

    // Top O2 header bar
    ctx2d.fillStyle = '#2D936C';
    ctx2d.fillRect(22, 24, w - 44, 72);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OXYGEN', w * 0.5, 74, w - 64);

    // Large O2 symbol
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.fillText('O₂', w * 0.5, 224, w - 56);

    // Yellow oxidizer diamond icon
    const dx = w * 0.5;
    const dy = 318;
    const dr = 50;
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - dr);
    ctx2d.lineTo(dx + dr, dy);
    ctx2d.lineTo(dx, dy + dr);
    ctx2d.lineTo(dx - dr, dy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#1B242E';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    ctx2d.fillStyle = '#1B242E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('5.1', dx, dy + 10, dr * 1.4);

    // Spec footer
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRESSURIZED GAS', w * 0.5, 420, w - 56);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('UN 1072 · 2200 PSI', w * 0.5, 458, w - 56);
  }, { width: 256, height: 512, roughness: 0.42, metalness: 0.08 });

  const labelH = Math.min(L.cylBodyH * 0.42, 0.34 * S);
  const labelW = labelH * 0.52;
  const labelCenterY = (yRingLower + yRingUpper) * 0.5;
  const tankMidY = L.yTankBot + (L.cylBodyH + L.shoulderH) * 0.5;
  mountSurfaceDecal('tank_front_o2_label', tankMesh, matFrontLabel, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, labelCenterY - tankMidY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_o2_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B4C0CC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYDRO TEST OK', w * 0.5, 36, w - 24);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LOT #O2-8842', w * 0.5, 68, w - 24);
    // Barcode lines
    ctx2d.fillStyle = '#EEF3F8';
    for (let x = 26; x < w - 26; x += 10) {
      ctx2d.fillRect(x, 82, (x % 20 === 0 ? 5 : 2), 28);
    }
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('tank_rear_spec_plate', rearSpine, matRearSpec, [0.048 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 12. Hardware Interface Sockets & Analytical Colliders
  addSocket('pipe_outlet', animGroup, [0, L.yRegCenter - 0.006 * S, L.regD * 0.42 + nozzleLen], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('top_stack', animGroup, [0, hasProtectiveCage ? (L.yCageTop + 0.016 * S) : (L.yWheel + 0.018 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('vfx_exhaust', animGroup, [reliefTip[0] - 0.010 * S, reliefTip[1], reliefTip[2]], [0, -Math.PI / 2, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });

  addCollider({
    name: 'col_tank_cylinder',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.yNeckStart) * 0.5, 0],
    radius: L.rBoot,
    height: L.yNeckStart,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_regulator_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.yNeckStart + (hasProtectiveCage ? L.yCageTop : L.yWheel + 0.02 * S)) * 0.5, 0],
    halfExtents: [
      hasProtectiveCage ? L.rTank * 0.96 : L.rTank * 0.65,
      ((hasProtectiveCage ? L.yCageTop : L.yWheel + 0.02 * S) - L.yNeckStart) * 0.5 + 0.015 * S,
      L.rTank * 0.62
    ],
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