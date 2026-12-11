// Asset: boiler_room_pipe | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'boiler_room_pipe',
  name: 'Boiler Room Pipe',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'any',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['boiler', 'pipe', 'steam', 'valve', 'factory', 'industrial', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Rear flanged pipe port (-Z) for modular steam pipeline chaining',
    port_b: 'Front flanged pipe port (+Z) for modular steam pipeline chaining',
    vfx_exhaust: 'Upper steam vent port for pressure-release or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_brass',
      options: ['cast_iron_brass', 'hazard_steel', 'copper_boiler']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    flangeBolts: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cast Iron Steam Manifold',
      values: { colorway: 'cast_iron_brass', accentColor: '', pipeLength: 1.60, flangeBolts: 8, hasBypassLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Inline Valve',
      values: { colorway: 'hazard_steel', accentColor: '', pipeLength: 1.20, flangeBolts: 6, hasBypassLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Copper Boiler Run',
      values: { colorway: 'copper_boiler', accentColor: '', pipeLength: 2.20, flangeBolts: 10, hasBypassLoop: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Pressurized Steam Line',
      values: { colorway: 'cast_iron_brass', accentColor: '#00E5FF', pipeLength: 1.70, flangeBolts: 8, hasBypassLoop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Steel Main Pipe',
      values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', pipeLength: 1.90, flangeBolts: 6, hasBypassLoop: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'boiler_pressure_tank',
    'industrial_steam_radiator',
    'factory_pipe_elbow_90',
    'boiler_room_control_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_brass', 'hazard_steel', 'copper_boiler'], 'cast_iron_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeLength = clamp(options.pipeLength, 1.20, 2.20, 1.60);
  const flangeBolts = clampInt(options.flangeBolts, 6, 10, 8);
  const hasBypassLoop = options.hasBypassLoop !== undefined ? Boolean(options.hasBypassLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, pipeLength, flangeBolts, hasBypassLoop, nightMode, scale: S });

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
    cast_iron_brass: { pipe: '#3A414A', brass: '#D4A24C', wheel: '#C93B4B', jacket: '#8E887B', rubber: '#252930', glow: '#FF9E2C' },
    hazard_steel:    { pipe: '#525964', brass: '#B8C4D0', wheel: '#E09F24', jacket: '#6B727E', rubber: '#1F2329', glow: '#FF3B6B' },
    copper_boiler:   { pipe: '#9E5A3C', brass: '#E2B45A', wheel: '#2F6FD6', jacket: '#A6957E', rubber: '#2A2522', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfL = pipeLength * 0.5 * S;
  const rPipe = 0.125 * S;
  const rJacket = 0.146 * S;
  const rFlange = 0.205 * S;
  const rBoltRing = 0.168 * S;
  const flangeThick = 0.056 * S;
  const valveHalfZ = 0.175 * S;
  const rValveBody = 0.166 * S;
  const valveWheelY = 0.48 * S;
  const rValveWheel = 0.185 * S;
  const rGauge = 0.088 * S;
  const clampZ = Math.min(halfL - 0.17 * S, 0.44 * S);
  const bypassZ = Math.min(halfL - 0.16 * S, 0.40 * S);
  const sightZ = -Math.min(halfL - 0.22 * S, 0.34 * S);
  const sightTopY = rJacket + 0.19 * S;

  const L = strictLayout({
    S, halfL, rPipe, rJacket, rFlange, rBoltRing, flangeThick,
    valveHalfZ, rValveBody, valveWheelY, rValveWheel, rGauge,
    clampZ, bypassZ, sightZ, sightTopY, flangeBolts, hasBypassLoop
  });

  const matPipe = makeMat('mat_pipe_body', 'metal_hardware', {
    color: pal.pipe, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matWheel = makeMat('mat_pipe_wheel', 'primary_surface', {
    color: pal.wheel, roughness: 0.32, metalness: 0.26, hdrMetalness: 0.42,
    aoAxis: 'radial_y'
  });
  const matJacket = makeMat('mat_pipe_jacket', 'cloth_accent', {
    color: pal.jacket, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_pipe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_pipe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDial = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.43;
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.54, w * 0.46);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 12, cy + 12);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.42);
    ctx2d.stroke();

    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matStencil = makeCanvasDecal('mat_pipe_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E09F24';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E09F24';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH STEAM', w * 0.5, h * 0.46, w - 34);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LINE 04 · 12 BAR', w * 0.5, h * 0.78, w - 34);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.pipe);
    if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
    if (matByName.mat_pipe_wheel) matByName.mat_pipe_wheel.color.set(p.wheel);
    if (matByName.mat_pipe_jacket) matByName.mat_pipe_jacket.color.set(p.jacket);
    if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
    if (matByName.mat_pipe_glow) {
      matByName.mat_pipe_glow.color.set(g);
      setDayEmissive(matByName.mat_pipe_glow, g, 0.28);
      setNightEmissive(matByName.mat_pipe_glow, g, 1.45);
    }
    if (matByName.mat_pipe_gauge_dial) {
      setDayEmissive(matByName.mat_pipe_gauge_dial, g, 0.16);
      setNightEmissive(matByName.mat_pipe_gauge_dial, g, 1.05);
    }
  });

  // 1. Primary Steam Pipe Barrel (along Z, standard OD = 0.25m)
  const barrelGeo = makeLatheProfile([
    [0, -L.halfL],
    [L.rPipe * 0.76, -L.halfL],
    [L.rPipe * 0.76, -L.halfL + 0.02 * S],
    [L.rPipe, -L.halfL + 0.02 * S],
    [L.rPipe, L.halfL - 0.02 * S],
    [L.rPipe * 0.76, L.halfL - 0.02 * S],
    [L.rPipe * 0.76, L.halfL],
    [0, L.halfL]
  ], 20);
  barrelGeo.rotateX(Math.PI * 0.5);
  const barrelMesh = markNamedPart(makeMesh('pipe_main_barrel', barrelGeo, matPipe));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Thermal Lagging Jackets & Brass Retaining Bands (both sides of central valve)
  const jacketStart = L.valveHalfZ + 0.02 * S;
  const jacketEnd = L.halfL - L.flangeThick - 0.03 * S;
  const jacketLen = Math.max(0.18 * S, jacketEnd - jacketStart);
  const jacketGeo = makeLatheProfile([
    [0, -jacketLen * 0.5],
    [L.rPipe, -jacketLen * 0.5],
    [L.rJacket, -jacketLen * 0.5 + 0.018 * S],
    [L.rJacket, jacketLen * 0.5 - 0.018 * S],
    [L.rPipe, jacketLen * 0.5],
    [0, jacketLen * 0.5]
  ], 18);
  jacketGeo.rotateX(Math.PI * 0.5);

  const bandGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rJacket + 0.008 * S, -0.016 * S],
    [L.rJacket + 0.008 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 18);
  bandGeo.rotateX(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'a' : 'b';
    const jCenterZ = sgn * (jacketStart + jacketLen * 0.5);
    const jacket = markNamedPart(makeMesh(`pipe_insulation_jacket_${tag}`, jacketGeo, matJacket));
    jacket.position.set(0, 0, jCenterZ);
    animGroup.add(jacket);

    for (const [bIdx, bOff] of [[1, -jacketLen * 0.34], [2, jacketLen * 0.34]]) {
      const band = makeMesh(`pipe_jacket_band_${tag}_${bIdx}`, bandGeo, matBrass);
      band.position.set(0, 0, jCenterZ + bOff);
      animGroup.add(band);
    }
  }
  jacketGeo.dispose();
  bandGeo.dispose();

  // 3. Heavy Bolted End Flanges (port_a at -Z, port_b at +Z)
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.flangeThick * 0.5],
    [L.rFlange - 0.008 * S, -L.flangeThick * 0.5],
    [L.rFlange, -L.flangeThick * 0.5 + 0.008 * S],
    [L.rFlange, L.flangeThick * 0.5 - 0.008 * S],
    [L.rFlange - 0.008 * S, L.flangeThick * 0.5],
    [0, L.flangeThick * 0.5]
  ], 20));
  flangeGeo.rotateX(Math.PI * 0.5);

  const boltGeo = makeLatheProfile([
    [0, -(L.flangeThick * 0.5 + 0.018 * S)],
    [0.016 * S, -(L.flangeThick * 0.5 + 0.018 * S)],
    [0.016 * S, L.flangeThick * 0.5 + 0.018 * S],
    [0, L.flangeThick * 0.5 + 0.018 * S]
  ], 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'a' : 'b';
    const fz = sgn * (L.halfL - L.flangeThick * 0.5);
    const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matPipe));
    flange.position.set(0, 0, fz);
    animGroup.add(flange);

    for (let i = 0; i < L.flangeBolts; i++) {
      const ang = (i / L.flangeBolts) * Math.PI * 2 + Math.PI / L.flangeBolts;
      const bolt = makeMesh(`pipe_flange_bolt_${tag}_${i + 1}`, boltGeo, matBrass);
      bolt.position.set(Math.cos(ang) * L.rBoltRing, Math.sin(ang) * L.rBoltRing, fz);
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // 4. Central Cast-Iron Valve Body, Bonnet, Packing Gland & Rotary Handwheel (rotor_pivot)
  const valveBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.valveHalfZ],
    [L.rPipe + 0.012 * S, -L.valveHalfZ],
    [L.rValveBody, -L.valveHalfZ + 0.045 * S],
    [L.rValveBody + 0.012 * S, 0],
    [L.rValveBody, L.valveHalfZ - 0.045 * S],
    [L.rPipe + 0.012 * S, L.valveHalfZ],
    [0, L.valveHalfZ]
  ], 20));
  valveBodyGeo.rotateX(Math.PI * 0.5);
  const valveBody = markNamedPart(makeMesh('pipe_valve_body', valveBodyGeo, matPipe));
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.08 * S],
    [0.115 * S, 0.08 * S],
    [0.115 * S, 0.19 * S],
    [0.095 * S, 0.22 * S],
    [0.082 * S, 0.34 * S],
    [0.098 * S, 0.35 * S],
    [0.098 * S, 0.38 * S],
    [0, 0.38 * S]
  ], 16));
  const bonnetMesh = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matPipe));
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0.365 * S],
    [0.056 * S, 0.365 * S],
    [0.056 * S, 0.415 * S],
    [0, 0.415 * S]
  ], 6);
  const glandNut = makeMesh('pipe_valve_gland_nut', glandGeo, matBrass);
  animGroup.add(glandNut);
  glandGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0.39 * S],
    [0.026 * S, 0.39 * S],
    [0.026 * S, L.valveWheelY + 0.01 * S],
    [0, L.valveWheelY + 0.01 * S]
  ], 10);
  const stemMesh = makeMesh('pipe_valve_stem', stemGeo, matBrass);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveWheelY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rValveWheel, 0.022 * S, 10, 24);
  rimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('pipe_valve_wheel_rim', rimGeo, matWheel)));
  rimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValveWheel * 1.92, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  for (let sp = 0; sp < 2; sp++) {
    const spoke = makeMesh(`pipe_valve_spoke_${sp + 1}`, spokeGeo, matWheel);
    spoke.rotation.y = sp * Math.PI * 0.5;
    rotorPivot.add(spoke);
  }
  spokeGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.048 * S, -0.028 * S],
    [0.048 * S, 0.026 * S],
    [0.032 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  rotorPivot.add(makeMesh('pipe_valve_wheel_hub', hubGeo, matBrass));
  hubGeo.dispose();

  // 5. Bottom Pipe Saddle Clamps & Vibration Pads
  const saddleGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rJacket + 0.016 * S, -0.036 * S],
    [L.rJacket + 0.016 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 18);
  saddleGeo.rotateX(Math.PI * 0.5);
  const padGeo = makeRoundedBox(0.24 * S, 0.028 * S, 0.088 * S, 0.008 * S, 1, 2.4);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'a' : 'b';
    const cz = sgn * L.clampZ;

    const saddle = makeMesh(`pipe_clamp_saddle_${tag}`, saddleGeo, matPipe);
    saddle.position.set(0, 0, cz);
    animGroup.add(saddle);

    const pad = makeMesh(`pipe_clamp_pad_${tag}`, padGeo, matRubber);
    pad.position.set(0, -(L.rJacket + 0.016 * S), cz);
    animGroup.add(pad);

    const foot = markNamedPart(makeMesh(`pipe_clamp_foot_${tag}`, footGeo, matPipe));
    foot.position.set(0, -(L.rJacket + 0.042 * S), cz);
    animGroup.add(foot);
  }
  saddleGeo.dispose();
  padGeo.dispose();
  footGeo.dispose();

  // 6. Front-Right Brass Pressure Gauge Assembly (strictly outside rotor_pivot sweep)
  const gaugeZ = Math.min(L.halfL - 0.19 * S, 0.28 * S);
  const gaugeCenterX = 0.19 * S;
  const gaugeCenterY = 0.28 * S;
  makeStrutBetween(
    'pipe_gauge_stem',
    [0.06 * S, 0.06 * S, gaugeZ - 0.02 * S],
    [gaugeCenterX, gaugeCenterY - L.rGauge * 0.72, gaugeZ],
    [0.022 * S, 0.018 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  );

  const gaugeCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [L.rGauge * 0.92, -0.036 * S],
    [L.rGauge, -0.026 * S],
    [L.rGauge, 0.030 * S],
    [L.rGauge * 0.96, 0.036 * S],
    [0, 0.036 * S]
  ], 18));
  gaugeCaseGeo.rotateX(Math.PI * 0.5);
  const gaugeCaseMesh = markNamedPart(makeMesh('pipe_gauge_case', gaugeCaseGeo, matBrass));
  gaugeCaseMesh.position.set(gaugeCenterX, gaugeCenterY, gaugeZ);
  animGroup.add(gaugeCaseMesh);
  gaugeCaseGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.011 * S, 8, 20);
  const bezelMesh = makeMesh('pipe_gauge_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(gaugeCenterX, gaugeCenterY, gaugeZ + 0.036 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('pipe_gauge_dial', gaugeCaseMesh, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.86, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.35);
  lensGeo.rotateX(Math.PI * 0.5);
  const lensMesh = makeMesh('pipe_gauge_lens', lensGeo, matGlass, false);
  lensMesh.position.set(gaugeCenterX, gaugeCenterY, gaugeZ + 0.016 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 7. Rear Upper Sight-Glass Pilot Lamp & Vent Cap (strictly outside rotor_pivot sweep)
  const sightBaseGeo = makeLatheProfile([
    [0, L.rJacket - 0.02 * S],
    [0.056 * S, L.rJacket - 0.02 * S],
    [0.056 * S, L.rJacket + 0.045 * S],
    [0, L.rJacket + 0.045 * S]
  ], 12);
  const sightBase = makeMesh('pipe_sight_glass_base', sightBaseGeo, matBrass);
  sightBase.position.set(0, 0, L.sightZ);
  animGroup.add(sightBase);
  sightBaseGeo.dispose();

  const sightCoreGeo = makeLatheProfile([
    [0, L.rJacket + 0.04 * S],
    [0.028 * S, L.rJacket + 0.04 * S],
    [0.028 * S, L.sightTopY - 0.03 * S],
    [0, L.sightTopY - 0.03 * S]
  ], 12);
  const sightCore = markNamedPart(makeMesh('pipe_sight_glass_core', sightCoreGeo, matGlow, false));
  sightCore.position.set(0, 0, L.sightZ);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = makeLatheProfile([
    [0, L.rJacket + 0.04 * S],
    [0.042 * S, L.rJacket + 0.04 * S],
    [0.042 * S, L.sightTopY - 0.025 * S],
    [0, L.sightTopY - 0.025 * S]
  ], 14);
  const sightGlass = makeMesh('pipe_sight_glass_tube', sightGlassGeo, matGlass, false);
  sightGlass.position.set(0, 0, L.sightZ);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const sightCapGeo = makeLatheProfile([
    [0, L.sightTopY - 0.03 * S],
    [0.054 * S, L.sightTopY - 0.03 * S],
    [0.046 * S, L.sightTopY],
    [0, L.sightTopY]
  ], 12);
  const sightCap = makeMesh('pipe_sight_glass_cap', sightCapGeo, matBrass);
  sightCap.position.set(0, 0, L.sightZ);
  animGroup.add(sightCap);
  sightCapGeo.dispose();

  // 8. Back-Side Stencil Plate (for rich back_34 readability)
  const stencilPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.11 * S, 0.21 * S, 0.006 * S, 1, 2.5));
  const stencilPlate = markNamedPart(makeMesh('pipe_stencil_plate', stencilPlateGeo, matPipe));
  stencilPlate.position.set(-(L.rValveBody + 0.004 * S), -0.02 * S, 0);
  animGroup.add(stencilPlate);
  stencilPlateGeo.dispose();

  mountSurfaceDecal('pipe_hazard_decal', stencilPlate, matStencil, [0.18 * S, 0.09 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Optional Side Steam Condensate Bypass Loop & Relief Whistle Valve (structure knob)
  if (L.hasBypassLoop) {
    const bypassPts = [
      [-L.rPipe * 0.72, 0.06 * S, -L.bypassZ],
      [-0.26 * S, 0.09 * S, -L.bypassZ],
      [-0.30 * S, 0.11 * S, -L.bypassZ * 0.45],
      [-0.31 * S, 0.11 * S, 0],
      [-0.30 * S, 0.11 * S, L.bypassZ * 0.45],
      [-0.26 * S, 0.09 * S, L.bypassZ],
      [-L.rPipe * 0.72, 0.06 * S, L.bypassZ]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, 0.028 * S, 24, 10, { capEnds: true });
    const bypassMesh = markNamedPart(makeMesh('pipe_bypass_loop', bypassGeo, matBrass));
    animGroup.add(bypassMesh);
    bypassGeo.dispose();

    const unionGeo = makeLatheProfile([
      [0, -0.026 * S],
      [0.044 * S, -0.026 * S],
      [0.044 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 6);
    unionGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
      const union = makeMesh(`pipe_bypass_union_${sgn < 0 ? 'a' : 'b'}`, unionGeo, matPipe);
      union.position.set(-0.20 * S, 0.075 * S, sgn * L.bypassZ);
      animGroup.add(union);
    }
    unionGeo.dispose();

    const reliefStemGeo = makeLatheProfile([
      [0, 0.09 * S],
      [0.036 * S, 0.09 * S],
      [0.032 * S, 0.21 * S],
      [0.042 * S, 0.23 * S],
      [0.042 * S, 0.26 * S],
      [0, 0.26 * S]
    ], 12);
    const reliefStem = markNamedPart(makeMesh('pipe_relief_valve', reliefStemGeo, matBrass));
    reliefStem.position.set(-0.31 * S, 0, 0);
    animGroup.add(reliefStem);
    reliefStemGeo.dispose();

    const reliefRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
    reliefRingGeo.rotateX(Math.PI * 0.5);
    const reliefRing = makeMesh('pipe_relief_glow_ring', reliefRingGeo, matGlow, false);
    reliefRing.position.set(-0.31 * S, 0.19 * S, 0);
    animGroup.add(reliefRing);
    reliefRingGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('port_a', animGroup, [0, 0, -L.halfL], [0, Math.PI, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('port_b', animGroup, [0, 0, L.halfL], [0, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('vfx_exhaust', animGroup, [0, L.sightTopY + 0.01 * S, L.sightZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_boiler_pipe_main',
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