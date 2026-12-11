// Asset: magnetic_cargo_clamp | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Grounded docking skid, concentric induction rotor, twin hinged grapple jaws with telescoping hydraulic pistons, top crane swivel shackle

export const meta = {
  id: 'magnetic_cargo_clamp',
  name: 'Magnetic Cargo Clamp',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'articulated_clamp', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['magnetic', 'cargo', 'clamp', 'factory', 'machinery', 'industrial', 'grapple', 'crane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left hydraulic and power umbilical flange port',
    port_b: 'Right hydraulic and power umbilical flange port',
    claw_tip: 'Center electromagnetic cargo grip zone beneath emitter core',
    top_stack: 'Overhead crane swivel hook attachment point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'orbital_slate', 'foundry_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    hasTelemetryBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clampOpen: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Clamp',
      values: { colorway: 'hazard_yellow', accentColor: '', jawSpan: 1.0, hasTelemetryBeacon: true, clampOpen: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Docked Unit',
      values: { colorway: 'orbital_slate', accentColor: '', jawSpan: 0.8, hasTelemetryBeacon: false, clampOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Foundry Grapple',
      values: { colorway: 'foundry_copper', accentColor: '', jawSpan: 1.25, hasTelemetryBeacon: true, clampOpen: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Active Flux Night Rig',
      values: { colorway: 'orbital_slate', accentColor: '#00E5FF', jawSpan: 1.05, hasTelemetryBeacon: true, clampOpen: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Clean Clamp',
      values: { colorway: 'foundry_copper', accentColor: '#FF9E2C', jawSpan: 1.15, hasTelemetryBeacon: false, clampOpen: 0.9, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'overhead_gantry_hoist',
    'heavy_cargo_container',
    'hydraulic_pallet_jack',
    'industrial_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'orbital_slate', 'foundry_copper'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawSpan = clamp(options.jawSpan, 0.8, 1.25, 1.0);
  const hasTelemetryBeacon = options.hasTelemetryBeacon !== undefined ? Boolean(options.hasTelemetryBeacon) : true;
  const clampOpen = clamp(options.clampOpen, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawSpan, hasTelemetryBeacon, clampOpen, nightMode, scale: S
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
    hazard_yellow:  { primary: '#E0A122', frame: '#363D47', coil: '#C97B3A', steel: '#BCC7D4', rubber: '#262A30', glow: '#00E5FF' },
    orbital_slate:  { primary: '#4D6075', frame: '#2B323C', coil: '#D4A24C', steel: '#C8D3DF', rubber: '#20242A', glow: '#38BDF8' },
    foundry_copper: { primary: '#9E5438', frame: '#32363E', coil: '#E0AE52', steel: '#B4BFC9', rubber: '#23262B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const spanW = 0.96 * jawSpan * S;
  const yokeW = spanW * 0.84;
  const yokeH = 0.34 * S;
  const yokeD = 0.44 * S;
  const padH = 0.032 * S;
  const plinthH = 0.095 * S;
  const plinthW = Math.max(1.12 * S, spanW * 1.12);
  const plinthD = 0.86 * S;
  const plinthTopY = padH + plinthH;
  const yokeY = 0.88 * S;
  const yokeTopY = yokeY + yokeH * 0.5;
  const jawPivotX = spanW * 0.44;
  const jawPivotY = 0.78 * S;
  const jawZ = 0.04 * S;
  const coilY = yokeY - 0.14 * S;
  const coreY = yokeY - 0.24 * S;
  const swivelY = yokeTopY + 0.015 * S;
  const stanchionZ = -0.30 * S;
  const stanchionX = yokeW * 0.42;
  const rAnvil = 0.24 * S;
  const rCoil = 0.185 * S;
  const rShackle = 0.115 * S;
  const rGauge = 0.072 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, jawSpan, hasTelemetryBeacon, clampOpen, smooth,
    spanW, yokeW, yokeH, yokeD,
    padH, plinthH, plinthW, plinthD, plinthTopY,
    yokeY, yokeTopY, jawPivotX, jawPivotY, jawZ,
    coilY, coreY, swivelY, stanchionZ, stanchionX,
    rAnvil, rCoil, rShackle, rGauge
  });

  const matPrimary = makeMat('mat_clamp_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.32, hdrMetalness: 0.62,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_clamp_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.50, metalness: 0.46, hdrMetalness: 0.78,
    weathering: roleProfile.weatheringPreset
  });
  const matCoil = makeMat('mat_clamp_coil', 'metal_hardware', {
    color: pal.coil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matChrome = makeMat('mat_clamp_chrome', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_clamp_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_clamp_flux', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clamp_primary) matByName.mat_clamp_primary.color.set(p.primary);
    if (matByName.mat_clamp_frame) matByName.mat_clamp_frame.color.set(p.frame);
    if (matByName.mat_clamp_coil) matByName.mat_clamp_coil.color.set(p.coil);
    if (matByName.mat_clamp_chrome) matByName.mat_clamp_chrome.color.set(p.steel);
    if (matByName.mat_clamp_rubber) matByName.mat_clamp_rubber.color.set(p.rubber);
    if (matByName.mat_clamp_flux) {
      matByName.mat_clamp_flux.color.set(g);
      setDayEmissive(matByName.mat_clamp_flux, g, 0.28);
      setNightEmissive(matByName.mat_clamp_flux, g, 1.55);
    }
  });

  const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
    role: 'chassis_root', kind: 'rigid_pivot', order: 'XYZ', axes: []
  }));

  // 1. Grounded Industrial Docking Plinth & Rubber Pads
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('clamp_dock_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5, -0.02 * S);
  chassisPivot.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = makeRoundedBox(0.16 * S, L.padH, 0.16 * S, 0.010 * S, 1, 2.5);
  const boltGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`clamp_rubber_pad_${tag}`, padGeo, matRubber);
      pad.position.set(sx * (L.plinthW * 0.42), L.padH * 0.5, -0.02 * S + sz * (L.plinthD * 0.40));
      chassisPivot.add(pad);

      const bolt = makeMesh(`clamp_plinth_bolt_${tag}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.plinthW * 0.43), L.plinthTopY + 0.012 * S, -0.02 * S + sz * (L.plinthD * 0.40));
      chassisPivot.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const anvilGeo = makeLatheProfile([
    [0, 0], [L.rAnvil, 0], [L.rAnvil, 0.022 * S],
    [L.rAnvil * 0.86, 0.034 * S], [L.rAnvil * 0.86, 0.040 * S], [0, 0.040 * S]
  ], 18);
  const anvilMesh = markNamedPart(makeMesh('clamp_dock_anvil', anvilGeo, matChrome));
  anvilMesh.position.set(0, L.plinthTopY - 0.006 * S, L.jawZ);
  chassisPivot.add(anvilMesh);
  anvilGeo.dispose();

  // 2. Twin Rear Gantry Support Stanchions (keep front +Z and sides clear for jaw sweep)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.14 * S, 0.014 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `clamp_stanchion_${side}`,
      [sgn * L.stanchionX, L.plinthTopY - 0.015 * S, L.stanchionZ],
      [sgn * L.stanchionX, L.yokeY + 0.02 * S, -0.16 * S],
      [0.044 * S, 0.038 * S],
      matFrame,
      { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot }
    );
    makeStrutBetween(
      `clamp_gusset_${side}`,
      [sgn * (L.stanchionX + 0.08 * S), L.plinthTopY - 0.01 * S, -0.14 * S],
      [sgn * L.stanchionX, L.plinthTopY + 0.34 * S, -0.24 * S],
      [0.024 * S, 0.022 * S],
      matPrimary,
      { embed: 0.018 * S, radialSeg: 8, parent: chassisPivot }
    );
    const footBkt = makeMesh(`clamp_stanchion_foot_${side}`, bracketGeo, matPrimary);
    footBkt.position.set(sgn * L.stanchionX, L.plinthTopY + 0.04 * S, L.stanchionZ);
    chassisPivot.add(footBkt);
  }
  bracketGeo.dispose();

  // Rear crossbar between stanchions for structural rigidity and back_34 visual depth
  makeStrutBetween(
    'clamp_rear_crossbar',
    [-L.stanchionX, L.plinthTopY + 0.34 * S, -0.24 * S],
    [L.stanchionX, L.plinthTopY + 0.34 * S, -0.24 * S],
    0.028 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
  );

  // 3. Main Electromagnetic Yoke Housing & Armor Cheeks
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.036 * S, 2, L.smooth));
  const yokeMesh = markNamedPart(makeMesh('clamp_yoke_body', yokeGeo, matPrimary));
  yokeMesh.position.set(0, L.yokeY, 0);
  chassisPivot.add(yokeMesh);
  yokeGeo.dispose();

  const cheekPts = [
    [-0.20 * S, -0.16 * S], [0.20 * S, -0.16 * S],
    [0.24 * S, 0.02 * S], [0.16 * S, 0.16 * S],
    [-0.16 * S, 0.16 * S], [-0.24 * S, 0.02 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.048 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1
  }));
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S],
    [0.048 * S, 0.026 * S], [0.048 * S, 0.095 * S], [0, 0.095 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const cheek = makeMesh(`clamp_side_cheek_${side}`, cheekGeo, matFrame);
    cheek.position.set(sgn * (L.yokeW * 0.5 + 0.014 * S), L.yokeY - 0.01 * S, 0);
    chassisPivot.add(cheek);

    const portFlange = makeMesh(`clamp_umbilical_port_${side}`, flangeGeo, matChrome);
    portFlange.rotation.z = -sgn * Math.PI * 0.5;
    portFlange.position.set(sgn * (L.yokeW * 0.5 + 0.032 * S), L.yokeY + 0.055 * S, -0.08 * S);
    chassisPivot.add(portFlange);
  }
  cheekGeo.dispose();
  flangeGeo.dispose();

  // Front recessed control bay & dual bumper guards
  const frontBayGeo = makeRecessedPanel(L.yokeW * 0.54, 0.14 * S, 0.055 * S, 0.022 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const frontBay = makeMesh('clamp_front_bay', frontBayGeo, matFrame);
  frontBay.position.set(0, L.yokeY + 0.04 * S, L.yokeD * 0.5 + 0.008 * S);
  chassisPivot.add(frontBay);
  frontBayGeo.dispose();

  const statusBarGeo = makeRoundedBox(L.yokeW * 0.34, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const statusBar = makeMesh('clamp_front_status_bar', statusBarGeo, matGlow, false);
  statusBar.position.set(0, L.yokeY + 0.04 * S, L.yokeD * 0.5 + 0.022 * S);
  chassisPivot.add(statusBar);
  statusBarGeo.dispose();

  // Rear cooling fins on -Z face (back_34 detail)
  const finGeo = makeRoundedBox(L.yokeW * 0.66, 0.024 * S, 0.062 * S, 0.006 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`clamp_rear_fin_${i + 1}`, finGeo, matFrame);
    fin.position.set(0, L.yokeY - 0.095 * S + i * 0.062 * S, -L.yokeD * 0.5 - 0.018 * S);
    chassisPivot.add(fin);
  }
  finGeo.dispose();

  // Front hazard nameplate decal
  const matHazardDecal = makeCanvasDecal('mat_clamp_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A122';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 6, 22);
      ctx2d.lineTo(x - 20, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E0A122';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 26, w - 12, h - 32);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAG-CLAMP 40T', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('clamp_front_stencil', yokeMesh, matHazardDecal, [L.yokeW * 0.52, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.092 * S],
    surfaceOffset: 0.005 * S,
    parent: chassisPivot
  });

  // 4. Concentric Electromagnetic Induction Rotor (Y-axis spinning mechanism)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.coilY, L.jawZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorDrumGeo = makeLatheProfile([
    [0, -0.075 * S], [L.rCoil * 0.88, -0.075 * S], [L.rCoil, -0.052 * S],
    [L.rCoil, 0.052 * S], [L.rCoil * 0.86, 0.075 * S], [0, 0.075 * S]
  ], 18);
  rotorPivot.add(markNamedPart(makeMesh('clamp_induction_drum', rotorDrumGeo, matCoil)));
  rotorDrumGeo.dispose();

  const coilRingGeo = new THREE.TorusGeometry(L.rCoil * 1.02, 0.018 * S, 8, 20);
  coilRingGeo.rotateX(Math.PI * 0.5);
  for (const [idx, ry] of [[-0.032 * S], [0.032 * S]].entries()) {
    const ring = makeMesh(`clamp_coil_ring_${idx + 1}`, coilRingGeo, matChrome);
    ring.position.set(0, ry[0], 0);
    rotorPivot.add(ring);
  }
  coilRingGeo.dispose();

  const vaneGeo = makeRoundedBox(0.026 * S, 0.095 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (let v = 0; v < 4; v++) {
    const ang = (v * Math.PI) * 0.5;
    const vane = makeMesh(`clamp_rotor_vane_${v + 1}`, vaneGeo, matCoil);
    vane.position.set(Math.sin(ang) * (L.rCoil * 0.96), 0, Math.cos(ang) * (L.rCoil * 0.96));
    vane.rotation.y = ang;
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  // 5. Standard Energy Core Node (Underside Magnetic Field Emitter)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.coreY, L.jawZ], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y']
  }));

  const emitterRingGeo = new THREE.TorusGeometry(L.rCoil * 0.72, 0.018 * S, 8, 18);
  emitterRingGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('clamp_flux_emitter_ring', emitterRingGeo, matGlow, false));
  emitterRingGeo.dispose();

  const emitterCapGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rCoil * 0.55, -0.028 * S], [L.rCoil * 0.68, 0.012 * S], [0, 0.012 * S]
  ], 16);
  corePivot.add(makeMesh('clamp_flux_emitter_lens', emitterCapGeo, matFrame));
  emitterCapGeo.dispose();

  // 6. Overhead Crane Swivel Shackle (360-deg Yaw, centered at X=0, Z=0)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.swivelY, 0], {
    role: 'swivel_shackle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const swivelCollarGeo = makeLatheProfile([
    [0, -0.025 * S], [0.135 * S, -0.025 * S], [0.135 * S, 0.035 * S],
    [0.095 * S, 0.065 * S], [0.095 * S, 0.11 * S], [0, 0.11 * S]
  ], 16);
  turretYawPivot.add(makeMesh('clamp_swivel_collar', swivelCollarGeo, matFrame));
  swivelCollarGeo.dispose();

  const shackleBowGeo = new THREE.TorusGeometry(L.rShackle, 0.026 * S, 10, 18, Math.PI * 1.25);
  const shackleBow = markNamedPart(makeMesh('clamp_crane_shackle', shackleBowGeo, matChrome));
  shackleBow.position.set(0, 0.175 * S, 0);
  shackleBow.rotation.z = -Math.PI * 0.125;
  turretYawPivot.add(shackleBow);
  shackleBowGeo.dispose();

  const shacklePinGeo = makeLatheProfile([
    [0, -0.145 * S], [0.026 * S, -0.145 * S], [0.026 * S, 0.145 * S], [0, 0.145 * S]
  ], 10);
  shacklePinGeo.rotateZ(Math.PI * 0.5);
  const shacklePin = makeMesh('clamp_shackle_pin', shacklePinGeo, matCoil);
  shacklePin.position.set(0, 0.115 * S, 0);
  turretYawPivot.add(shacklePin);
  shacklePinGeo.dispose();

  // 7. Twin Articulated Clamping Jaws + Telescoping Hydraulic Pistons
  const baseJawPts = [
    [-0.055 * S, 0.05 * S],
    [0.055 * S, 0.05 * S],
    [0.125 * S, -0.14 * S],
    [0.115 * S, -0.36 * S],
    [-0.075 * S, -0.50 * S],
    [-0.095 * S, -0.42 * S],
    [0.022 * S, -0.32 * S],
    [0.025 * S, -0.14 * S]
  ];
  const pinCapGeo = makeLatheProfile([
    [0, -0.135 * S], [0.044 * S, -0.135 * S], [0.044 * S, 0.135 * S], [0, 0.135 * S]
  ], 12);
  pinCapGeo.rotateX(Math.PI * 0.5);
  const gripPadGeo = makeRoundedBox(0.036 * S, 0.125 * S, 0.175 * S, 0.008 * S, 1, 2.5);
  const magPuckGeo = makeLatheProfile([
    [0, -0.020 * S], [0.044 * S, -0.020 * S], [0.044 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  magPuckGeo.rotateZ(Math.PI * 0.5);
  const clevisGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.088 * S, 0.010 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${side}_pivot`, chassisPivot, [sgn * L.jawPivotX, L.jawPivotY, L.jawZ], {
      role: 'clamp_jaw',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sgn > 0 ? { z: [-8, 30] } : { z: [-30, 8] },
      defaultOpenRatio: clampOpen
    }));

    const jawOffset = makeOffsetGroup(jawPivot, `jaw_${side}_offset`, {
      rot: [0, 0, sgn * clampOpen * 0.45]
    });

    const pts = sgn > 0
      ? baseJawPts
      : baseJawPts.map(([px, py]) => [-px, py]).reverse();
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.21 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
    }));
    jawOffset.add(markNamedPart(makeMesh(`clamp_jaw_arm_${side}`, jawGeo, matFrame)));
    jawGeo.dispose();

    jawOffset.add(makeMesh(`clamp_jaw_pin_${side}`, pinCapGeo, matChrome));

    const gripPad = makeMesh(`clamp_jaw_grip_${side}`, gripPadGeo, matRubber);
    gripPad.position.set(-sgn * 0.078 * S, -0.435 * S, 0);
    gripPad.rotation.z = sgn * 0.42;
    jawOffset.add(gripPad);

    const magPuck = makeMesh(`clamp_jaw_puck_${side}`, magPuckGeo, matCoil);
    magPuck.position.set(-sgn * 0.086 * S, -0.44 * S, 0);
    magPuck.rotation.z = sgn * 0.42;
    jawOffset.add(magPuck);

    const clevis = makeMesh(`clamp_jaw_clevis_${side}`, clevisGeo, matPrimary);
    clevis.position.set(sgn * 0.115 * S, -0.18 * S, 0);
    jawOffset.add(clevis);

    buildTelescopingPiston(
      `jaw_piston_${side}`,
      chassisPivot,
      [sgn * (L.yokeW * 0.46), L.yokeY + 0.11 * S, L.jawZ],
      jawOffset,
      [sgn * 0.115 * S, -0.18 * S, 0],
      [0.032 * S, 0.018 * S],
      { cylinder: matPrimary, rod: matChrome },
      { embed: 0.016 * S, maxStrokeRatio: 1.55 }
    );
  }
  pinCapGeo.dispose();
  gripPadGeo.dispose();
  magPuckGeo.dispose();
  clevisGeo.dispose();

  // 8. Optional Asymmetric Telemetry Pod & Strobe Beacon (strictly outside 360-deg swivel sweep)
  if (hasTelemetryBeacon) {
    const podX = L.yokeW * 0.5 + 0.14 * S;
    const podY = L.yokeY + 0.04 * S;
    const podZ = -0.22 * S;

    makeStrutBetween(
      'clamp_telemetry_arm',
      [L.yokeW * 0.44, L.yokeY + 0.02 * S, -0.18 * S],
      [podX, podY, podZ],
      0.022 * S,
      matFrame,
      { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
    );

    const podBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.14 * S, 0.018 * S, 2, L.smooth));
    const podBox = markNamedPart(makeMesh('clamp_telemetry_pod', podBoxGeo, matFrame));
    podBox.position.set(podX, podY, podZ);
    chassisPivot.add(podBox);
    podBoxGeo.dispose();

    const gaugeDrumGeo = makeLatheProfile([
      [0, -0.024 * S], [L.rGauge, -0.024 * S], [L.rGauge, 0.024 * S], [0, 0.024 * S]
    ], 16);
    gaugeDrumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = makeMesh('clamp_flux_gauge_housing', gaugeDrumGeo, matChrome);
    gaugeDrum.position.set(podX, podY, podZ + 0.075 * S);
    chassisPivot.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_clamp_flux_gauge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151920';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.95);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.74, h * 0.30);
      ctx2d.stroke();
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FLUX', w * 0.5, h * 0.78, w * 0.6);
    }, {
      width: 256, height: 256, clipCircle: true,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });

    mountSurfaceDecal('clamp_flux_gauge_face', gaugeDrum, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: chassisPivot
    });

    const beaconNeckGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.044 * S, 0.032 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const beaconNeck = makeMesh('clamp_beacon_neck', beaconNeckGeo, matPrimary);
    beaconNeck.position.set(podX, podY + 0.085 * S, podZ);
    chassisPivot.add(beaconNeck);
    beaconNeckGeo.dispose();

    const beaconDome = makeMesh('clamp_status_beacon', new THREE.SphereGeometry(0.042 * S, 12, 8), matGlow, false);
    beaconDome.position.set(podX, podY + 0.145 * S, podZ);
    chassisPivot.add(beaconDome);
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('port_a', chassisPivot, [-(L.yokeW * 0.5 + 0.125 * S), L.yokeY + 0.055 * S, -0.08 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', chassisPivot, [L.yokeW * 0.5 + 0.125 * S, L.yokeY + 0.055 * S, -0.08 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('claw_tip', chassisPivot, [0, L.coreY - 0.12 * S, L.jawZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', turretYawPivot, [0, 0.28 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, anvilMesh], {
    name: 'col_clamp_dock_base',
    type: 'box',
    parentNode: chassisPivot,
    layer: 'mechanism'
  });
  addAutoCollider([yokeMesh, shackleBow], {
    name: 'col_clamp_yoke_upper',
    type: 'box',
    parentNode: chassisPivot,
    layer: 'mechanism'
  });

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