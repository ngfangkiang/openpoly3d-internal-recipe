// Asset: rocket_fuel_pipe | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (Z-axis)

export const meta = {
  id: 'rocket_fuel_pipe',
  name: 'Rocket Fuel Pipe',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'fuel_conduit'],
  sceneTags: ['rocket', 'fuel', 'pipe', 'space', 'cryogenic', 'machinery', 'conduit', 'valve'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Rear cryogenic fuel intake flange (-Z) for modular pipe_port coupling',
    port_b: 'Front cryogenic fuel outlet flange (+Z) for modular pipe_port coupling',
    vfx_vent: 'Side pressure-relief vent nozzle for cryo-vapor or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cryo_lox',
      options: ['cryo_lox', 'kerosene_rp1', 'hydrazine_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.6,
      min: 1.2,
      max: 2.2,
      step: 0.1
    },
    hasValveWheel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBypassLoop: {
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
      label: 'Cryo LOX Main Line',
      values: { colorway: 'cryo_lox', accentColor: '', pipeLength: 1.6, hasValveWheel: true, hasBypassLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Straight Conduit',
      values: { colorway: 'kerosene_rp1', accentColor: '', pipeLength: 1.2, hasValveWheel: false, hasBypassLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Hydrazine Umbilical',
      values: { colorway: 'hydrazine_hazard', accentColor: '', pipeLength: 2.2, hasValveWheel: true, hasBypassLoop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Cryo Feed',
      values: { colorway: 'cryo_lox', accentColor: '#00E5FF', pipeLength: 1.7, hasValveWheel: true, hasBypassLoop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'RP-1 Bypass Manifold',
      values: { colorway: 'kerosene_rp1', accentColor: '#FF9E2C', pipeLength: 1.8, hasValveWheel: false, hasBypassLoop: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_fuel_tank',
    'cryo_valve_manifold',
    'launch_umbilical_tower',
    'booster_engine_nozzle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cryo_lox', 'kerosene_rp1', 'hydrazine_hazard'], 'cryo_lox');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeLength = clamp(options.pipeLength, 1.2, 2.2, 1.6);
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const hasBypassLoop = options.hasBypassLoop !== undefined ? Boolean(options.hasBypassLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipeLength, hasValveWheel, hasBypassLoop, nightMode, scale: S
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
    cryo_lox: {
      body: '#DCE6F2',
      steel: '#3A4350',
      brass: '#D4A24C',
      valve: '#C93B4B',
      rubber: '#282D35',
      glow: '#00E5FF',
      label: 'LOX CRYO'
    },
    kerosene_rp1: {
      body: '#D97B29',
      steel: '#3E444E',
      brass: '#C8B89A',
      valve: '#2F6FD6',
      rubber: '#252930',
      glow: '#FF9E2C',
      label: 'RP-1 FUEL'
    },
    hydrazine_hazard: {
      body: '#D6B638',
      steel: '#333942',
      brass: '#B8C4D0',
      valve: '#C93B4B',
      rubber: '#23272E',
      glow: '#FF3B6B',
      label: 'N2H4 HAZ'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cryo_lox;
  const glowHex = resolveHex(accentColor, pal.glow);

  const len = pipeLength * S;
  const halfL = len * 0.5;
  const rPipe = 0.125 * S;
  const rJacket = 0.148 * S;
  const rFlange = 0.215 * S;
  const flangeThick = 0.064 * S;
  const sightHalf = 0.175 * S;
  const collarThick = 0.072 * S;
  const rCollar = 0.186 * S;
  const rSight = 0.132 * S;
  const rHub = 0.048 * S;
  const rBoltRing = 0.182 * S;
  const barrelStartZ = sightHalf + collarThick;
  const barrelEndZ = halfL - flangeThick;
  const barrelLen = Math.max(0.14 * S, barrelEndZ - barrelStartZ);
  const saddleZ = barrelStartZ + barrelLen * 0.52;
  const valveY = rCollar + 0.185 * S;
  const rValve = 0.165 * S;
  const rBypass = 0.036 * S;
  const rGauge = 0.078 * S;
  const ventPosX = -(rCollar + 0.145 * S);
  const ventPosY = 0.055 * S;
  const ventPosZ = -0.02 * S;

  const L = strictLayout({
    S, len, halfL, rPipe, rJacket, rFlange, flangeThick,
    sightHalf, collarThick, rCollar, rSight, rHub, rBoltRing,
    barrelStartZ, barrelEndZ, barrelLen, saddleZ,
    valveY, rValve, rBypass, rGauge, ventPosX, ventPosY, ventPosZ
  });

  const matBody = makeMat('mat_pipe_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.14,
    weathering: roleProfile.weatheringPreset,
    microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_pipe_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matImpeller = makeMat('mat_pipe_impeller', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matValve = makeMat('mat_pipe_valve', 'secondary_trim', {
    color: pal.valve,
    roughness: 0.36,
    metalness: 0.18,
    aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_pipe_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matGlow = makeMat('mat_pipe_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cryo_lox;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.body);
    if (matByName.mat_pipe_steel) matByName.mat_pipe_steel.color.set(p.steel);
    if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
    if (matByName.mat_pipe_impeller) matByName.mat_pipe_impeller.color.set(p.brass);
    if (matByName.mat_pipe_valve) matByName.mat_pipe_valve.color.set(p.valve);
    if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
    if (matByName.mat_pipe_glow) {
      matByName.mat_pipe_glow.color.set(g);
      setDayEmissive(matByName.mat_pipe_glow, g, 0.28);
      setNightEmissive(matByName.mat_pipe_glow, g, 1.45);
    }
  });

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPipe * 0.62, 0],
    [L.rPipe * 0.62, 0.018 * S],
    [L.rPipe * 0.82, 0.018 * S],
    [L.rPipe * 0.82, 0],
    [L.rFlange - 0.012 * S, 0],
    [L.rFlange, 0.012 * S],
    [L.rFlange, L.flangeThick - 0.012 * S],
    [L.rFlange - 0.012 * S, L.flangeThick],
    [L.rPipe + 0.022 * S, L.flangeThick],
    [L.rPipe + 0.022 * S, L.flangeThick + 0.028 * S],
    [0, L.flangeThick + 0.028 * S]
  ], 18));
  flangeGeo.rotateX(Math.PI * 0.5);

  const gasketGeo = makeLatheProfile([
    [L.rPipe * 0.84, 0],
    [L.rFlange - 0.036 * S, 0],
    [L.rFlange - 0.036 * S, 0.014 * S],
    [L.rPipe * 0.84, 0.014 * S]
  ], 18);
  gasketGeo.rotateX(Math.PI * 0.5);

  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe, 0],
    [L.rPipe, 0.032 * S],
    [L.rJacket, 0.052 * S],
    [L.rJacket, L.barrelLen * 0.34],
    [L.rPipe + 0.008 * S, L.barrelLen * 0.38],
    [L.rJacket + 0.008 * S, L.barrelLen * 0.44],
    [L.rPipe + 0.008 * S, L.barrelLen * 0.50],
    [L.rJacket + 0.008 * S, L.barrelLen * 0.56],
    [L.rPipe + 0.008 * S, L.barrelLen * 0.62],
    [L.rJacket, L.barrelLen * 0.66],
    [L.rJacket, L.barrelLen - 0.052 * S],
    [L.rPipe, L.barrelLen - 0.032 * S],
    [L.rPipe, L.barrelLen],
    [0, L.barrelLen]
  ], 18);
  barrelGeo.rotateX(Math.PI * 0.5);

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar - 0.012 * S, 0],
    [L.rCollar, 0.014 * S],
    [L.rCollar, L.collarThick - 0.014 * S],
    [L.rCollar - 0.012 * S, L.collarThick],
    [L.rPipe + 0.014 * S, L.collarThick],
    [0, L.collarThick]
  ], 18));
  collarGeo.rotateX(Math.PI * 0.5);

  const bellowsGeo = makeLatheProfile([
    [L.rJacket - 0.004 * S, -0.024 * S],
    [L.rJacket + 0.016 * S, -0.014 * S],
    [L.rJacket + 0.016 * S, 0.014 * S],
    [L.rJacket - 0.004 * S, 0.024 * S]
  ], 18);
  bellowsGeo.rotateX(Math.PI * 0.5);

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5));
  const saddleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.058 * S, 0.13 * S, 0.012 * S, 2, 2.4));
  const saddlePadGeo = makeRoundedBox(0.28 * S, 0.024 * S, 0.112 * S, 0.006 * S, 1, 2.5);
  const saddleRingGeo = makeLatheProfile([
    [L.rJacket - 0.004 * S, -0.044 * S],
    [L.rJacket + 0.024 * S, -0.044 * S],
    [L.rJacket + 0.024 * S, 0.044 * S],
    [L.rJacket - 0.004 * S, 0.044 * S]
  ], 18);
  saddleRingGeo.rotateX(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'rear' : 'front';

    const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matSteel));
    flange.position.set(0, 0, sgn * L.halfL);
    if (sgn > 0) flange.rotation.y = Math.PI;
    animGroup.add(flange);

    const gasket = makeMesh(`pipe_gasket_${tag}`, gasketGeo, matRubber);
    gasket.position.set(0, 0, sgn * (L.halfL - 0.004 * S));
    if (sgn > 0) gasket.rotation.y = Math.PI;
    animGroup.add(gasket);

    const barrel = markNamedPart(makeMesh(`pipe_barrel_${tag}`, barrelGeo, matBody));
    barrel.position.set(0, 0, sgn < 0 ? -L.barrelEndZ : L.barrelStartZ);
    animGroup.add(barrel);

    const bellows = makeMesh(`pipe_bellows_${tag}`, bellowsGeo, matSteel);
    bellows.position.set(0, 0, sgn * (L.barrelStartZ + L.barrelLen * 0.5));
    animGroup.add(bellows);

    const collar = markNamedPart(makeMesh(`pipe_collar_${tag}`, collarGeo, matSteel));
    collar.position.set(0, 0, sgn < 0 ? -(L.sightHalf + L.collarThick) : L.sightHalf);
    animGroup.add(collar);

    const clampRing = makeMesh(`pipe_saddle_ring_${tag}`, saddleRingGeo, matSteel);
    clampRing.position.set(0, 0, sgn * L.saddleZ);
    animGroup.add(clampRing);

    const saddleFoot = markNamedPart(makeMesh(`pipe_saddle_${tag}`, saddleBaseGeo, matSteel));
    saddleFoot.position.set(0, -(L.rJacket + 0.042 * S), sgn * L.saddleZ);
    animGroup.add(saddleFoot);

    const rubberPad = makeMesh(`pipe_pad_${tag}`, saddlePadGeo, matRubber);
    rubberPad.position.set(0, -(L.rJacket + 0.078 * S), sgn * L.saddleZ);
    animGroup.add(rubberPad);

    for (let b = 0; b < 6; b++) {
      const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = makeMesh(`pipe_bolt_${tag}_${b + 1}`, boltGeo, matBrass);
      bolt.position.set(
        Math.cos(ang) * L.rBoltRing,
        Math.sin(ang) * L.rBoltRing,
        sgn * (L.halfL - L.flangeThick - 0.008 * S)
      );
      bolt.rotation.z = ang;
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();
  gasketGeo.dispose();
  barrelGeo.dispose();
  collarGeo.dispose();
  bellowsGeo.dispose();
  boltGeo.dispose();
  saddleBaseGeo.dispose();
  saddlePadGeo.dispose();
  saddleRingGeo.dispose();

  for (let t = 0; t < 4; t++) {
    const ang = (t * 0.5 + 0.25) * Math.PI;
    const rx = Math.cos(ang) * (L.rCollar - 0.024 * S);
    const ry = Math.sin(ang) * (L.rCollar - 0.024 * S);
    makeStrutBetween(
      `pipe_tierod_${t + 1}`,
      [rx, ry, -(L.sightHalf + 0.015 * S)],
      [rx, ry, L.sightHalf + 0.015 * S],
      0.016 * S,
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const sightGlassGeo = makeLatheProfile([
    [L.rSight - 0.010 * S, -L.sightHalf - 0.012 * S],
    [L.rSight, -L.sightHalf - 0.012 * S],
    [L.rSight, L.sightHalf + 0.012 * S],
    [L.rSight - 0.010 * S, L.sightHalf + 0.012 * S]
  ], 20);
  sightGlassGeo.rotateX(Math.PI * 0.5);
  const sightGlass = markNamedPart(makeMesh('pipe_sight_glass', sightGlassGeo, matGlass, false));
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -L.sightHalf - 0.02 * S],
    [L.rHub * 0.72, -L.sightHalf - 0.02 * S],
    [L.rHub, -0.095 * S],
    [L.rHub, 0.095 * S],
    [L.rHub * 0.72, L.sightHalf + 0.02 * S],
    [0, L.sightHalf + 0.02 * S]
  ], 14);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('pipe_rotor_hub', hubGeo, matImpeller)));
  hubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.19 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const blade = makeMesh(`pipe_impeller_${i + 1}`, bladeGeo, matImpeller);
    blade.position.set(Math.cos(ang) * (L.rHub + 0.026 * S), Math.sin(ang) * (L.rHub + 0.026 * S), 0);
    blade.rotation.z = ang + Math.PI * 0.5;
    blade.rotation.x = 0.28;
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rHub + 0.008 * S, 0.013 * S, 8, 18);
  const coreRing = markNamedPart(makeMesh('pipe_fuel_core', coreRingGeo, matGlow, false));
  rotorPivot.add(coreRing);
  coreRingGeo.dispose();

  const telBoxGeo = makeRecessedPanel(0.11 * S, 0.14 * S, 0.18 * S, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '-x' });
  const telBox = markNamedPart(makeMesh('pipe_telemetry_box', telBoxGeo, matSteel));
  telBox.position.set(-(L.rCollar + 0.042 * S), -0.02 * S, 0);
  animGroup.add(telBox);
  telBoxGeo.dispose();

  const matStencil = makeCanvasDecal('mat_pipe_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B83A';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - 22, 26);
      ctx2d.lineTo(x - 22, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.62, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('pipe_hazard_stencil', telBox, matStencil, [0.13 * S, 0.075 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.016 * S,
    parent: animGroup
  });

  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.024 * S],
    [0.024 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 10);
  const beaconBase = makeMesh('pipe_beacon_base', beaconBaseGeo, matBrass);
  beaconBase.position.set(-(L.rCollar + 0.042 * S), 0.052 * S, 0.045 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLed = markNamedPart(makeMesh('pipe_beacon_led', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false));
  beaconLed.position.set(-(L.rCollar + 0.042 * S), 0.096 * S, 0.045 * S);
  animGroup.add(beaconLed);

  const ventGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.034 * S, 0.032 * S],
    [0.024 * S, 0.042 * S],
    [0.024 * S, 0.092 * S],
    [0.038 * S, 0.105 * S],
    [0.038 * S, 0.122 * S],
    [0, 0.122 * S]
  ], 12);
  ventGeo.rotateZ(Math.PI * 0.5);
  const reliefVent = markNamedPart(makeMesh('pipe_relief_vent', ventGeo, matBrass));
  reliefVent.position.set(-(L.rCollar + 0.038 * S), L.ventPosY, L.ventPosZ);
  animGroup.add(reliefVent);
  ventGeo.dispose();

  if (hasValveWheel) {
    const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.092 * S, 0],
      [0.092 * S, 0.036 * S],
      [0.068 * S, 0.056 * S],
      [0.068 * S, 0.115 * S],
      [0.042 * S, 0.132 * S],
      [0.042 * S, 0.165 * S],
      [0.022 * S, 0.165 * S],
      [0.022 * S, 0.215 * S],
      [0, 0.215 * S]
    ], 14));
    const bonnet = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matSteel));
    bonnet.position.set(0, L.rCollar - 0.018 * S, 0);
    animGroup.add(bonnet);
    bonnetGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveY, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 10, 20);
    rimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('pipe_valve_rim', rimGeo, matValve)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rValve * 1.94, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const spokeA = makeMesh('pipe_valve_spoke_1', spokeGeo, matValve);
    const spokeB = makeMesh('pipe_valve_spoke_2', spokeGeo, matValve);
    spokeB.rotation.y = Math.PI * 0.5;
    valvePivot.add(spokeA, spokeB);
    spokeGeo.dispose();

    const capNutGeo = makeLatheProfile([[0, -0.018 * S], [0.036 * S, -0.018 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 8);
    valvePivot.add(makeMesh('pipe_valve_nut', capNutGeo, matBrass));
    capNutGeo.dispose();
  }

  if (hasBypassLoop) {
    const tapZ = L.barrelStartZ + L.barrelLen * 0.34;
    const tapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.092 * S, 0.012 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const tap = makeMesh(`pipe_bypass_tap_${sgn < 0 ? 'rear' : 'front'}`, tapGeo, matSteel);
      tap.position.set(L.rJacket + 0.026 * S, 0.02 * S, sgn * tapZ);
      animGroup.add(tap);
    }
    tapGeo.dispose();

    const bypassPts = [
      [L.rJacket + 0.035 * S, 0.02 * S, -tapZ],
      [L.rCollar + 0.095 * S, 0.02 * S, -tapZ],
      [L.rCollar + 0.115 * S, 0.02 * S, -L.sightHalf * 0.72],
      [L.rCollar + 0.115 * S, 0.02 * S, L.sightHalf * 0.72],
      [L.rCollar + 0.095 * S, 0.02 * S, tapZ],
      [L.rJacket + 0.035 * S, 0.02 * S, tapZ]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, L.rBypass, 24, 12, { capEnds: true });
    const bypassMesh = markNamedPart(makeMesh('pipe_bypass_loop', bypassGeo, matBrass));
    animGroup.add(bypassMesh);
    bypassGeo.dispose();

    const gaugeCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.032 * S],
      [L.rGauge, -0.032 * S],
      [L.rGauge, 0.026 * S],
      [L.rGauge - 0.012 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 18));
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('pipe_pressure_gauge', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(L.rCollar + 0.115 * S, 0.115 * S, 0.04 * S);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    makeStrutBetween(
      'pipe_gauge_stem',
      [L.rCollar + 0.115 * S, 0.02 * S, 0.04 * S],
      [L.rCollar + 0.115 * S, 0.115 * S, 0.04 * S],
      0.020 * S,
      matSteel,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const matGaugeDial = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#141922';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.78, Math.PI * 1.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
      ctx2d.stroke();
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + 44, w * 0.45);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.18,
      metalness: 0.10,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15
    });

    const dGaugeFace = 2 * (L.rGauge - 0.012 * S) * 0.88;
    mountSurfaceDecal('pipe_gauge_face', gaugeCase, matGaugeDial, [dGaugeFace, dGaugeFace], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('port_a', animGroup, [0, 0, -L.halfL], [0, Math.PI, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('port_b', animGroup, [0, 0, L.halfL], [0, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('vfx_vent', animGroup, [L.ventPosX, L.ventPosY, L.ventPosZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pipe_main',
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
    alignMode: 'locked',
    rigMetrics: {}
  });
}