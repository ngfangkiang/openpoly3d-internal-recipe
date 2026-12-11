// Asset: sewer_red_valve_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Hero heavy cast-iron sewer gate valve with Z-axis red handwheel, flanged pipe ports & optional brass pressure gauge.

export const meta = {
  id: 'sewer_red_valve_wheel',
  name: 'Sewer Red Valve Wheel',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['sewer', 'valve', 'wheel', 'pipe', 'industrial', 'factory', 'machinery', 'red'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged cast-iron sewer pipe port (-X outward)',
    port_b: 'Right flanged cast-iron sewer pipe port (+X outward)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sewer_crimson',
      options: ['sewer_crimson', 'hazard_amber', 'copper_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasPressureGauge: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sewer Crimson Gate Valve',
      values: { colorway: 'sewer_crimson', accentColor: '', wheelRadius: 0.36, spokeCount: 5, hasPressureGauge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Spoke Shutoff',
      values: { colorway: 'hazard_amber', accentColor: '', wheelRadius: 0.26, spokeCount: 3, hasPressureGauge: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 6-Spoke Main Valve',
      values: { colorway: 'sewer_crimson', accentColor: '', wheelRadius: 0.46, spokeCount: 6, hasPressureGauge: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pressurized Valve',
      values: { colorway: 'sewer_crimson', accentColor: '#00E5FF', wheelRadius: 0.38, spokeCount: 5, hasPressureGauge: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Verdigris 4-Spoke Bypass',
      values: { colorway: 'copper_verdigris', accentColor: '#FF9E2C', wheelRadius: 0.34, spokeCount: 4, hasPressureGauge: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sewer_flanged_pipe_elbow',
    'sewer_drain_grate_hatch',
    'industrial_pressure_manifold',
    'sewer_wall_caged_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sewer_crimson', 'hazard_amber', 'copper_verdigris'], 'sewer_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.26, 0.46, 0.36);
  const spokeCount = clampInt(options.spokeCount, 3, 6, 5);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasPressureGauge, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sewer_crimson:    { wheel: '#C92A38', pipe: '#363E47', concrete: '#555D66', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C' },
    hazard_amber:     { wheel: '#E08E26', pipe: '#3A414A', concrete: '#4F565E', brass: '#C8A658', steel: '#C2CCD6', glow: '#FF3B6B' },
    copper_verdigris: { wheel: '#B84A39', pipe: '#35544E', concrete: '#565E5B', brass: '#D49A54', steel: '#A8B8B4', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sewer_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 1.24 * S;
  const baseH = 0.14 * S;
  const baseD = 0.74 * S;
  const rPipe = 0.16 * S;
  const rFlange = 0.245 * S;
  const pipeHalfLen = 0.54 * S;
  const flangeThick = 0.055 * S;
  const pipeY = baseH + 0.42 * S;
  const bodyW = 0.44 * S;
  const bodyH = 0.48 * S;
  const bodyD = 0.42 * S;
  const wheelY = pipeY;
  const wheelZ = 0.44 * S;
  const rWheel = wheelRadius * S;
  const rRimTube = 0.032 * S;
  const rHub = 0.072 * S;
  const rGauge = 0.105 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, rPipe, rFlange, pipeHalfLen, flangeThick,
    pipeY, bodyW, bodyH, bodyD, wheelY, wheelZ, rWheel, rRimTube, rHub, rGauge,
    spokeCount, hasPressureGauge
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matConcrete = makeMat('mat_sewer_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matPipe = makeMat('mat_sewer_pipe', 'metal_hardware', {
    color: pal.pipe, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matWheel = makeMat('mat_sewer_wheel_red', 'primary_surface', {
    color: pal.wheel, roughness: 0.30, metalness: 0.22, hdrMetalness: 0.44,
    aoAxis: 'radial_z', clearcoat: 0.22, clearcoatRoughness: 0.34, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matSteel = makeMat('mat_sewer_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_sewer_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_sewer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_sewer_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matStencil = makeCanvasDecal('mat_sewer_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E09F24';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E09F24';
    ctx2d.fillRect(14, 14, w - 28, 18);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04 MAIN', w * 0.5, 23, w - 36);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('VALVE A-7', w * 0.5, h * 0.62, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('TURN CCW TO OPEN', w * 0.5, h * 0.84, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });

  const matGaugeDial = makeCanvasDecal('mat_sewer_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C92A38';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.15, Math.PI * 0.22);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C92A38' : '#23272E';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#23272E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + r * 0.44, r * 0.9);
    ctx2d.strokeStyle = '#C92A38';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.12, cy + r * 0.10);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#23272E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sewer_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sewer_wheel_red) matByName.mat_sewer_wheel_red.color.set(p.wheel);
    if (matByName.mat_sewer_pipe) matByName.mat_sewer_pipe.color.set(p.pipe);
    if (matByName.mat_sewer_concrete) matByName.mat_sewer_concrete.color.set(p.concrete);
    if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
    if (matByName.mat_sewer_steel) matByName.mat_sewer_steel.color.set(p.steel);
    if (matByName.mat_sewer_beacon) {
      matByName.mat_sewer_beacon.color.set(g);
      setDayEmissive(matByName.mat_sewer_beacon, g, 0.24);
      setNightEmissive(matByName.mat_sewer_beacon, g, 1.55);
    }
    if (matByName.mat_sewer_gauge_dial) {
      setDayEmissive(matByName.mat_sewer_gauge_dial, '#FFFFFF', 0.06);
      setNightEmissive(matByName.mat_sewer_gauge_dial, g, 0.65);
    }
  });

  // 1. Concrete Sewer Plinth & Drainage Grate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, smooth, 0.96));
  const plinth = markNamedPart(makeMesh('sewer_concrete_plinth', plinthGeo, matConcrete));
  plinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const drainTrayGeo = makeRecessedPanel(0.46 * S, 0.032 * S, 0.22 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const drainTray = markNamedPart(makeMesh('sewer_plinth_drain_grate', drainTrayGeo, matPipe));
  drainTray.position.set(0, L.baseH + 0.006 * S, 0.22 * S);
  animGroup.add(drainTray);
  drainTrayGeo.dispose();

  const barGeo = makeRoundedBox(0.38 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const bar = makeMesh(`sewer_drain_bar_${i + 1}`, barGeo, matSteel);
    bar.position.set(0, L.baseH + 0.014 * S, (0.165 + i * 0.055) * S);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.032 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`sewer_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, sz * (L.baseD * 0.36));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Twin Cast-Iron Pipe Support Cradles
  const cradlePts = [
    [-0.18 * S, 0], [0.18 * S, 0], [0.15 * S, 0.36 * S],
    [0.09 * S, 0.30 * S], [0, 0.27 * S], [-0.09 * S, 0.30 * S], [-0.15 * S, 0.36 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.11 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const strapGeo = makeTaperedTube(
    [
      [0, L.pipeY - 0.02 * S, -L.rPipe - 0.008 * S],
      [0, L.pipeY + L.rPipe * 0.78, -L.rPipe * 0.72],
      [0, L.pipeY + L.rPipe + 0.012 * S, 0],
      [0, L.pipeY + L.rPipe * 0.78, L.rPipe * 0.72],
      [0, L.pipeY - 0.02 * S, L.rPipe + 0.008 * S]
    ],
    0.014 * S, lodSeg(14, 10), 6, { profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0] }
  );
  for (const sgn of [-1, 1]) {
    const cx = sgn * 0.34 * S;
    const cradle = markNamedPart(makeMesh(`sewer_pipe_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matPipe));
    cradle.position.set(cx, L.baseH - 0.012 * S, 0);
    animGroup.add(cradle);

    const strap = makeMesh(`sewer_pipe_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matSteel);
    strap.position.set(cx, 0, 0);
    animGroup.add(strap);
  }
  cradleGeo.dispose();
  strapGeo.dispose();

  // 3. Main Horizontal Sewer Pipe & Bolted Flanges
  const pipeSegs = lodSeg(18, 12);
  const pipeGeo = makeLatheProfile([
    [0, -L.pipeHalfLen],
    [L.rPipe, -L.pipeHalfLen],
    [L.rPipe, L.pipeHalfLen],
    [0, L.pipeHalfLen]
  ], pipeSegs);
  pipeGeo.rotateZ(-Math.PI * 0.5);
  const mainPipe = markNamedPart(makeMesh('sewer_main_pipe', pipeGeo, matPipe));
  mainPipe.position.set(0, L.pipeY, 0);
  animGroup.add(mainPipe);
  pipeGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeThick],
    [L.rPipe * 1.16, L.flangeThick],
    [L.rPipe * 1.16, L.flangeThick + 0.03 * S],
    [0, L.flangeThick + 0.03 * S]
  ], pipeSegs));
  const gasketGeo = makeLatheProfile([
    [L.rPipe * 0.92, 0],
    [L.rFlange * 0.96, 0],
    [L.rFlange * 0.96, 0.014 * S],
    [L.rPipe * 0.92, 0.014 * S]
  ], pipeSegs);
  const flangeBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, L.flangeThick + 0.034 * S, 6);
  flangeBoltGeo.rotateZ(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * (L.pipeHalfLen + L.flangeThick);
    const flange = markNamedPart(makeMesh(`sewer_pipe_flange_${tag}`, flangeGeo, matPipe));
    flange.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    flange.position.set(fx, L.pipeY, 0);
    animGroup.add(flange);

    const gasket = makeMesh(`sewer_flange_gasket_${tag}`, gasketGeo, matRubber);
    gasket.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    gasket.position.set(fx + sgn * 0.004 * S, L.pipeY, 0);
    animGroup.add(gasket);

    for (let b = 0; b < 4; b++) {
      const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
      const rBolt = L.rFlange * 0.82;
      const fb = makeMesh(`sewer_flange_bolt_${tag}_${b + 1}`, flangeBoltGeo, matSteel);
      fb.position.set(fx - sgn * (L.flangeThick * 0.5), L.pipeY + Math.sin(ang) * rBolt, Math.cos(ang) * rBolt);
      animGroup.add(fb);
    }
  }
  flangeGeo.dispose();
  gasketGeo.dispose();
  flangeBoltGeo.dispose();

  // 4. Central Cast-Iron Gate Valve Body, Rear Cleanout Cap & Top Hoist Eye
  const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 2, smooth));
  const valveBody = markNamedPart(makeMesh('sewer_valve_body', valveBodyGeo, matPipe));
  valveBody.position.set(0, L.pipeY + 0.015 * S, 0);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const ribGeo = makeRoundedBox(L.bodyW + 0.036 * S, 0.045 * S, L.bodyD + 0.032 * S, 0.014 * S, 1, 2.5);
  for (const [rIdx, ry] of [[-1, L.pipeY - 0.14 * S], [1, L.pipeY + 0.17 * S]]) {
    const rib = makeMesh(`sewer_body_rib_${rIdx > 0 ? 'top' : 'bot'}`, ribGeo, matPipe);
    rib.position.set(0, ry, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const topDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.18 * S, 0],
    [0.18 * S, 0.036 * S],
    [0.13 * S, 0.055 * S],
    [0.095 * S, 0.085 * S],
    [0, 0.095 * S]
  ], lodSeg(16, 10)));
  const topDome = markNamedPart(makeMesh('sewer_top_cap_dome', topDomeGeo, matPipe));
  topDome.position.set(0, L.pipeY + L.bodyH * 0.5 + 0.005 * S, 0);
  animGroup.add(topDome);
  topDomeGeo.dispose();

  const eyeGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 14);
  const hoistEye = markNamedPart(makeMesh('sewer_lifting_eye', eyeGeo, matSteel));
  hoistEye.position.set(0, L.pipeY + L.bodyH * 0.5 + 0.125 * S, 0);
  animGroup.add(hoistEye);
  eyeGeo.dispose();

  // Back-3/4 detail: bolted rear cleanout hatch + inspection plate
  const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.165 * S, 0],
    [0.165 * S, 0.035 * S],
    [0.12 * S, 0.055 * S],
    [0, 0.062 * S]
  ], lodSeg(16, 10)));
  rearCapGeo.rotateX(-Math.PI * 0.5);
  const rearCap = markNamedPart(makeMesh('sewer_rear_cleanout_cap', rearCapGeo, matPipe));
  rearCap.position.set(0, L.pipeY, -L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  const rearBoltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.028 * S, 6);
  rearBoltGeo.rotateX(Math.PI * 0.5);
  for (let rb = 0; rb < 4; rb++) {
    const a = rb * Math.PI * 0.5 + Math.PI * 0.25;
    const bMesh = makeMesh(`sewer_rear_bolt_${rb + 1}`, rearBoltGeo, matSteel);
    bMesh.position.set(Math.cos(a) * 0.132 * S, L.pipeY + Math.sin(a) * 0.132 * S, -L.bodyD * 0.5 - 0.032 * S);
    animGroup.add(bMesh);
  }
  rearBoltGeo.dispose();

  // Sector nameplate decal on rear/side unobstructed surface + front plinth badge
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.12 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const badgePlate = markNamedPart(makeMesh('sewer_nameplate', badgePlateGeo, matSteel));
  badgePlate.position.set(0, L.baseH * 0.52, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('sewer_nameplate_decal', badgePlate, matStencil, [0.23 * S, 0.105 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Front Bolted Bonnet, Brass Packing Gland & Threaded Stem (+Z)
  const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.16 * S, 0],
    [0.16 * S, 0.042 * S],
    [0.105 * S, 0.056 * S],
    [0.092 * S, 0.105 * S],
    [0, 0.105 * S]
  ], lodSeg(16, 10)));
  bonnetGeo.rotateX(Math.PI * 0.5);
  const bonnet = markNamedPart(makeMesh('sewer_valve_bonnet', bonnetGeo, matPipe));
  bonnet.position.set(0, L.wheelY, L.bodyD * 0.5 - 0.015 * S);
  animGroup.add(bonnet);
  bonnetGeo.dispose();

  const glandGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.068 * S, 0.072 * S, 0.058 * S, 6));
  glandGeo.rotateX(Math.PI * 0.5);
  const packingGland = markNamedPart(makeMesh('sewer_packing_gland', glandGeo, matBrass));
  packingGland.position.set(0, L.wheelY, L.bodyD * 0.5 + 0.105 * S);
  animGroup.add(packingGland);
  glandGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.16 * S],
    [0.028 * S, 0.16 * S],
    [0.028 * S, 0.22 * S],
    [0, 0.22 * S]
  ], 12);
  stemGeo.rotateX(Math.PI * 0.5);
  const stem = markNamedPart(makeMesh('sewer_valve_stem', stemGeo, matBrass));
  stem.position.set(0, L.wheelY, L.bodyD * 0.5 + 0.08 * S);
  animGroup.add(stem);
  stemGeo.dispose();

  // Localized status indicator lamp on left upper shoulder of valve body (always present for nightMode)
  const lampBaseGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.034 * S], [0, 0.034 * S]], 10);
  const lampBase = markNamedPart(makeMesh('sewer_beacon_base', lampBaseGeo, matPipe));
  lampBase.position.set(-0.145 * S, L.pipeY + L.bodyH * 0.5 + 0.008 * S, -0.05 * S);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampBulb = markNamedPart(makeMesh('sewer_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false));
  lampBulb.position.set(-0.145 * S, L.pipeY + L.bodyH * 0.5 + 0.054 * S, -0.05 * S);
  animGroup.add(lampBulb);

  // 6. Hero Red Valve Wheel (Concentric Z-Axis Rotary Pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rWheel, L.rRimTube, lodSeg(12, 8), lodSeg(28, 18));
  const wheelRim = markNamedPart(makeMesh('sewer_valve_wheel_rim', rimGeo, matWheel));
  rotorPivot.add(wheelRim);
  rimGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.048 * S],
    [L.rHub, -0.048 * S],
    [L.rHub * 0.92, 0.026 * S],
    [L.rHub * 0.72, 0.046 * S],
    [0, 0.046 * S]
  ], lodSeg(16, 10)));
  hubGeo.rotateX(Math.PI * 0.5);
  const wheelHub = markNamedPart(makeMesh('sewer_valve_wheel_hub', hubGeo, matWheel));
  rotorPivot.add(wheelHub);
  hubGeo.dispose();

  const lockNutGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.042 * S, 0.046 * S, 0.036 * S, 6));
  lockNutGeo.rotateX(Math.PI * 0.5);
  const lockNut = markNamedPart(makeMesh('sewer_valve_locknut', lockNutGeo, matBrass));
  lockNut.position.set(0, 0, 0.052 * S);
  rotorPivot.add(lockNut);
  lockNutGeo.dispose();

  const spokeLen = L.rWheel - L.rHub * 0.55;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, spokeLen, 0.032 * S, 0.009 * S, 1, 2.6, 0.84));
  const gripBossGeo = new THREE.TorusGeometry(L.rRimTube * 1.12, 0.011 * S, 6, 10);

  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2 + Math.PI * 0.1;
    const midR = L.rHub * 0.62 + spokeLen * 0.5;
    const sp = makeMesh(`sewer_valve_spoke_${i + 1}`, spokeGeo, matWheel);
    sp.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, -0.006 * S);
    sp.rotation.z = ang - Math.PI * 0.5;
    rotorPivot.add(sp);

    const boss = makeMesh(`sewer_valve_grip_boss_${i + 1}`, gripBossGeo, matRubber);
    boss.position.set(Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0);
    boss.rotation.y = Math.PI * 0.5;
    boss.rotation.x = ang;
    rotorPivot.add(boss);
  }
  spokeGeo.dispose();
  gripBossGeo.dispose();

  // 7. Optional Asymmetric Brass Pressure Gauge & Bleed Valve (Structure Toggle)
  if (L.hasPressureGauge) {
    const siphonPts = [
      [0.14 * S, L.pipeY + L.bodyH * 0.44, -0.02 * S],
      [0.22 * S, L.pipeY + L.bodyH * 0.58, -0.02 * S],
      [0.24 * S, L.pipeY + L.bodyH * 0.72, 0.02 * S],
      [0.21 * S, L.pipeY + L.bodyH * 0.84, 0.04 * S]
    ];
    const siphonGeo = makeTaperedTube(siphonPts, 0.018 * S, lodSeg(12, 8), 8);
    const siphon = markNamedPart(makeMesh('sewer_gauge_siphon', siphonGeo, matBrass));
    animGroup.add(siphon);
    siphonGeo.dispose();

    const gaugePos = [0.21 * S, L.pipeY + L.bodyH * 0.84 + L.rGauge * 0.88, 0.04 * S];
    const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.042 * S],
      [L.rGauge * 0.94, -0.042 * S],
      [L.rGauge, -0.028 * S],
      [L.rGauge, 0.036 * S],
      [L.rGauge * 0.92, 0.042 * S],
      [0, 0.042 * S]
    ], lodSeg(18, 12)));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('sewer_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('sewer_pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.010 * S, lodSeg(18, 12));
    lensGeo.rotateX(Math.PI * 0.5);
    const lens = makeMesh('sewer_pressure_gauge_glass', lensGeo, matGlass, false);
    lens.position.set(gaugePos[0], gaugePos[1], gaugePos[2] + 0.048 * S);
    animGroup.add(lens);
    lensGeo.dispose();

    const bleedGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.065 * S], [0, 0.065 * S]], 8);
    bleedGeo.rotateZ(Math.PI * 0.5);
    const bleedValve = markNamedPart(makeMesh('sewer_bleed_valve', bleedGeo, matBrass));
    bleedValve.position.set(-L.bodyW * 0.5 + 0.01 * S, L.pipeY + 0.08 * S, 0.06 * S);
    animGroup.add(bleedValve);
    bleedGeo.dispose();
  }

  // 8. Standard Pipe Sockets & Analytical Colliders
  const portX = L.pipeHalfLen + L.flangeThick;
  addSocket('port_a', animGroup, [-portX, L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [portX, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

  addAutoCollider(animGroup, { name: 'col_sewer_valve_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(rotorPivot, { name: 'col_sewer_valve_wheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}