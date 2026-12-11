// Asset: magnetic_cargo_clamp | Pack: factory_pack | OpenPoly3D V1.0 Recipe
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
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'articulated_clamp', 'pipe_ports', 'magnetic_capture'],
  sceneTags: ['magnetic', 'cargo', 'clamp', 'crane', 'factory', 'industrial', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left hydraulic and power conduit flange for industrial piping',
    port_b: 'Right hydraulic and power conduit flange for industrial piping',
    claw_tip: 'Central magnetic capture zone beneath the electromagnetic core',
    top_stack: 'Top hoist gantry mounting point for crane hooks or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'orbital_steel', 'foundry_crimson']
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasAuxCoils: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clampOpen: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Mag-Clamp',
      values: { colorway: 'hazard_yellow', accentColor: '', jawSpan: 1.0, hasAuxCoils: true, clampOpen: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Light Gripper',
      values: { colorway: 'orbital_steel', accentColor: '', jawSpan: 0.85, hasAuxCoils: false, clampOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 40T Dock Clamp',
      values: { colorway: 'foundry_crimson', accentColor: '', jawSpan: 1.20, hasAuxCoils: true, clampOpen: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Flux Night Shift',
      values: { colorway: 'orbital_steel', accentColor: '#00E5FF', jawSpan: 1.05, hasAuxCoils: true, clampOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Stripped Frame',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', jawSpan: 1.15, hasAuxCoils: false, clampOpen: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'overhead_gantry_winch',
    'armored_cargo_container',
    'hydraulic_dock_bumper',
    'industrial_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'orbital_steel', 'foundry_crimson'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawSpan = clamp(options.jawSpan, 0.85, 1.20, 1.0);
  const hasAuxCoils = options.hasAuxCoils !== undefined ? Boolean(options.hasAuxCoils) : true;
  const clampOpen = clamp(options.clampOpen, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawSpan, hasAuxCoils, clampOpen, nightMode, scale: S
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
    hazard_yellow:   { housing: '#E5A924', frame: '#363D47', coil: '#D49240', chrome: '#C6D1DC', base: '#252931', glow: '#00E5FF' },
    orbital_steel:   { housing: '#6C7D8E', frame: '#2E3540', coil: '#B8C4D0', chrome: '#DCE4EC', base: '#1E232B', glow: '#3FB950' },
    foundry_crimson: { housing: '#B83B3B', frame: '#333842', coil: '#D4A24C', chrome: '#C2CCD6', base: '#24272E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.5;
  const weatherVal = roleProfile ? roleProfile.weatheringPreset : 'subtle';

  const baseW = 1.38 * jawSpan * S;
  const baseH = 0.14 * S;
  const baseD = 0.96 * S;
  const housingW = 0.94 * jawSpan * S;
  const housingH = 0.56 * S;
  const housingD = 0.68 * S;
  const housingY = baseH + 0.54 * S;
  const rotorY = housingY - housingH * 0.5 - 0.06 * S;
  const coreY = rotorY - 0.09 * S;
  const rRotor = 0.25 * S;
  const rCore = 0.16 * S;
  const jawPivotX = housingW * 0.5 + 0.02 * S;
  const jawPivotY = housingY - 0.04 * S;
  const jawLen = 0.48 * S;
  const jawThick = 0.14 * S;
  const pistonAnchorX = housingW * 0.34;
  const pistonAnchorY = housingY + housingH * 0.42;
  const jawPistonLocalX = 0.16 * S;
  const jawPistonLocalY = -0.14 * S;
  const bridgeTopY = housingY + housingH * 0.5 + 0.24 * S;
  const rFlange = 0.11 * S;
  const rGauge = 0.095 * S;
  const rBeacon = 0.058 * S;
  const rPin = 0.052 * S;
  const openRad = clampOpen * 0.66;

  const L = strictLayout({
    S, jawSpan, baseW, baseH, baseD,
    housingW, housingH, housingD, housingY,
    rotorY, coreY, rRotor, rCore,
    jawPivotX, jawPivotY, jawLen, jawThick,
    pistonAnchorX, pistonAnchorY, jawPistonLocalX, jawPistonLocalY,
    bridgeTopY, rFlange, rGauge, rBeacon, rPin, openRad
  });

  const matBase = makeMat('mat_clamp_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: weatherVal
  });
  const matHousing = makeMat('mat_clamp_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.52, microKind: 'panel_lines', weathering: weatherVal
  });
  const matFrame = makeMat('mat_clamp_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, weathering: weatherVal
  });
  const matCoil = makeMat('mat_clamp_coil', 'metal_hardware', {
    color: pal.coil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matChrome = makeMat('mat_clamp_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlow = makeMat('mat_clamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_clamp_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.78, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 11;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TESLA', w * 0.5, h * 0.78, w * 0.62);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_clamp_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(36, 16, w - 72, h - 32);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 16, w - 72, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAG-LOCK 40T', w * 0.5, h * 0.52, w - 92);
  }, { width: 256, height: 96, roughness: 0.44, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clamp_housing) matByName.mat_clamp_housing.color.set(p.housing);
    if (matByName.mat_clamp_frame) matByName.mat_clamp_frame.color.set(p.frame);
    if (matByName.mat_clamp_coil) matByName.mat_clamp_coil.color.set(p.coil);
    if (matByName.mat_clamp_chrome) matByName.mat_clamp_chrome.color.set(p.chrome);
    if (matByName.mat_clamp_base) matByName.mat_clamp_base.color.set(p.base);
    if (matByName.mat_clamp_glow) {
      matByName.mat_clamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clamp_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_clamp_glow, gHex, 1.55);
    }
    if (matByName.mat_clamp_gauge_decal) {
      setDayEmissive(matByName.mat_clamp_gauge_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_clamp_gauge_decal, gHex, 1.15);
    }
  });

  const basePlinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, smoothVal);
  const basePlinth = markNamedPart(makeMesh('clamp_deck_plinth', basePlinthGeo, matBase));
  basePlinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const cradleWellGeo = makeRecessedPanel(L.baseW * 0.72, 0.055 * S, L.baseD * 0.66, 0.055 * S, 0.036 * S, 0.010 * S, { upAxis: '+y' });
  const cradleWell = markNamedPart(makeMesh('clamp_dock_cradle', cradleWellGeo, matFrame));
  cradleWell.position.set(0, L.baseH + 0.022 * S, 0);
  animGroup.add(cradleWell);
  cradleWellGeo.dispose();

  const tieLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.012 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`clamp_tie_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tieLugGeo, matFrame);
      lug.position.set(sx * (L.baseW * 0.44), L.baseH + 0.018 * S, sz * (L.baseD * 0.40));
      animGroup.add(lug);

      const bolt = makeMesh(`clamp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.042 * S, sz * (L.baseD * 0.40));
      animGroup.add(bolt);
    }
  }
  tieLugGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.housingY - L.baseH + 0.04 * S, 0.16 * S, 0.018 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const pillar = makeMesh(`clamp_cradle_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matFrame);
    pillar.position.set(sx * (L.housingW * 0.36), L.baseH + (L.housingY - L.baseH) * 0.5 - 0.01 * S, -L.baseD * 0.28);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, smoothVal));
  const housing = markNamedPart(makeMesh('clamp_main_housing', housingGeo, matHousing));
  housing.position.set(0, L.housingY, 0);
  animGroup.add(housing);
  housingGeo.dispose();

  const frontBayGeo = makeRecessedPanel(L.housingW * 0.72, L.housingH * 0.46, 0.065 * S, 0.036 * S, 0.038 * S, 0.010 * S, { face: '+z' });
  const frontBay = markNamedPart(makeMesh('clamp_front_console', frontBayGeo, matFrame));
  frontBay.position.set(0, L.housingY + 0.08 * S, L.housingD * 0.5 + 0.014 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  mountSurfaceDecal('clamp_hazard_stencil', housing, matHazardDecal, [L.housingW * 0.62, 0.145 * S], {
    face: '+z',
    offsetUV: [0, -0.155 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const gaugePodGeo = makeLatheProfile([
    [0, -0.025 * S], [L.rGauge * 1.16, -0.025 * S],
    [L.rGauge * 1.16, 0.022 * S], [L.rGauge * 1.04, 0.036 * S], [0, 0.036 * S]
  ], 16);
  gaugePodGeo.rotateX(Math.PI * 0.5);
  const gaugePod = markNamedPart(makeMesh('clamp_flux_gauge_pod', gaugePodGeo, matFrame));
  gaugePod.position.set(-L.housingW * 0.16, L.housingY + 0.08 * S, L.housingD * 0.5 + 0.038 * S);
  animGroup.add(gaugePod);
  gaugePodGeo.dispose();

  mountSurfaceDecal('clamp_flux_gauge_dial', gaugePod, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 1.02, 0.013 * S, 8, 16);
  const gaugeRim = makeMesh('clamp_flux_gauge_rim', gaugeRimGeo, matCoil);
  gaugeRim.position.set(-L.housingW * 0.16, L.housingY + 0.08 * S, L.housingD * 0.5 + 0.072 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.18 * S, 0.038 * S, 0.024 * S, 0.008 * S, 1, 2.5);
  const statusBar = makeMesh('clamp_front_status_bar', statusBarGeo, matGlow, false);
  statusBar.position.set(L.housingW * 0.16, L.housingY + 0.08 * S, L.housingD * 0.5 + 0.036 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  const finGeo = makeRoundedBox(L.housingW * 0.78, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`clamp_rear_fin_${i + 1}`, finGeo, matFrame);
    fin.position.set(0, L.housingY - 0.14 * S + i * 0.095 * S, -L.housingD * 0.5 - 0.028 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const bridgeLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.22 * S, 0.016 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const leg = makeMesh(`clamp_gantry_leg_${sx > 0 ? 'l' : 'r'}`, bridgeLegGeo, matFrame);
    leg.position.set(sx * (L.housingW * 0.30), L.housingY + L.housingH * 0.5 + 0.10 * S, 0);
    animGroup.add(leg);
  }
  bridgeLegGeo.dispose();

  const bridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.74, 0.095 * S, 0.24 * S, 0.020 * S, 2, smoothVal));
  const bridgeBeam = markNamedPart(makeMesh('clamp_hoist_bridge', bridgeBeamGeo, matHousing));
  bridgeBeam.position.set(0, L.bridgeTopY - 0.035 * S, 0);
  animGroup.add(bridgeBeam);
  bridgeBeamGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.11 * S, 0.026 * S, 10, 18, Math.PI * 1.25);
  const shackle = markNamedPart(makeMesh('clamp_hoist_shackle', shackleGeo, matChrome));
  shackle.rotation.z = -Math.PI * 0.125;
  shackle.position.set(0, L.bridgeTopY + 0.065 * S, 0);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const shacklePinGeo = makeLatheProfile([[0, -0.14 * S], [0.028 * S, -0.14 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 10);
  shacklePinGeo.rotateZ(Math.PI * 0.5);
  const shacklePin = makeMesh('clamp_hoist_pin', shacklePinGeo, matCoil);
  shacklePin.position.set(0, L.bridgeTopY + 0.018 * S, 0);
  animGroup.add(shacklePin);
  shacklePinGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.25, 0.038 * S],
    [L.rBeacon * 0.92, 0.064 * S], [0, 0.064 * S]
  ], 12);
  const beaconBase = makeMesh('clamp_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(L.housingW * 0.36, L.housingY + L.housingH * 0.5 - 0.008 * S, 0.18 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
  const beaconDome = markNamedPart(makeMesh('clamp_status_beacon', beaconDomeGeo, matGlow, false));
  beaconDome.position.set(L.housingW * 0.36, L.housingY + L.housingH * 0.5 + 0.072 * S, 0.18 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const boxManualGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.16 * S, 0.018 * S, 1, 2.5));
  const boxManual = markNamedPart(makeMesh('clamp_release_box', boxManualGeo, matFrame));
  boxManual.position.set(-L.housingW * 0.36, L.housingY + L.housingH * 0.5 + 0.07 * S, -0.14 * S);
  animGroup.add(boxManual);
  boxManualGeo.dispose();

  const crankHandleGeo = makeTaperedTube([
    [-L.housingW * 0.36, L.housingY + L.housingH * 0.5 + 0.15 * S, -0.14 * S],
    [-L.housingW * 0.36, L.housingY + L.housingH * 0.5 + 0.24 * S, -0.14 * S],
    [-L.housingW * 0.36 - 0.09 * S, L.housingY + L.housingH * 0.5 + 0.24 * S, -0.14 * S]
  ], 0.018 * S, 12, 8);
  animGroup.add(makeMesh('clamp_release_crank', crankHandleGeo, matChrome));
  crankHandleGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange * 1.38, 0], [L.rFlange * 1.38, 0.036 * S],
    [L.rFlange * 1.02, 0.036 * S], [L.rFlange * 1.02, 0.14 * S], [0, 0.14 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`clamp_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.housingW * 0.5 - 0.02 * S), L.housingY + 0.12 * S, -0.18 * S);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rRotor, L.rRotor * 0.80, 0.48),
    0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
  ));
  rotorPivot.add(markNamedPart(makeMesh('clamp_flux_rotor', rotorCogGeo, matCoil)));
  rotorCogGeo.dispose();

  const rotorCollarGeo = makeLatheProfile([
    [0, -0.075 * S], [L.rRotor * 0.56, -0.075 * S],
    [L.rRotor * 0.62, 0.075 * S], [0, 0.075 * S]
  ], 14);
  rotorPivot.add(makeMesh('clamp_rotor_collar', rotorCollarGeo, matFrame));
  rotorCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreLensGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rCore * 0.78, -0.055 * S],
    [L.rCore, 0], [L.rCore * 0.86, 0.055 * S], [0, 0.055 * S]
  ], 16);
  corePivot.add(markNamedPart(makeMesh('clamp_mag_core', coreLensGeo, matGlow, false)));
  coreLensGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.016 * S, 8, 18);
  coreRingGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('clamp_core_shroud', coreRingGeo, matChrome));
  coreRingGeo.dispose();

  const jawShapePts = [
    [-0.06 * S, 0.08 * S],
    [0.14 * S, 0.08 * S],
    [0.24 * S, -0.10 * S],
    [0.22 * S, -0.36 * S],
    [0.06 * S, -L.jawLen],
    [-0.05 * S, -L.jawLen + 0.03 * S],
    [0.08 * S, -0.32 * S],
    [0.08 * S, -0.12 * S],
    [-0.06 * S, -0.04 * S]
  ];
  const jawPadGeo = makeRoundedBox(0.055 * S, 0.18 * S, L.jawThick * 0.86, 0.012 * S, 1, 2.4);
  const trunnionPinGeo = makeLatheProfile([
    [0, -L.jawThick * 0.68], [L.rPin, -L.jawThick * 0.68],
    [L.rPin, L.jawThick * 0.68], [0, L.jawThick * 0.68]
  ], 12);
  trunnionPinGeo.rotateX(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, animGroup, [sgn * L.jawPivotX, L.jawPivotY, 0], {
      role: 'clamp_jaw',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sgn > 0 ? { z: [-8, 48] } : { z: [-48, 8] },
      defaultOpenRatio: clampOpen
    }));

    const jawOffset = makeOffsetGroup(jawPivot, `jaw_${tag}_offset`, { rot: [0, 0, sgn * L.openRad] });

    const sidePts = sgn > 0 ? jawShapePts : jawShapePts.map(([px, py]) => [-px, py]).reverse();
    const jawArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePts, L.jawThick, 0.014 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
    }));
    const jawArm = markNamedPart(makeMesh(`clamp_jaw_arm_${tag}`, jawArmGeo, matFrame));
    jawOffset.add(jawArm);
    jawArmGeo.dispose();

    const jawStripeGeo = makeRoundedBox(0.065 * S, 0.16 * S, L.jawThick + 0.014 * S, 0.010 * S, 1, 2.6);
    const jawStripe = makeMesh(`clamp_jaw_armor_${tag}`, jawStripeGeo, matHousing);
    jawStripe.position.set(sgn * 0.16 * S, -0.22 * S, 0);
    jawOffset.add(jawStripe);
    jawStripeGeo.dispose();

    const jawPad = makeMesh(`clamp_jaw_pad_${tag}`, jawPadGeo, matBase);
    jawPad.position.set(sgn * 0.04 * S, -0.37 * S, 0);
    jawPad.rotation.z = sgn * 0.34;
    jawOffset.add(jawPad);

    const pin = makeMesh(`clamp_jaw_pin_${tag}`, trunnionPinGeo, matCoil);
    jawOffset.add(pin);

    buildTelescopingPiston(
      `clamp_piston_${tag}`,
      animGroup,
      [sgn * L.pistonAnchorX, L.pistonAnchorY, 0],
      jawOffset,
      [sgn * L.jawPistonLocalX, L.jawPistonLocalY, 0],
      [0.036 * S, 0.022 * S],
      { cylinder: matFrame, rod: matChrome },
      { embed: 0.02 * S, maxStrokeRatio: 1.65 }
    );

    addAutoCollider(jawOffset, {
      name: `col_clamp_jaw_${tag}`,
      type: 'box',
      parentNode: jawOffset,
      layer: 'mechanism'
    });
  }
  jawPadGeo.dispose();
  trunnionPinGeo.dispose();

  if (hasAuxCoils) {
    const capDrumGeo = makeLatheProfile([
      [0, -0.14 * S], [0.095 * S, -0.14 * S], [0.105 * S, -0.11 * S],
      [0.105 * S, 0.11 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    capDrumGeo.rotateX(Math.PI * 0.5);

    const capRingGeo = new THREE.TorusGeometry(0.106 * S, 0.012 * S, 8, 16);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const podX = sgn * (L.housingW * 0.5 + 0.09 * S);
      const podY = L.housingY + 0.10 * S;
      const podZ = 0.22 * S;

      const drum = markNamedPart(makeMesh(`clamp_aux_coil_${tag}`, capDrumGeo, matCoil));
      drum.position.set(podX, podY, podZ);
      animGroup.add(drum);

      const band = makeMesh(`clamp_aux_coil_band_${tag}`, capRingGeo, matFrame);
      band.position.set(podX, podY, podZ);
      animGroup.add(band);

      makeStrutBetween(
        `clamp_aux_brace_${tag}`,
        [sgn * (L.housingW * 0.44), podY, podZ],
        [podX, podY, podZ],
        0.028 * S,
        matFrame,
        { embed: 0.02 * S, parent: animGroup }
      );

      const conduitGeo = makeTaperedTube([
        [podX, podY + 0.07 * S, podZ - 0.04 * S],
        [podX, podY + 0.16 * S, podZ - 0.12 * S],
        [sgn * (L.housingW * 0.42), L.housingY + L.housingH * 0.46, 0.06 * S]
      ], 0.018 * S, 12, 8);
      animGroup.add(makeMesh(`clamp_aux_conduit_${tag}`, conduitGeo, matBase));
      conduitGeo.dispose();
    }
    capDrumGeo.dispose();
    capRingGeo.dispose();
  }

  boltGeo.dispose();

  addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.12 * S, L.housingY + 0.12 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.12 * S, L.housingY + 0.12 * S, -0.18 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('claw_tip', animGroup, [0, L.baseH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bridgeTopY + 0.17 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([basePlinth, housing, bridgeBeam], {
    name: 'col_clamp_chassis',
    type: 'box',
    parentNode: animGroup,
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