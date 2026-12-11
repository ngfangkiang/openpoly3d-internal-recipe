// Asset: space_oxygen_cylinder | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'space_oxygen_cylinder',
  name: 'Space Oxygen Cylinder',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['space', 'oxygen', 'cylinder', 'tank', 'sci-fi', 'machinery', 'eva', 'life_support'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged high-pressure O2 manifold port for station or rover cryo-piping',
    port_b: 'Right flanged high-pressure O2 manifold port for daisy-chained supply lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'eva_cobalt', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cylinderHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.96,
      max: 1.64,
      step: 0.08
    },
    hasRollCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasValveWheel: {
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
      label: 'Orbital White O2 Tank',
      values: { colorway: 'orbital_white', accentColor: '', cylinderHeight: 1.32, hasRollCage: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact EVA Reserve',
      values: { colorway: 'eva_cobalt', accentColor: '', cylinderHeight: 0.96, hasRollCage: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Station Supply',
      values: { colorway: 'hazard_amber', accentColor: '', cylinderHeight: 1.64, hasRollCage: true, hasValveWheel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Telemetry Active',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', cylinderHeight: 1.36, hasRollCage: true, hasValveWheel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncaged Cobalt Valve Tank',
      values: { colorway: 'eva_cobalt', accentColor: '#FF9E2C', cylinderHeight: 1.20, hasRollCage: false, hasValveWheel: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_cryo_manifold',
    'space_eva_charging_dock',
    'lunar_rover_battery_pack',
    'station_airlock_valve_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCogPoints, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'eva_cobalt', 'hazard_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cylinderHeight = clamp(options.cylinderHeight, 0.96, 1.64, 1.32);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cylinderHeight, hasRollCage, hasValveWheel, nightMode, scale: scaleVal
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
    orbital_white: { tank: '#E6EEF5', rubber: '#262C34', steel: '#B8C4D0', brass: '#D4A24C', frame: '#3A414A', glow: '#00E5FF', stripe: '#2F6FD6' },
    eva_cobalt:    { tank: '#2F6FD6', rubber: '#222730', steel: '#C4D0DC', brass: '#E2B44F', frame: '#323A46', glow: '#3FB950', stripe: '#FF9E2C' },
    hazard_amber:  { tank: '#E29E2B', rubber: '#242830', steel: '#A8B4C2', brass: '#C93B4B', frame: '#343B44', glow: '#00E5FF', stripe: '#262C34' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rTank = 0.23 * S;
  const rBoot = 0.256 * S;
  const bootH = 0.145 * S;
  const tankBotY = bootH * 0.65;
  const cylBodyH = cylinderHeight * S;
  const domeH = 0.175 * S;
  const tankTopY = tankBotY + cylBodyH;
  const rNeck = 0.086 * S;
  const neckH = 0.105 * S;
  const manifoldW = 0.19 * S;
  const manifoldH = 0.125 * S;
  const manifoldD = 0.155 * S;
  const manifoldY = tankTopY + neckH + manifoldH * 0.42;
  const portX = manifoldW * 0.5 + 0.088 * S;
  const valveY = manifoldY + manifoldH * 0.5 + 0.078 * S;
  const rValve = 0.132 * S;
  const rGauge = 0.068 * S;
  const yBandBot = tankBotY + cylBodyH * 0.14;
  const yBandTop = tankBotY + cylBodyH * 0.74;
  const sightY = tankBotY + cylBodyH * 0.56;
  const cageX = rTank + 0.064 * S;
  const cageTopY = valveY + 0.148 * S;

  const L = strictLayout({
    S, rTank, rBoot, bootH, tankBotY, cylBodyH, domeH, tankTopY,
    rNeck, neckH, manifoldW, manifoldH, manifoldD, manifoldY, portX,
    valveY, rValve, rGauge, yBandBot, yBandTop, sightY, cageX, cageTopY
  });

  const matTank = makeMat('mat_o2_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.35,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_o2_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_o2_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_o2_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matFrame = makeMat('mat_o2_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
  });
  const matValveSteel = makeMat('mat_o2_valve_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matValveGrip = makeMat('mat_o2_valve_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_o2_glass', 'glass_clear', {
    color: '#9EE0FA', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_o2_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLabelDecal = makeCanvasDecal('mat_o2_label_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#18202B';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillRect(10, h - 44, w - 20, 34);
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('O2', w * 0.5, h * 0.48, w - 72);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BREATHABLE · 220 BAR', w * 0.5, h * 0.74, w - 64);
  }, { width: 512, height: 256, roughness: 0.38, metalness: 0.08 });

  const matGaugeDecal = makeCanvasDecal('mat_o2_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.80, Math.PI * 1.78);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.78, Math.PI * 2.20);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.48);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.29);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_o2_tank) matByName.mat_o2_tank.color.set(p.tank);
    if (matByName.mat_o2_rubber) matByName.mat_o2_rubber.color.set(p.rubber);
    if (matByName.mat_o2_steel) matByName.mat_o2_steel.color.set(p.steel);
    if (matByName.mat_o2_brass) matByName.mat_o2_brass.color.set(p.brass);
    if (matByName.mat_o2_frame) matByName.mat_o2_frame.color.set(p.frame);
    if (matByName.mat_o2_valve_steel) matByName.mat_o2_valve_steel.color.set(p.steel);
    if (matByName.mat_o2_valve_grip) matByName.mat_o2_valve_grip.color.set(p.rubber);
    if (matByName.mat_o2_glow) {
      matByName.mat_o2_glow.color.set(g);
      setDayEmissive(matByName.mat_o2_glow, g, 0.32);
      setNightEmissive(matByName.mat_o2_glow, g, 1.55);
    }
    if (matByName.mat_o2_gauge_dial) {
      setDayEmissive(matByName.mat_o2_gauge_dial, g, 0.24);
      setNightEmissive(matByName.mat_o2_gauge_dial, g, 1.25);
    }
  });

  // 1. Shock-Absorbing Rubber Boot & Stabilizer Pads
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBoot * 1.04, 0],
    [L.rBoot * 1.06, 0.032 * S],
    [L.rBoot, 0.068 * S],
    [L.rBoot * 0.96, L.bootH],
    [0, L.bootH]
  ], 20);
  const bootMesh = markNamedPart(makeMesh('o2_base_boot', bootGeo, matRubber));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBoot * 1.01, 0],
    [L.rBoot * 1.01, 0.034 * S],
    [L.rTank * 1.03, 0.044 * S],
    [0, 0.044 * S]
  ], 20);
  const baseRing = markNamedPart(makeMesh('o2_base_clamp_ring', baseRingGeo, matFrame));
  baseRing.position.set(0, L.bootH - 0.012 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.072 * S, 0.012 * S, 2, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const pad = makeMesh(`o2_base_pad_${i + 1}`, padGeo, matFrame);
    pad.position.set(Math.cos(ang) * (L.rBoot * 0.96), 0.028 * S, Math.sin(ang) * (L.rBoot * 0.96));
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Primary Pressurized Oxygen Vessel & Bumper Bands
  const domeStartY = L.cylBodyH - L.domeH;
  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.86, 0],
    [L.rTank * 0.97, 0.032 * S],
    [L.rTank, 0.08 * S],
    [L.rTank, domeStartY],
    [L.rTank * 0.95, domeStartY + L.domeH * 0.30],
    [L.rTank * 0.80, domeStartY + L.domeH * 0.62],
    [L.rTank * 0.55, domeStartY + L.domeH * 0.86],
    [L.rNeck * 1.18, L.cylBodyH],
    [0, L.cylBodyH]
  ], 24);
  const tankMesh = markNamedPart(makeMesh('o2_tank_body', tankGeo, matTank));
  tankMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rTank + 0.014 * S, -0.024 * S],
    [L.rTank + 0.018 * S, -0.010 * S],
    [L.rTank + 0.018 * S, 0.010 * S],
    [L.rTank + 0.014 * S, 0.024 * S],
    [0, 0.028 * S]
  ], 24);
  const strapGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rTank + 0.024 * S, -0.012 * S],
    [L.rTank + 0.024 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 24);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.5));

  for (const [bName, by] of [['bot', L.yBandBot], ['top', L.yBandTop]]) {
    const band = makeMesh(`o2_bumper_band_${bName}`, bandGeo, matRubber);
    band.position.set(0, by, 0);
    animGroup.add(band);

    const strap = makeMesh(`o2_clamp_strap_${bName}`, strapGeo, matSteel);
    strap.position.set(0, by, 0);
    animGroup.add(strap);

    for (const sx of [-1, 1]) {
      const lug = makeMesh(`o2_strap_lug_${bName}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matFrame);
      lug.position.set(sx * (L.rTank + 0.022 * S), by, 0);
      animGroup.add(lug);
    }
  }
  bandGeo.dispose();
  strapGeo.dispose();
  lugGeo.dispose();

  // Front O2 Decal Stencil (unobstructed between bands, below sight gauge)
  mountSurfaceDecal('o2_front_label_decal', tankMesh, matLabelDecal, [L.rTank * 1.32, Math.min(0.18 * S, L.cylBodyH * 0.19)], {
    face: '+z',
    offsetUV: [0, -0.16 * L.cylBodyH],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    parent: animGroup
  });

  // 3. Front Recessed O2 Level Sight-Gauge Bay
  const sightH = Math.min(0.18 * S, L.cylBodyH * 0.19);
  const sightHousingGeo = makeRecessedPanel(0.088 * S, sightH, 0.048 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' });
  const sightHousing = markNamedPart(makeMesh('o2_sight_housing', sightHousingGeo, matFrame));
  sightHousing.position.set(0, L.sightY, L.rTank + 0.008 * S);
  animGroup.add(sightHousing);
  sightHousingGeo.dispose();

  const levelCoreGeo = makeRoundedBox(0.036 * S, sightH * 0.72, 0.010 * S, 0.004 * S, 1, 2.4);
  const levelCore = markNamedPart(makeMesh('o2_level_core', levelCoreGeo, matGlow, false));
  levelCore.position.set(0, L.sightY, L.rTank + 0.016 * S);
  animGroup.add(levelCore);
  levelCoreGeo.dispose();

  const sightGlassGeo = makeRoundedBox(0.052 * S, sightH * 0.78, 0.006 * S, 0.002 * S, 1, 2.2);
  const sightGlass = makeMesh('o2_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(0, L.sightY, L.rTank + 0.029 * S);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  // 4. Back-3/4 Docking Spine & Asymmetric Side Telemetry/Purge Pod
  const spineH = L.yBandTop - L.yBandBot + 0.14 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, spineH, 0.056 * S, 0.012 * S, 2, 2.5));
  const spineMesh = markNamedPart(makeMesh('o2_rear_rail_spine', spineGeo, matFrame));
  spineMesh.position.set(0, (L.yBandBot + L.yBandTop) * 0.5, -(L.rTank + 0.022 * S));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  for (const [rcName, rcy] of [['bot', L.yBandBot], ['top', L.yBandTop]]) {
    const rc = makeMesh(`o2_rear_clamp_${rcName}`, rearClampGeo, matSteel);
    rc.position.set(0, rcy, -(L.rTank + 0.014 * S));
    animGroup.add(rc);
  }
  rearClampGeo.dispose();

  const auxPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.135 * S, 0.096 * S, 0.014 * S, 2, 2.5));
  const auxPod = markNamedPart(makeMesh('o2_side_aux_pod', auxPodGeo, matFrame));
  const auxY = L.yBandTop - 0.11 * S;
  auxPod.position.set(-(L.rTank + 0.026 * S), auxY, -0.05 * S);
  animGroup.add(auxPod);
  auxPodGeo.dispose();

  const auxLed = makeMesh('o2_aux_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
  auxLed.position.set(-(L.rTank + 0.068 * S), auxY + 0.032 * S, -0.03 * S);
  animGroup.add(auxLed);

  const hoseGeo = makeTaperedTube([
    [-(L.rTank + 0.024 * S), auxY + 0.055 * S, -0.05 * S],
    [-(L.rTank + 0.032 * S), L.tankTopY - 0.04 * S, -0.05 * S],
    [-L.rNeck * 1.45, L.manifoldY - 0.02 * S, -0.03 * S],
    [-L.manifoldW * 0.42, L.manifoldY, -0.02 * S]
  ], 0.014 * S, 14, 8);
  const hoseMesh = markNamedPart(makeMesh('o2_aux_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 5. Upper Neck, Regulator Manifold, Pipe Flanges, Gauge & Beacon
  const neckGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rNeck * 1.24, -0.02 * S],
    [L.rNeck * 1.24, 0.026 * S],
    [L.rNeck, 0.036 * S],
    [L.rNeck, L.neckH],
    [L.rNeck * 1.15, L.neckH + 0.015 * S],
    [0, L.neckH + 0.015 * S]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('o2_neck_collar', neckGeo, matSteel));
  neckMesh.position.set(0, L.tankTopY, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.018 * S, 2, 2.55));
  const manifoldMesh = markNamedPart(makeMesh('o2_manifold_block', manifoldGeo, matFrame));
  manifoldMesh.position.set(0, L.manifoldY, 0);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.052 * S],
    [0.054 * S, 0.052 * S],
    [0.054 * S, 0.088 * S],
    [0, 0.088 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const portMesh = markNamedPart(makeMesh(`o2_port_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.manifoldW * 0.5 - 0.008 * S), L.manifoldY, 0);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  // Front Circular Pressure Gauge
  const gaugeZ = L.manifoldD * 0.5 + 0.054 * S;
  const gaugeY = L.manifoldY + 0.008 * S;
  makeStrutBetween(
    'o2_gauge_stem',
    [0, gaugeY, L.manifoldD * 0.36],
    [0, gaugeY, gaugeZ - 0.012 * S],
    0.019 * S, matSteel, { embed: 0.014 * S, parent: animGroup }
  );

  const gaugeGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rGauge, -0.024 * S],
    [L.rGauge, 0.020 * S],
    [L.rGauge * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  gaugeGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('o2_gauge_body', gaugeGeo, matSteel));
  gaugeBody.position.set(0, gaugeY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeGeo.dispose();

  mountSurfaceDecal('o2_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.010 * S, 8, 18);
  const gaugeBezel = makeMesh('o2_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.position.set(0, gaugeY, gaugeZ + 0.024 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.005 * S, 16);
  gaugeGlassGeo.rotateX(Math.PI * 0.5);
  const gaugeGlass = makeMesh('o2_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(0, gaugeY, gaugeZ + 0.031 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // Compact Status Beacon on Manifold Rear-Left
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const beaconBase = makeMesh('o2_status_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(0.062 * S, L.manifoldY + L.manifoldH * 0.5 - 0.006 * S, -0.048 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconOrb = makeMesh('o2_status_beacon', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
  beaconOrb.position.set(0.062 * S, L.manifoldY + L.manifoldH * 0.5 + 0.032 * S, -0.048 * S);
  animGroup.add(beaconOrb);

  // 6. Rotary Valve Assembly (rotor_pivot — Zeroed Rest Pose, Centered at [0,0,0])
  const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const stemGeo = makeLatheProfile([
    [0, -0.088 * S],
    [0.024 * S, -0.088 * S],
    [0.024 * S, -0.018 * S],
    [0.042 * S, -0.012 * S],
    [0.042 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  valvePivot.add(markNamedPart(makeMesh('o2_valve_stem', stemGeo, matBrass)));
  stemGeo.dispose();

  const capNutGeo = makeLatheProfile([
    [0, 0.018 * S],
    [0.028 * S, 0.018 * S],
    [0.028 * S, 0.042 * S],
    [0.018 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 6);
  valvePivot.add(makeMesh('o2_valve_cap', capNutGeo, matValveSteel));
  capNutGeo.dispose();

  if (hasValveWheel) {
    const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.019 * S, 8, 20);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('o2_valve_rim', wheelRimGeo, matBrass)));
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let s = 0; s < 3; s++) {
      const spoke = makeMesh(`o2_valve_spoke_${s + 1}`, spokeGeo, matValveSteel);
      spoke.rotation.y = (s * Math.PI) / 3;
      valvePivot.add(spoke);
    }
    spokeGeo.dispose();

    const gripGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 2.4);
    for (let g = 0; g < 6; g++) {
      const a = (g * Math.PI) / 3;
      const grip = makeMesh(`o2_valve_grip_${g + 1}`, gripGeo, matValveGrip);
      grip.position.set(Math.cos(a) * L.rValve, 0, Math.sin(a) * L.rValve);
      grip.rotation.y = -a;
      valvePivot.add(grip);
    }
    gripGeo.dispose();
  } else {
    const knurlGeo = makeBeveledExtrude(makeCogPoints(10, 0.068 * S, 0.056 * S, 0.5), 0.034 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
    knurlGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('o2_valve_knurl_cap', knurlGeo, matBrass)));
    knurlGeo.dispose();
  }

  // 7. Optional Protective Exo Roll-Cage & Carry Handles
  if (hasRollCage) {
    const archPts = [
      [-L.cageX, L.bootH * 0.85, 0],
      [-L.cageX, L.yBandTop + 0.06 * S, 0],
      [-L.cageX * 0.94, L.manifoldY + 0.06 * S, 0],
      [-L.cageX * 0.58, L.cageTopY, 0],
      [L.cageX * 0.58, L.cageTopY, 0],
      [L.cageX * 0.94, L.manifoldY + 0.06 * S, 0],
      [L.cageX, L.yBandTop + 0.06 * S, 0],
      [L.cageX, L.bootH * 0.85, 0]
    ];
    const cageGeo = makeTaperedTube(archPts, 0.020 * S, 24, 10);
    const cageMesh = markNamedPart(makeMesh('o2_roll_cage_arch', cageGeo, matSteel));
    animGroup.add(cageMesh);
    cageGeo.dispose();

    const handleSleeveGeo = makeRoundedBox(0.048 * S, 0.145 * S, 0.048 * S, 0.012 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `o2_cage_brace_${sideTag}_bot`,
        [sx * (L.rTank + 0.010 * S), L.yBandBot, 0],
        [sx * L.cageX, L.yBandBot, 0],
        0.015 * S, matFrame, { embed: 0.015 * S, parent: animGroup }
      );
      makeStrutBetween(
        `o2_cage_brace_${sideTag}_top`,
        [sx * (L.rTank + 0.010 * S), L.yBandTop, 0],
        [sx * L.cageX, L.yBandTop, 0],
        0.015 * S, matFrame, { embed: 0.015 * S, parent: animGroup }
      );
      const sleeve = makeMesh(`o2_carry_handle_${sideTag}`, handleSleeveGeo, matRubber);
      sleeve.position.set(sx * L.cageX, (L.yBandBot + L.yBandTop) * 0.5, 0);
      animGroup.add(sleeve);
    }
    handleSleeveGeo.dispose();

    const topGripGeo = makeRoundedBox(0.18 * S, 0.046 * S, 0.046 * S, 0.012 * S, 2, 2.4);
    const topGrip = makeMesh('o2_cage_top_grip', topGripGeo, matRubber);
    topGrip.position.set(0, L.cageTopY, 0);
    animGroup.add(topGrip);
    topGripGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-L.portX, L.manifoldY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.manifoldY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_oxygen_cylinder',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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