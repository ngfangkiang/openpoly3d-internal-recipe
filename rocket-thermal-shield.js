// Asset: rocket_thermal_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Ablative hexagonal-tile rocket reentry heat shield on rotary gimbal service cradle

export const meta = {
  id: 'rocket_thermal_shield',
  name: 'Rocket Thermal Shield',
  pack: 'space_pack',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['rocket', 'thermal', 'shield', 'space', 'aerospace', 'machinery', 'reentry', 'heatshield'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic coolant manifold port on rear gimbal drive housing',
    port_b: 'Right cryogenic coolant manifold port on rear gimbal drive housing',
    thermal_apex: 'Front stagnation apex on rotating shield dome for reentry plasma or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carbon_ablative',
      options: ['carbon_ablative', 'orbital_ceramic', 'lunar_gold_foil']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileCount: {
      type: 'number',
      group: 'proportion',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasAeroFlaps: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carbon Ablative Shield',
      values: { colorway: 'carbon_ablative', accentColor: '', tileCount: 12, hasAeroFlaps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 8-Tile Test Dish',
      values: { colorway: 'orbital_ceramic', accentColor: '', tileCount: 8, hasAeroFlaps: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Lunar Gold Shield',
      values: { colorway: 'lunar_gold_foil', accentColor: '', tileCount: 16, hasAeroFlaps: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Reentry Thermal Active',
      values: { colorway: 'carbon_ablative', accentColor: '#FF6B2B', tileCount: 12, hasAeroFlaps: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Orbital Ceramic',
      values: { colorway: 'orbital_ceramic', accentColor: '#00E5FF', tileCount: 14, hasAeroFlaps: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orbital_docking_collar',
    'cryo_propellant_manifold',
    'lander_thruster_nozzle',
    'solar_array_gimbal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carbon_ablative', 'orbital_ceramic', 'lunar_gold_foil'], 'carbon_ablative');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileCount = clampInt(options.tileCount, 8, 16, 12);
  const hasAeroFlaps = options.hasAeroFlaps !== undefined ? Boolean(options.hasAeroFlaps) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, tileCount, hasAeroFlaps, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    carbon_ablative: { tile: '#343A44', tileAlt: '#464E5C', frame: '#4C5666', ring: '#B8C4D0', base: '#252932', glow: '#FF9E2C' },
    orbital_ceramic: { tile: '#DCE4EC', tileAlt: '#B6C2CE', frame: '#3A424E', ring: '#7E8C9E', base: '#232830', glow: '#00E5FF' },
    lunar_gold_foil: { tile: '#3A3632', tileAlt: '#52493E', frame: '#444A54', ring: '#D4A24C', base: '#24272E', glow: '#FF6B2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.carbon_ablative;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.45,
    baseW: 1.48 * S,
    baseH: 0.16 * S,
    baseD: 0.96 * S,
    axleY: 1.04 * S,
    shieldZ: 0.18 * S,
    rShield: 0.66 * S,
    rRingOuter: 0.71 * S,
    rRingInner: 0.61 * S,
    rHub: 0.19 * S,
    gantryZ: -0.22 * S,
    stanchionX: 0.44 * S,
    rGauge: 0.105 * S
  });

  const matBase = makeMat('mat_shield_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matFrame = makeMat('mat_shield_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85, microKind: 'panel_lines'
  });
  const matTrimStatic = makeMat('mat_shield_trim_static', 'metal_hardware', {
    color: pal.ring, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTile = makeMat('mat_shield_tile', 'primary_surface', {
    color: pal.tile, roughness: 0.72, metalness: 0.06, microKind: 'carbon_weave', aoAxis: 'radial_z'
  });
  const matTileAlt = makeMat('mat_shield_tile_alt', 'secondary_trim', {
    color: pal.tileAlt, roughness: 0.64, metalness: 0.08, microKind: 'carbon_weave', aoAxis: 'radial_z'
  });
  const matRing = makeMat('mat_shield_ring', 'metal_hardware', {
    color: pal.ring, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matRearFrame = makeMat('mat_shield_rear_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
  });
  const matGlow = makeMat('mat_shield_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_shield_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E5268';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, w * 0.24, Math.PI * 1.1, Math.PI * 1.9);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EEF6';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TPS-09', w * 0.5, 58, w - 40);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('1650 C OK', w * 0.5, h - 34, w - 40);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_shield_pressure_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#FF5A36' : '#A9B8C8';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EEF6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_shield_base_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(12 + i * 24, 8, 12, 14);
      ctx2d.fillRect(w - 156 + i * 24, 8, 12, 14);
    }
    ctx2d.fillStyle = '#E6EEF6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HEAT SHIELD // TPS', w * 0.5, h * 0.72, w - 36);
  }, { width: 512, height: 96, roughness: 0.65, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carbon_ablative;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shield_base) matByName.mat_shield_base.color.set(p.base);
    if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
    if (matByName.mat_shield_rear_frame) matByName.mat_shield_rear_frame.color.set(p.frame);
    if (matByName.mat_shield_trim_static) matByName.mat_shield_trim_static.color.set(p.ring);
    if (matByName.mat_shield_ring) matByName.mat_shield_ring.color.set(p.ring);
    if (matByName.mat_shield_tile) matByName.mat_shield_tile.color.set(p.tile);
    if (matByName.mat_shield_tile_alt) matByName.mat_shield_tile_alt.color.set(p.tileAlt);
    if (matByName.mat_shield_beacon) {
      matByName.mat_shield_beacon.color.set(g);
      setDayEmissive(matByName.mat_shield_beacon, g, 0.28);
      setNightEmissive(matByName.mat_shield_beacon, g, 1.50);
    }
    if (matByName.mat_shield_telemetry_screen) {
      setDayEmissive(matByName.mat_shield_telemetry_screen, g, 0.22);
      setNightEmissive(matByName.mat_shield_telemetry_screen, g, 1.25);
    }
    if (matByName.mat_shield_pressure_gauge) {
      setDayEmissive(matByName.mat_shield_pressure_gauge, g, 0.18);
      setNightEmissive(matByName.mat_shield_pressure_gauge, g, 1.10);
    }
  });

  // 1. Ground Plinth, Anchor Feet & Front Stencil
  const baseSlab = markNamedPart(makeMesh(
    'shield_service_base',
    makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth),
    matBase
  ));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);

  mountSurfaceDecal('shield_base_stencil', baseSlab, matStencilDecal, [0.64 * S, 0.11 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.5));
  const boltGeo = makeRoundedBox(0.05 * S, 0.032 * S, 0.05 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shield_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.baseW * 0.43), L.baseH + 0.018 * S, sz * (L.baseD * 0.39));
      animGroup.add(foot);
      const bolt = makeMesh(`shield_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrimStatic);
      bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.048 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Rear A-Frame Gimbal Cradle & Slew Drive Housing
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.axleY - L.baseH + 0.08 * S, 0.18 * S, 0.018 * S, 2, L.smooth, 0.84));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`shield_gantry_post_${tag}`, stanchionGeo, matFrame));
    post.position.set(sx * L.stanchionX, L.baseH + (L.axleY - L.baseH) * 0.5, L.gantryZ);
    animGroup.add(post);

    makeStrutBetween(
      `shield_gantry_brace_${tag}`,
      [sx * (L.stanchionX + 0.16 * S), L.baseH, L.gantryZ - 0.14 * S],
      [sx * L.stanchionX, L.axleY - 0.16 * S, L.gantryZ],
      [0.036 * S, 0.030 * S],
      matFrame,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  stanchionGeo.dispose();

  const crossBeam = markNamedPart(makeMesh(
    'shield_gantry_crossbeam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionX * 2 + 0.12 * S, 0.16 * S, 0.22 * S, 0.022 * S, 2, L.smooth)),
    matFrame
  ));
  crossBeam.position.set(0, L.axleY, L.gantryZ);
  animGroup.add(crossBeam);

  const driveHousingGeo = makeLatheProfile([
    [0, -0.22 * S], [0.24 * S, -0.22 * S], [0.27 * S, -0.18 * S],
    [0.27 * S, 0.04 * S], [0.22 * S, 0.08 * S], [0.18 * S, 0.08 * S],
    [0.18 * S, 0.22 * S], [0, 0.22 * S]
  ], 18);
  driveHousingGeo.rotateX(Math.PI * 0.5);
  const driveHousing = markNamedPart(makeMesh('shield_drive_housing', driveHousingGeo, matFrame));
  driveHousing.position.set(0, L.axleY, L.gantryZ + 0.04 * S);
  animGroup.add(driveHousing);
  driveHousingGeo.dispose();

  const finGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.08 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`shield_rear_radiator_${i + 1}`, finGeo, matTrimStatic);
    fin.position.set(0, L.axleY - 0.12 * S + i * 0.08 * S, L.gantryZ - 0.19 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.14 * S, 0], [0.14 * S, 0.038 * S],
    [0.105 * S, 0.038 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`shield_coolant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrimStatic);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.stanchionX + 0.05 * S), L.axleY, L.gantryZ);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 3. Asymmetric Telemetry Console (-X) & Status Beacon (+X) + Gauge Pod (+X Front)
  const consoleStand = makeMesh('shield_console_pedestal', makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.016 * S, 1, 2.5), matFrame);
  consoleStand.position.set(-0.56 * S, L.baseH + 0.11 * S, -0.22 * S);
  animGroup.add(consoleStand);

  const consoleBody = markNamedPart(makeMesh(
    'shield_telemetry_console',
    makeRecessedPanel(0.28 * S, 0.26 * S, 0.14 * S, 0.026 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' }),
    matFrame
  ));
  consoleBody.position.set(-0.56 * S, L.baseH + 0.32 * S, -0.20 * S);
  animGroup.add(consoleBody);

  mountSurfaceDecal('shield_telemetry_display', consoleBody, matConsoleDecal, [0.21 * S, 0.19 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const gaugePod = makeMesh('shield_gauge_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.18 * S, 0.018 * S, 1, 2.5)), matFrame);
  gaugePod.position.set(0.54 * S, L.baseH + 0.10 * S, 0.18 * S);
  animGroup.add(gaugePod);

  const gaugeDialGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rGauge, -0.02 * S], [L.rGauge, 0.025 * S], [0, 0.025 * S]
  ], 18);
  gaugeDialGeo.rotateX(Math.PI * 0.5);
  const gaugeDial = markNamedPart(makeMesh('shield_gauge_bezel', gaugeDialGeo, matTrimStatic));
  gaugeDial.position.set(0.54 * S, L.baseH + 0.11 * S, 0.275 * S);
  animGroup.add(gaugeDial);
  gaugeDialGeo.dispose();

  mountSurfaceDecal('shield_gauge_face', gaugeDial, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const beaconMast = makeMesh('shield_beacon_mast', makeRoundedBox(0.055 * S, 0.22 * S, 0.055 * S, 0.010 * S, 1, 2.5), matFrame);
  beaconMast.position.set(L.stanchionX, L.axleY + 0.18 * S, L.gantryZ);
  const beaconDome = markNamedPart(makeMesh('shield_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 8), matGlow, false));
  beaconDome.position.set(L.stanchionX, L.axleY + 0.31 * S, L.gantryZ);
  animGroup.add(beaconMast, beaconDome);

  // 4. Rotating Thermal Shield Assembly (rotor_pivot centered at [0, axleY, shieldZ])
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.shieldZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const evalDomeZ = (r) => 0.19 * S - 0.145 * S * Math.pow(r / L.rShield, 2);

  // Primary Ablative Heat Shield Dish (closed watertight lathe rotated +Y -> +Z)
  const dishPairs = [
    [0, -0.075 * S],
    [L.rShield * 0.92, -0.075 * S],
    [L.rShield, -0.025 * S],
    [L.rShield, 0.045 * S]
  ];
  for (let i = 7; i >= 0; i--) {
    const r = (i / 8) * L.rShield;
    dishPairs.push([r, evalDomeZ(r)]);
  }
  const dishGeo = makeLatheProfile(dishPairs, 28);
  dishGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('shield_ablative_dish', dishGeo, matTile)));
  dishGeo.dispose();

  // Outer Machined Titanium Compression Collar (watertight beveled extrude with circular hole)
  const outerRingPts = makeCogPoints(tileCount, L.rRingOuter, L.rRingOuter - 0.032 * S, 0.48);
  const innerHolePts = [];
  const holeSegs = 24;
  for (let i = 0; i < holeSegs; i++) {
    const a = (i / holeSegs) * Math.PI * 2;
    innerHolePts.push([Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner]);
  }
  const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, 0.105 * S, 0.012 * S, {
    axis: 'z', holes: [innerHolePts], bevelSegments: 1
  }));
  const ringMesh = markNamedPart(makeMesh('shield_compression_ring', ringGeo, matRing));
  ringMesh.position.set(0, 0, -0.012 * S);
  rotorPivot.add(ringMesh);
  ringGeo.dispose();

  // Central Hexagonal Stagnation Cap
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexPts.push([Math.cos(a) * (0.165 * S), Math.sin(a) * (0.165 * S)]);
  }
  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const capMesh = markNamedPart(makeMesh('shield_stagnation_cap', capGeo, matTileAlt));
  capMesh.position.set(0, 0, evalDomeZ(0) - 0.002 * S);
  rotorPivot.add(capMesh);
  capGeo.dispose();

  // Inner & Outer Concentric Sculpted Ceramic TPS Tiles
  const innerCount = Math.max(6, Math.floor(tileCount * 0.5));
  const rInnerMid = 0.275 * S;
  const innerHalfLen = 0.088 * S;
  const innerSpan = (2 * Math.PI / innerCount) * 0.86;
  const innerTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-innerHalfLen, -(rInnerMid - innerHalfLen) * innerSpan * 0.5],
    [innerHalfLen, -(rInnerMid + innerHalfLen) * innerSpan * 0.5],
    [innerHalfLen, (rInnerMid + innerHalfLen) * innerSpan * 0.5],
    [-innerHalfLen, (rInnerMid - innerHalfLen) * innerSpan * 0.5]
  ], 0.030 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  const innerTilt = Math.atan2(0.29 * S * rInnerMid / (L.rShield * L.rShield), 1);
  const zInnerMid = evalDomeZ(rInnerMid) + 0.008 * S;
  for (let i = 0; i < innerCount; i++) {
    const ang = (i / innerCount) * Math.PI * 2;
    const tile = makeMesh(`shield_tile_inner_${i + 1}`, innerTileGeo, i % 2 === 0 ? matTile : matTileAlt);
    tile.rotation.order = 'ZYX';
    tile.rotation.set(0, innerTilt, ang);
    tile.position.set(Math.cos(ang) * rInnerMid, Math.sin(ang) * rInnerMid, zInnerMid);
    rotorPivot.add(tile);
  }
  innerTileGeo.dispose();

  const rOuterMid = 0.485 * S;
  const outerHalfLen = 0.105 * S;
  const outerSpan = (2 * Math.PI / tileCount) * 0.88;
  const outerTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-outerHalfLen, -(rOuterMid - outerHalfLen) * outerSpan * 0.5],
    [outerHalfLen, -(rOuterMid + outerHalfLen) * outerSpan * 0.5],
    [outerHalfLen, (rOuterMid + outerHalfLen) * outerSpan * 0.5],
    [-outerHalfLen, (rOuterMid - outerHalfLen) * outerSpan * 0.5]
  ], 0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  const outerTilt = Math.atan2(0.29 * S * rOuterMid / (L.rShield * L.rShield), 1);
  const zOuterMid = evalDomeZ(rOuterMid) + 0.008 * S;
  for (let i = 0; i < tileCount; i++) {
    const ang = (i / tileCount) * Math.PI * 2 + Math.PI / tileCount;
    const tile = makeMesh(`shield_tile_outer_${i + 1}`, outerTileGeo, i % 2 === 0 ? matTileAlt : matTile);
    tile.rotation.order = 'ZYX';
    tile.rotation.set(0, outerTilt, ang);
    tile.position.set(Math.cos(ang) * rOuterMid, Math.sin(ang) * rOuterMid, zOuterMid);
    rotorPivot.add(tile);
  }
  outerTileGeo.dispose();

  // Perimeter Thermal Sensor Diodes (<= 10% Emissive Accent Budget)
  const sensorGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.028 * S, 8);
  sensorGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const diode = makeMesh(`shield_thermal_sensor_${i + 1}`, sensorGeo, matGlow, false);
    diode.position.set(Math.cos(a) * (L.rRingInner + 0.045 * S), Math.sin(a) * (L.rRingInner + 0.045 * S), 0.044 * S);
    rotorPivot.add(diode);
  }
  sensorGeo.dispose();

  // Rear Structural Titanium Bulkhead Hub & 6 Radial Stiffener Ribs (Back-3/4 Polish)
  const rearHubGeo = makeLatheProfile([
    [0, -0.17 * S], [L.rHub * 0.85, -0.17 * S], [L.rHub, -0.14 * S],
    [L.rHub, -0.05 * S], [0, -0.05 * S]
  ], 18);
  rearHubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('shield_rear_slew_hub', rearHubGeo, matRearFrame)));
  rearHubGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 0.70, 0.040 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rib = makeMesh(`shield_rear_rib_${i + 1}`, ribGeo, matRearFrame);
    rib.rotation.z = a;
    rib.position.set(Math.cos(a) * (L.rShield * 0.54), Math.sin(a) * (L.rShield * 0.54), -0.095 * S);
    rotorPivot.add(rib);
  }
  ribGeo.dispose();

  // Optional Structure Knob: 4 Radial Aero-Brake Thermal Petals
  if (hasAeroFlaps) {
    const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.075 * S, -0.115 * S],
      [0.085 * S, -0.088 * S],
      [0.085 * S, 0.088 * S],
      [-0.075 * S, 0.115 * S]
    ], 0.034 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const knuckleGeo = makeRoundedBox(0.065 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.5);

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rFlap = L.rRingOuter + 0.045 * S;
      const flap = markNamedPart(makeMesh(`shield_aero_flap_${i + 1}`, flapGeo, matTileAlt));
      flap.rotation.order = 'ZYX';
      flap.rotation.set(0, 0.34, a);
      flap.position.set(Math.cos(a) * rFlap, Math.sin(a) * rFlap, -0.015 * S);
      rotorPivot.add(flap);

      for (const sOff of [-0.068 * S, 0.068 * S]) {
        const kn = makeMesh(`shield_flap_hinge_${i + 1}_${sOff > 0 ? 'a' : 'b'}`, knuckleGeo, matRing);
        kn.rotation.z = a;
        const rKn = L.rRingOuter - 0.018 * S;
        kn.position.set(
          Math.cos(a) * rKn - Math.sin(a) * sOff,
          Math.sin(a) * rKn + Math.cos(a) * sOff,
          -0.012 * S
        );
        rotorPivot.add(kn);
      }
    }
    flapGeo.dispose();
    knuckleGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.stanchionX + 0.21 * S), L.axleY, L.gantryZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.stanchionX + 0.21 * S, L.axleY, L.gantryZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('thermal_apex', rotorPivot, [0, 0, evalDomeZ(0) + 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([baseSlab, crossBeam, driveHousing], {
    name: 'col_shield_gantry',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_shield_dish',
    type: 'box',
    parentNode: rotorPivot,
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