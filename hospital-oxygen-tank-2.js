// Asset: hospital_oxygen_tank | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical medical oxygen cylinder with brass regulator, backlit gauge, optional bubble humidifier & rolling trolley.
// Rig: static_diorama (zeroed valve_wheel_pivot + cart wheel_*_pivot) | Align: bottom-only

export const meta = {
  id: 'hospital_oxygen_tank',
  name: 'Hospital Oxygen Tank',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'medical_equipment', 'interactable_valve', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'oxygen', 'tank', 'cylinder', 'healthcare', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pipe_port: 'Barbed oxygen outlet nozzle on regulator or humidifier for medical tubing',
    mask_hook: 'Side hook for hanging an oxygen mask or nasal cannula',
    top_stack: 'Top valve handwheel center for floating status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'medical_green',
      options: ['medical_green', 'iso_white_blue', 'emergency_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.78,
      max: 1.30,
      step: 0.05
    },
    hasRollingCart: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHumidifier: {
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
      label: 'Standard Ward Oxygen Caddy',
      values: { colorway: 'medical_green', accentColor: '', tankHeight: 1.05, hasRollingCart: true, hasHumidifier: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Portable E-Cylinder',
      values: { colorway: 'iso_white_blue', accentColor: '', tankHeight: 0.78, hasRollingCart: false, hasHumidifier: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall ICU Reserve Tank',
      values: { colorway: 'emergency_teal', accentColor: '', tankHeight: 1.30, hasRollingCart: true, hasHumidifier: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Standby',
      values: { colorway: 'medical_green', accentColor: '#00E5FF', tankHeight: 1.05, hasRollingCart: true, hasHumidifier: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bedside Freestanding Humidifier',
      values: { colorway: 'iso_white_blue', accentColor: '#3FB950', tankHeight: 0.95, hasRollingCart: false, hasHumidifier: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'hospital_vital_monitor_cart',
    'hospital_adjustable_bed',
    'hospital_crash_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['medical_green', 'iso_white_blue', 'emergency_teal'], 'medical_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.78, 1.30, 1.05);
  const hasRollingCart = options.hasRollingCart !== undefined ? Boolean(options.hasRollingCart) : true;
  const hasHumidifier = options.hasHumidifier !== undefined ? Boolean(options.hasHumidifier) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasRollingCart, hasHumidifier, nightMode, scale: S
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
    medical_green:  { tank: '#2E8B57', shoulder: '#EDF3F7', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#2F353E', strap: '#2A4E6E', water: '#7AD7F0', glow: '#00E5FF' },
    iso_white_blue: { tank: '#EAF1F6', shoulder: '#2F7FD6', steel: '#B8C4D0', brass: '#C9A452', rubber: '#353D47', strap: '#255B96', water: '#82DDF5', glow: '#3FB950' },
    emergency_teal: { tank: '#1E7E8C', shoulder: '#F4EFE2', steel: '#525C68', brass: '#D8A64A', rubber: '#282D34', strap: '#C93B4B', water: '#74D2E8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.medical_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rTank = 0.118 * S;
  const rWheel = 0.082 * S;
  const tankBaseY = hasRollingCart ? 0.052 * S : 0.0;
  const cylH = tankHeight * S;
  const wallTopY = tankBaseY + cylH * 0.78;
  const domeTopY = tankBaseY + cylH * 0.94;
  const neckTopY = tankBaseY + cylH;
  const valveTopY = neckTopY + 0.125 * S;
  const regY = neckTopY + 0.068 * S;
  const regZ = 0.068 * S;
  const rGauge = 0.046 * S;
  const cartHalfW = rTank + 0.062 * S;
  const cartBackZ = -(rTank + 0.048 * S);
  const handleTopY = Math.max(neckTopY + 0.14 * S, 1.06 * S);

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.45,
    rTank,
    rWheel,
    tankBaseY,
    cylH,
    wallTopY,
    domeTopY,
    neckTopY,
    valveTopY,
    regY,
    regZ,
    rGauge,
    cartHalfW,
    cartBackZ,
    handleTopY,
    hasRollingCart,
    hasHumidifier
  });

  const matTank = makeMat('mat_tank_body', 'primary_surface', {
    color: pal.tank, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.32, hdrClearcoat: 0.45
  });
  const matShoulder = makeMat('mat_tank_shoulder', 'secondary_trim', {
    color: pal.shoulder, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.35
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWheelTire = makeMat('mat_wheel_tire', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matStrap = makeMat('mat_cart_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHose = makeMat('mat_oxygen_hose', 'secondary_trim', {
    color: '#A7E4D8', roughness: 0.42, metalness: 0.02
  });
  const matGlass = makeMat('mat_clinical_glass', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_humidifier_water', 'secondary_trim', {
    color: pal.water, roughness: 0.14, metalness: 0.06
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFrontLabel = makeCanvasDecal('mat_tank_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D6B44';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1D6B44';
    ctx2d.fillRect(10, 10, w - 20, 68);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEDICAL OXYGEN', w * 0.5, 45, w - 44);
    ctx2d.fillStyle = '#1F2A33';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('O2  USP', w * 0.36, 134, w * 0.56);
    ctx2d.fillStyle = '#2E8B57';
    ctx2d.fillRect(w * 0.72, 102, 24, 66);
    ctx2d.fillRect(w * 0.72 - 21, 123, 66, 24);
    ctx2d.fillStyle = '#D97706';
    ctx2d.fillRect(24, 184, w - 48, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OXIDIZER  2000 PSI', w * 0.5, 208, w - 64);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

  const matBackStencil = makeCanvasDecal('mat_tank_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(16, 16, w - 32, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO SMOKING / OIL', w * 0.5, 40, w - 44);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('LOT: MED-2026-O2', w * 0.5, 102, w - 40);
    ctx2d.fillText('HYDRO TEST: OK', w * 0.5, 140, w - 40);
    ctx2d.strokeStyle = '#64748B';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx2d.strokeRect(28 + i * 50, 174, 42, 46);
    }
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04 });

  const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7FBFE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 16;
    ctx2d.strokeStyle = '#DC2626';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F59E0B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.15, Math.PI * 1.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#16A34A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.45, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (0.78 + (i / 8) * 1.44);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI', cx, cy + r * 0.44, r * 0.9);
    const needleAng = Math.PI * 1.78;
    ctx2d.strokeStyle = '#DC2626';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleAng) * r * 0.16, cy - Math.sin(needleAng) * r * 0.16);
    ctx2d.lineTo(cx + Math.cos(needleAng) * r * 0.68, cy + Math.sin(needleAng) * r * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E293B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
    nightEmissive: '#B8F2FF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.medical_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.tank);
    if (matByName.mat_tank_shoulder) matByName.mat_tank_shoulder.color.set(p.shoulder);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
    if (matByName.mat_wheel_tire) matByName.mat_wheel_tire.color.set(p.rubber);
    if (matByName.mat_cart_strap) matByName.mat_cart_strap.color.set(p.strap);
    if (matByName.mat_humidifier_water) matByName.mat_humidifier_water.color.set(p.water);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.55);
    }
    if (matByName.mat_gauge_dial) {
      setDayEmissive(matByName.mat_gauge_dial, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_gauge_dial, gHex, 0.72);
    }
  });

  // 1. PRIMARY MASSING: OXYGEN CYLINDER, FOOT RING, SHOULDER BAND & BUMPER RINGS
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 1.03, 0],
    [L.rTank * 1.06, 0.018 * S],
    [L.rTank * 1.05, 0.042 * S],
    [L.rTank * 0.96, 0.048 * S],
    [0, 0.048 * S]
  ], 20);
  const footRing = markNamedPart(makeMesh('tank_base_ring', footRingGeo, matRubber));
  footRing.position.set(0, L.tankBaseY, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const cylLocalH = L.domeTopY - L.tankBaseY;
  const straightH = L.wallTopY - L.tankBaseY;
  const domeH = cylLocalH - straightH;
  const tankGeo = makeLatheProfile([
    [0, 0.025 * S],
    [L.rTank * 0.96, 0.025 * S],
    [L.rTank, 0.055 * S],
    [L.rTank, straightH],
    [L.rTank * 0.96, straightH + domeH * 0.28],
    [L.rTank * 0.84, straightH + domeH * 0.56],
    [L.rTank * 0.62, straightH + domeH * 0.80],
    [L.rTank * 0.36, straightH + domeH * 0.94],
    [L.rTank * 0.26, cylLocalH],
    [0, cylLocalH]
  ], 24);
  const tankMesh = markNamedPart(makeMesh('tank_cylinder_body', tankGeo, matTank));
  tankMesh.position.set(0, L.tankBaseY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const bandY0 = L.tankBaseY + L.cylH * 0.66;
  const bandY1 = L.wallTopY;
  const bandGeo = makeLatheProfile([
    [L.rTank - 0.002 * S, bandY0],
    [L.rTank + 0.0045 * S, bandY0 + 0.006 * S],
    [L.rTank + 0.0045 * S, bandY1 - 0.006 * S],
    [L.rTank - 0.002 * S, bandY1]
  ], 24);
  const shoulderBand = markNamedPart(makeMesh('tank_shoulder_band', bandGeo, matShoulder));
  animGroup.add(shoulderBand);
  bandGeo.dispose();

  const bumperGeo = new THREE.TorusGeometry(L.rTank + 0.006 * S, 0.011 * S, 8, 22);
  for (const [bTag, by] of [['top', L.tankBaseY + L.cylH * 0.62], ['bot', L.tankBaseY + L.cylH * 0.16]]) {
    const bumper = makeMesh(`tank_bumper_ring_${bTag}`, bumperGeo, matRubber);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(0, by, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, L.domeTopY - 0.012 * S],
    [0.036 * S, L.domeTopY - 0.012 * S],
    [0.042 * S, L.domeTopY + 0.008 * S],
    [0.042 * S, L.neckTopY - 0.006 * S],
    [0.034 * S, L.neckTopY],
    [0, L.neckTopY]
  ], 16);
  const neckCollar = markNamedPart(makeMesh('tank_neck_collar', neckGeo, matSteel));
  animGroup.add(neckCollar);
  neckGeo.dispose();

  mountSurfaceDecal('tank_front_label', tankMesh, matFrontLabel, [0.165 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -L.cylH * 0.03],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('tank_back_stencil', tankMesh, matBackStencil, [0.115 * S, 0.115 * S], {
    face: '-z',
    offsetUV: [0, -L.cylH * 0.04],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. SECONDARY MASSING: POST VALVE, ZEROED HANDWHEEL, REGULATOR MANIFOLD & BACKLIT GAUGE
  const valveStemGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.022 * S],
    [0.022 * S, 0.095 * S],
    [0.016 * S, 0.128 * S],
    [0, 0.128 * S]
  ], 12);
  const valveStem = markNamedPart(makeMesh('valve_stem_body', valveStemGeo, matBrass));
  valveStem.position.set(0, L.neckTopY - 0.008 * S, 0);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.092 * S, 0.010 * S, 2, L.smooth));
  const valveYoke = markNamedPart(makeMesh('valve_yoke_clamp', yokeGeo, matSteel));
  valveYoke.position.set(0, L.regY, 0.010 * S);
  animGroup.add(valveYoke);
  yokeGeo.dispose();

  const tScrewGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.036 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const tScrew = makeMesh('valve_t_screw', tScrewGeo, matBrass);
  tScrew.rotation.x = -Math.PI * 0.5;
  tScrew.position.set(0, L.regY, -0.032 * S);
  const tBar = makeMesh('valve_t_bar', makeRoundedBox(0.054 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
  tBar.position.set(0, L.regY, -0.072 * S);
  animGroup.add(tScrew, tBar);
  tScrewGeo.dispose();

  const valveWheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveTopY, 0], {
    role: 'valve_knob',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const wheelPts = makeCogPoints(6, 0.056 * S, 0.042 * S, 0.48);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wheelPts, 0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const valveWheel = markNamedPart(makeMesh('valve_handwheel', wheelGeo, matRubber));
  valveWheel.position.set(0, 0.008 * S, 0);
  const wheelNutGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.016 * S], [0, 0.016 * S]], 8);
  const wheelNut = makeMesh('valve_wheel_nut', wheelNutGeo, matBrass);
  wheelNut.position.set(0, 0.014 * S, 0);
  valveWheelPivot.add(valveWheel, wheelNut);
  wheelGeo.dispose();
  wheelNutGeo.dispose();

  const regBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.076 * S, 0.012 * S, 2, L.smooth));
  const regBody = markNamedPart(makeMesh('regulator_body', regBodyGeo, matBrass));
  regBody.position.set(0, L.regY, L.regZ);
  animGroup.add(regBody);
  regBodyGeo.dispose();

  const flowKnobPts = makeCogPoints(10, 0.022 * S, 0.018 * S, 0.45);
  const flowKnobGeo = makeBeveledExtrude(flowKnobPts, 0.022 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
  const flowKnob = markNamedPart(makeMesh('regulator_flow_knob', flowKnobGeo, matRubber));
  flowKnob.position.set(0.042 * S, L.regY, L.regZ);
  animGroup.add(flowKnob);
  flowKnobGeo.dispose();

  const reliefGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.018 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]], 8);
  const reliefValve = makeMesh('regulator_relief_valve', reliefGeo, matSteel);
  reliefValve.rotation.z = Math.PI * 0.5;
  reliefValve.position.set(-0.032 * S, L.regY - 0.008 * S, L.regZ);
  animGroup.add(reliefValve);
  reliefGeo.dispose();

  const ledBezel = makeMesh('regulator_led_bezel', makeRoundedBox(0.026 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.5), matSteel);
  ledBezel.position.set(0, L.regY - 0.014 * S, L.regZ + 0.038 * S);
  const ledCore = markNamedPart(makeMesh('regulator_status_led', makeRoundedBox(0.016 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false));
  ledCore.position.set(0, L.regY - 0.014 * S, L.regZ + 0.042 * S);
  animGroup.add(ledBezel, ledCore);

  const gaugeX = -0.048 * S;
  const gaugeY = L.regY + 0.072 * S;
  const gaugeZ = L.regZ + 0.014 * S;
  makeStrutBetween('gauge_stem_pipe', [-0.024 * S, L.regY + 0.016 * S, L.regZ], [gaugeX, gaugeY - L.rGauge * 0.72, gaugeZ], 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

  const gaugeDepth = 0.032 * S;
  const gaugeGeo = makeLatheProfile([
    [0, -gaugeDepth * 0.5],
    [L.rGauge * 0.88, -gaugeDepth * 0.5],
    [L.rGauge, -gaugeDepth * 0.35],
    [L.rGauge, gaugeDepth * 0.38],
    [L.rGauge * 0.90, gaugeDepth * 0.5],
    [0, gaugeDepth * 0.5]
  ], 20);
  const gaugeHousing = markNamedPart(makeMesh('pressure_gauge_housing', gaugeGeo, matSteel));
  gaugeHousing.rotation.x = Math.PI * 0.5;
  gaugeHousing.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeHousing);
  gaugeGeo.dispose();

  const gaugeBumper = makeMesh('pressure_gauge_bumper', new THREE.TorusGeometry(L.rGauge * 0.98, 0.008 * S, 8, 20), matRubber);
  gaugeBumper.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeBumper);

  const dialSize = L.rGauge * 1.56;
  mountSurfaceDecal('pressure_gauge_dial', gaugeHousing, matGaugeDial, [dialSize, dialSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rGauge * 0.55, 0.006 * S],
    [L.rGauge * 0.84, 0],
    [0, 0]
  ], 18);
  const gaugeGlass = makeMesh('pressure_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(gaugeX, gaugeY, gaugeZ + gaugeDepth * 0.5 + 0.0045 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  const barbGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.007 * S, 0.018 * S],
    [0.009 * S, 0.024 * S], [0.006 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  const regOutlet = makeMesh('regulator_outlet_barb', barbGeo, matBrass);
  regOutlet.rotation.x = Math.PI;
  regOutlet.position.set(0, L.regY - 0.028 * S, L.regZ + 0.006 * S);
  animGroup.add(regOutlet);

  let pipePortPos = [0, L.regY - 0.062 * S, L.regZ + 0.006 * S];
  let pipePortRot = [Math.PI * 0.5, 0, 0];

  // 3. STRUCTURE KNOB A: SIDE BUBBLE HUMIDIFIER & FLOWMETER COLUMN
  if (L.hasHumidifier) {
    const humX = L.rTank + 0.056 * S;
    const humZ = 0.044 * S;
    const flowTopY = L.regY + 0.065 * S;
    const flowBotY = L.regY - 0.042 * S;
    const bottleTopY = flowBotY - 0.022 * S;
    const bottleH = 0.145 * S;
    const rBottle = 0.036 * S;

    makeStrutBetween('humidifier_feed_pipe', [0.026 * S, L.regY, L.regZ], [humX, L.regY, humZ], 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

    const flowCapGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const flowCapTop = makeMesh('flowmeter_cap_top', flowCapGeo, matSteel);
    flowCapTop.position.set(humX, flowTopY, humZ);
    const flowCapBot = makeMesh('flowmeter_cap_bot', flowCapGeo, matSteel);
    flowCapBot.position.set(humX, flowBotY - 0.018 * S, humZ);
    flowCapGeo.dispose();

    const flowTubeGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, flowTopY - flowBotY + 0.006 * S], [0, flowTopY - flowBotY + 0.006 * S]], 14);
    const flowTube = markNamedPart(makeMesh('flowmeter_glass_column', flowTubeGeo, matGlass, false));
    flowTube.position.set(humX, flowBotY - 0.003 * S, humZ);
    flowTubeGeo.dispose();

    const flowBall = makeMesh('flowmeter_float_ball', new THREE.SphereGeometry(0.007 * S, 10, 8), matGlow, false);
    flowBall.position.set(humX, (flowTopY + flowBotY) * 0.5 + 0.014 * S, humZ);
    animGroup.add(flowCapTop, flowCapBot, flowTube, flowBall);

    const humCapGeo = makeLatheProfile([
      [0, 0], [rBottle * 1.06, 0], [rBottle * 1.08, 0.016 * S], [rBottle * 0.82, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const humCap = markNamedPart(makeMesh('humidifier_screw_cap', humCapGeo, matTank));
    humCap.position.set(humX, bottleTopY, humZ);
    humCapGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.78, 0], [rBottle * 0.96, 0.012 * S], [rBottle, bottleH], [0, bottleH]
    ], 18);
    const bottleMesh = markNamedPart(makeMesh('humidifier_bottle_glass', bottleGeo, matGlass, false));
    bottleMesh.position.set(humX, bottleTopY - bottleH + 0.004 * S, humZ);
    bottleGeo.dispose();

    const waterH = bottleH * 0.56;
    const waterGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.72, 0], [rBottle * 0.84, 0.010 * S], [rBottle * 0.84, waterH], [0, waterH]
    ], 16);
    const waterMesh = makeMesh('humidifier_water_core', waterGeo, matWater, false);
    waterMesh.position.set(humX, bottleTopY - bottleH + 0.010 * S, humZ);
    waterGeo.dispose();

    makeStrutBetween('humidifier_diffuser_straw', [humX, bottleTopY + 0.006 * S, humZ], [humX, bottleTopY - bottleH + 0.024 * S, humZ], 0.004 * S, matShoulder, { parent: animGroup, embed: 0.004 * S });

    const humOutlet = makeMesh('humidifier_outlet_barb', barbGeo, matBrass);
    humOutlet.rotation.x = Math.PI * 0.5;
    humOutlet.position.set(humX, bottleTopY + 0.014 * S, humZ + rBottle * 0.96);
    animGroup.add(humCap, bottleMesh, waterMesh, humOutlet);

    pipePortPos = [humX, bottleTopY + 0.014 * S, humZ + rBottle * 0.96 + 0.034 * S];
    pipePortRot = [0, 0, 0];
  }
  barbGeo.dispose();

  // Coiled oxygen delivery tubing tucked cleanly beside the cylinder
  const hoseStart = L.hasHumidifier
    ? [pipePortPos[0], pipePortPos[1], pipePortPos[2] - 0.006 * S]
    : [0, L.regY - 0.056 * S, L.regZ + 0.006 * S];
  const hosePts = L.hasHumidifier
    ? [
      hoseStart,
      [hoseStart[0] + 0.022 * S, hoseStart[1] - 0.05 * S, hoseStart[2] + 0.028 * S],
      [L.rTank + 0.044 * S, L.wallTopY - 0.16 * S, 0.032 * S],
      [L.rTank + 0.030 * S, L.wallTopY - 0.28 * S, -0.024 * S],
      [L.rTank + 0.016 * S, L.wallTopY - 0.18 * S, -0.052 * S]
    ]
    : [
      hoseStart,
      [0.052 * S, L.regY - 0.11 * S, L.regZ + 0.042 * S],
      [L.rTank + 0.032 * S, L.wallTopY - 0.08 * S, 0.036 * S],
      [L.rTank + 0.026 * S, L.wallTopY - 0.22 * S, -0.018 * S],
      [L.rTank + 0.014 * S, L.wallTopY - 0.12 * S, -0.046 * S]
    ];
  const hoseGeo = makeTaperedTube(hosePts, 0.0075 * S, 18, 8);
  const hoseMesh = markNamedPart(makeMesh('oxygen_delivery_hose', hoseGeo, matHose));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  let maskHookPos = [-L.rTank - 0.026 * S, L.wallTopY - 0.06 * S, 0];

  // 4. STRUCTURE KNOB B: ROLLING HOSPITAL TROLLEY CART & ZEROED WHEELS
  if (L.hasRollingCart) {
    const basePlateThick = 0.022 * S;
    const basePlateY = L.tankBaseY - basePlateThick * 0.5 + 0.003 * S;
    const basePlateW = L.rTank * 2.28;
    const basePlateD = L.rTank * 2.28;
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(basePlateW, basePlateThick, basePlateD, 0.010 * S, 2, L.smooth));
    const basePlate = markNamedPart(makeMesh('cart_base_plate', basePlateGeo, matSteel));
    basePlate.position.set(0, basePlateY, -0.008 * S);
    animGroup.add(basePlate);
    basePlateGeo.dispose();

    const frontFootH = basePlateY - basePlateThick * 0.5 + 0.006 * S;
    const frontFootGeo = makeRoundedBox(L.rTank * 1.35, frontFootH, 0.038 * S, 0.008 * S, 1, 2.5);
    const frontFoot = makeMesh('cart_front_stabilizer_foot', frontFootGeo, matRubber);
    frontFoot.position.set(0, frontFootH * 0.5, basePlateD * 0.5 - 0.034 * S);
    animGroup.add(frontFoot);
    frontFootGeo.dispose();

    const toeLip = makeMesh('cart_front_toe_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 1.48, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matSteel);
    toeLip.position.set(0, L.tankBaseY + 0.016 * S, L.rTank + 0.018 * S);
    animGroup.add(toeLip);

    const railX = L.rTank * 0.72;
    const railBotY = basePlateY;
    const railTopY = L.handleTopY - 0.06 * S;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `cart_spine_rail_${tag}`,
        [sgn * railX, railBotY, L.cartBackZ],
        [sgn * railX, railTopY, L.cartBackZ - 0.028 * S],
        0.013 * S,
        matSteel,
        { parent: animGroup, embed: 0.014 * S }
      );
      makeStrutBetween(
        `cart_gusset_${tag}`,
        [sgn * railX, basePlateY + 0.006 * S, -L.rTank * 0.45],
        [sgn * railX, basePlateY + 0.14 * S, L.cartBackZ - 0.004 * S],
        0.010 * S,
        matSteel,
        { parent: animGroup, embed: 0.012 * S }
      );
    }

    const handlePts = [
      [-railX, railTopY - 0.012 * S, L.cartBackZ - 0.028 * S],
      [-railX, L.handleTopY, L.cartBackZ - 0.062 * S],
      [0, L.handleTopY + 0.010 * S, L.cartBackZ - 0.072 * S],
      [railX, L.handleTopY, L.cartBackZ - 0.062 * S],
      [railX, railTopY - 0.012 * S, L.cartBackZ - 0.028 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0135 * S, 20, 10);
    const pushHandle = markNamedPart(makeMesh('cart_push_handle', handleGeo, matSteel));
    animGroup.add(pushHandle);
    handleGeo.dispose();

    const gripPts = [
      [-railX * 0.72, L.handleTopY + 0.005 * S, L.cartBackZ - 0.068 * S],
      [0, L.handleTopY + 0.010 * S, L.cartBackZ - 0.072 * S],
      [railX * 0.72, L.handleTopY + 0.005 * S, L.cartBackZ - 0.068 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.0185 * S, 12, 10);
    const handleGrip = makeMesh('cart_handle_grip', gripGeo, matRubber);
    animGroup.add(handleGrip);
    gripGeo.dispose();

    // Tank retention cradles & buckled clinical cinch strap
    for (const [cTag, cy] of [['upper', L.tankBaseY + L.cylH * 0.56], ['lower', L.tankBaseY + L.cylH * 0.24]]) {
      const rCradle = L.rTank + 0.014 * S;
      const cradlePts = [];
      for (let i = 0; i <= 12; i++) {
        const a = Math.PI * 0.15 + (i / 12) * Math.PI * 1.70;
        cradlePts.push([Math.sin(a) * rCradle, cy, Math.cos(a) * rCradle]);
      }
      const cradleGeo = makeTaperedTube(cradlePts, 0.009 * S, 18, 8);
      const cradle = makeMesh(`cart_cradle_${cTag}`, cradleGeo, matSteel);
      animGroup.add(cradle);
      cradleGeo.dispose();

      makeStrutBetween(`cart_cradle_brace_${cTag}_l`, [railX, cy, L.cartBackZ - 0.012 * S], [railX * 0.85, cy, -L.rTank * 0.82], 0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
      makeStrutBetween(`cart_cradle_brace_${cTag}_r`, [-railX, cy, L.cartBackZ - 0.012 * S], [-railX * 0.85, cy, -L.rTank * 0.82], 0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    }

    const strapY = L.tankBaseY + L.cylH * 0.56;
    const strapPts = [
      [-L.rTank * 0.72, strapY, L.rTank * 0.82],
      [0, strapY, L.rTank + 0.022 * S],
      [L.rTank * 0.72, strapY, L.rTank * 0.82]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
    const strapMesh = markNamedPart(makeMesh('cart_retention_strap', strapGeo, matStrap));
    const buckleMesh = makeMesh('cart_strap_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matSteel);
    buckleMesh.position.set(0, strapY, L.rTank + 0.026 * S);
    animGroup.add(strapMesh, buckleMesh);
    strapGeo.dispose();

    // Rear clinical chart/vent panel between twin spine rails (rich BACK 3/4 detail)
    const rearPanelY = L.tankBaseY + L.cylH * 0.74;
    const rearPanelGeo = makeRecessedPanel(railX * 1.92, 0.16 * S, 0.024 * S, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
    const rearPanel = markNamedPart(makeMesh('cart_rear_service_panel', rearPanelGeo, matSteel));
    rearPanel.position.set(0, rearPanelY, L.cartBackZ - 0.024 * S);
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    // Side mask / cannula hook on -X spine rail
    const hookY = L.tankBaseY + L.cylH * 0.76;
    const hookPts = [
      [-railX, hookY, L.cartBackZ - 0.016 * S],
      [-railX - 0.045 * S, hookY, L.cartBackZ - 0.008 * S],
      [-railX - 0.056 * S, hookY + 0.026 * S, L.cartBackZ + 0.006 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.007 * S, 10, 8);
    const maskHook = markNamedPart(makeMesh('cart_mask_hook', hookGeo, matSteel));
    animGroup.add(maskHook);
    hookGeo.dispose();
    maskHookPos = [-railX - 0.050 * S, hookY + 0.012 * S, L.cartBackZ];

    // Axle & twin zeroed rolling wheels
    const wheelZ = L.cartBackZ - 0.016 * S;
    makeStrutBetween('cart_rear_axle', [-L.cartHalfW, L.rWheel, wheelZ], [L.cartHalfW, L.rWheel, wheelZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.010 * S });

    const tireW = 0.032 * S;
    const tireGeo = makeLatheProfile([
      [L.rWheel * 0.56, -tireW * 0.5],
      [L.rWheel * 0.94, -tireW * 0.5],
      [L.rWheel, -tireW * 0.28],
      [L.rWheel, tireW * 0.28],
      [L.rWheel * 0.94, tireW * 0.5],
      [L.rWheel * 0.56, tireW * 0.5],
      [L.rWheel * 0.56, -tireW * 0.5]
    ], 20);
    const hubGeo = makeLatheProfile([
      [0, -tireW * 0.42],
      [L.rWheel * 0.60, -tireW * 0.42],
      [L.rWheel * 0.60, tireW * 0.42],
      [0, tireW * 0.42]
    ], 16);
    const capGeo = makeLatheProfile([
      [0, 0], [L.rWheel * 0.24, 0], [L.rWheel * 0.18, 0.012 * S], [0, 0.012 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.cartHalfW, L.rWheel, wheelZ], {
        role: 'wheel_roll',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
      }));
      const tire = makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matWheelTire);
      tire.rotation.z = Math.PI * 0.5;
      const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      const cap = makeMesh(`cart_wheel_cap_${tag}`, capGeo, matRubber);
      cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sgn * (tireW * 0.42), 0, 0);
      wPivot.add(tire, hub, cap);
    }
    tireGeo.dispose();
    hubGeo.dispose();
    capGeo.dispose();
  }

  // 5. SOCKETS & ANALYTICAL COLLIDERS
  addSocket('pipe_port', animGroup, pipePortPos, pipePortRot, {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('mask_hook', animGroup, maskHookPos, [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', valveWheelPivot, [0, 0.032 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_oxygen_tank_main',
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