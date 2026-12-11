// Asset: steampunk_pressure_pipe | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (locked)
// Modular flanged steampunk steam conduit with rotary valve wheel, regulator cog, PSI dial & glowing sight-glass.

export const meta = {
  id: 'steampunk_pressure_pipe',
  name: 'Steampunk Pressure Pipe',
  pack: 'steampunk',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'pressure_valve', 'customizable_colorway'],
  sceneTags: ['steampunk', 'pipe', 'valve', 'pressure', 'machinery', 'brass', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Rear flanged steam conduit port (-Z) for modular pipe chaining',
    port_b: 'Front flanged steam conduit port (+Z) for modular pipe chaining',
    vfx_exhaust: 'Upper valve relief vent for steam jet or pressure status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_brass',
      options: ['copper_brass', 'cast_iron_foundry', 'aether_bronze']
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
      min: 1.10,
      max: 2.20,
      step: 0.10
    },
    flangeBolts: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Copper Brass Manifold',
      values: { colorway: 'copper_brass', accentColor: '', pipeLength: 1.60, flangeBolts: 6, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Foundry Coupler',
      values: { colorway: 'cast_iron_foundry', accentColor: '', pipeLength: 1.10, flangeBolts: 4, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 8-Bolt Aether Conduit',
      values: { colorway: 'aether_bronze', accentColor: '', pipeLength: 2.20, flangeBolts: 8, hasValveWheel: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pressurized Aether Pipe',
      values: { colorway: 'aether_bronze', accentColor: '#00E5FF', pipeLength: 1.70, flangeBolts: 6, hasValveWheel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Valveless Foundry Trunk',
      values: { colorway: 'cast_iron_foundry', accentColor: '#FF9E2C', pipeLength: 1.90, flangeBolts: 8, hasValveWheel: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steampunk_brass_boiler',
    'steampunk_pipe_elbow_90',
    'steampunk_pressure_gauge_pillar',
    'steampunk_steam_turbine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeCogPoints, makeBeveledExtrude, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_brass', 'cast_iron_foundry', 'aether_bronze'], 'copper_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeLength = clamp(options.pipeLength, 1.10, 2.20, 1.60);
  const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipeLength, flangeBolts, hasValveWheel, nightMode, scale: S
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
    copper_brass: {
      pipe: '#B86B43',
      brass: '#D4A24C',
      iron: '#3A414A',
      rubber: '#262A30',
      wheel: '#C93B4B',
      glow: '#FF9E2C'
    },
    cast_iron_foundry: {
      pipe: '#4E5763',
      brass: '#C79B52',
      iron: '#2E343D',
      rubber: '#1F2328',
      wheel: '#D48A2C',
      glow: '#FF6B35'
    },
    aether_bronze: {
      pipe: '#7A5C43',
      brass: '#E2BA64',
      iron: '#2B3942',
      rubber: '#1E2429',
      wheel: '#2F6FD6',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfLen = (pipeLength * 0.5) * S;
  const rPipe = 0.125 * S;
  const rFlange = 0.198 * S;
  const flangeThick = 0.056 * S;
  const manifoldW = 0.34 * S;
  const manifoldH = 0.33 * S;
  const manifoldD = 0.44 * S;
  const valveY = manifoldH * 0.5 + 0.175 * S;
  const rWheel = 0.175 * S;
  const gearX = manifoldW * 0.5 + 0.072 * S;
  const rGear = 0.118 * S;
  const rGauge = 0.088 * S;
  const gaugeDepth = 0.058 * S;
  const rBolt = 0.019 * S;
  const rBypass = 0.026 * S;
  const clampZ = Math.min(halfLen - 0.18 * S, manifoldD * 0.5 + 0.22 * S);

  const L = strictLayout({
    S, halfLen, rPipe, rFlange, flangeThick,
    manifoldW, manifoldH, manifoldD,
    valveY, rWheel, gearX, rGear,
    rGauge, gaugeDepth, rBolt, rBypass, clampZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matPipe = makeMat('mat_pipe_copper', 'primary_surface', {
    color: pal.pipe, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrassSpinY = makeMat('mat_pipe_brass_spiny', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matBrassSpinX = makeMat('mat_pipe_brass_spinx', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_x'
  });
  const matIron = makeMat('mat_pipe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_pipe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.03,
    microKind: 'rubber'
  });
  const matWheel = makeMat('mat_pipe_wheel', 'cloth_accent', {
    color: pal.wheel, roughness: 0.34, metalness: 0.16,
    aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
    color: '#A8E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pipe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_pipe_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B241B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 34, -Math.PI * 0.18, Math.PI * 0.24);
    ctx2d.stroke();

    for (let i = 0; i <= 10; i++) {
      const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      const rIn = i % 2 === 0 ? rad - 56 : rad - 42;
      ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#2B241B';
      ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * (rad - 18), cy + Math.sin(ang) * (rad - 18));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2B241B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + rad * 0.44, w * 0.55);

    const needleAng = -Math.PI * 0.22;
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleAng) * 32, cy - Math.sin(needleAng) * 32);
    ctx2d.lineTo(cx + Math.cos(needleAng) * (rad - 48), cy + Math.sin(needleAng) * (rad - 48));
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.32, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matNameplateDecal = makeCanvasDecal('mat_pipe_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D388';
    ctx2d.font = 'bold 52px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEAM MK-IV', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pipe_copper) matByName.mat_pipe_copper.color.set(p.pipe);
    if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
    if (matByName.mat_pipe_brass_spiny) matByName.mat_pipe_brass_spiny.color.set(p.brass);
    if (matByName.mat_pipe_brass_spinx) matByName.mat_pipe_brass_spinx.color.set(p.brass);
    if (matByName.mat_pipe_iron) matByName.mat_pipe_iron.color.set(p.iron);
    if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
    if (matByName.mat_pipe_wheel) matByName.mat_pipe_wheel.color.set(p.wheel);
    if (matByName.mat_pipe_glow) {
      matByName.mat_pipe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pipe_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_pipe_glow, gHex, 1.55);
    }
    if (matByName.mat_pipe_gauge_decal) {
      setDayEmissive(matByName.mat_pipe_gauge_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_pipe_gauge_decal, gHex, 0.95);
    }
  });

  // 1. Primary Steam Conduit Barrel along Z (OD = 0.25 * S, watertight)
  const rBead = L.rPipe + 0.014 * S;
  const barrelPairs = [
    [0, -L.halfLen],
    [L.rPipe * 0.74, -L.halfLen],
    [L.rPipe * 0.74, -L.halfLen + 0.022 * S],
    [L.rPipe, -L.halfLen + 0.022 * S],
    [L.rPipe, -L.halfLen * 0.56],
    [rBead, -L.halfLen * 0.54],
    [rBead, -L.halfLen * 0.48],
    [L.rPipe, -L.halfLen * 0.46],
    [L.rPipe, L.halfLen * 0.46],
    [rBead, L.halfLen * 0.48],
    [rBead, L.halfLen * 0.54],
    [L.rPipe, L.halfLen * 0.56],
    [L.rPipe, L.halfLen - 0.022 * S],
    [L.rPipe * 0.74, L.halfLen - 0.022 * S],
    [L.rPipe * 0.74, L.halfLen],
    [0, L.halfLen]
  ];
  const barrelGeo = makeLatheProfile(barrelPairs, 20);
  barrelGeo.rotateX(Math.PI * 0.5);
  const barrelMesh = markNamedPart(makeMesh('pipe_main_barrel', barrelGeo, matPipe));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Central Cast-Iron Valve Manifold & Brass Neck Collars
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.036 * S, 2, smoothVal));
  const manifoldMesh = markNamedPart(makeMesh('pipe_manifold_body', manifoldGeo, matIron));
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rPipe + 0.034 * S, -0.028 * S],
    [L.rPipe + 0.042 * S, -0.014 * S],
    [L.rPipe + 0.042 * S, 0.014 * S],
    [L.rPipe + 0.034 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  collarGeo.rotateX(Math.PI * 0.5);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const collar = makeMesh(`pipe_manifold_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(0, 0, sz * (L.manifoldD * 0.5 + 0.012 * S));
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. End Flanges, Rubber Gaskets & Configurable Perimeter Bolts
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.flangeThick * 0.5],
    [L.rFlange - 0.008 * S, -L.flangeThick * 0.5],
    [L.rFlange, -L.flangeThick * 0.34],
    [L.rFlange, L.flangeThick * 0.34],
    [L.rFlange - 0.008 * S, L.flangeThick * 0.5],
    [0, L.flangeThick * 0.5]
  ], 20));
  flangeGeo.rotateX(Math.PI * 0.5);

  const gasketGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rFlange + 0.008 * S, -0.012 * S],
    [L.rFlange + 0.008 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  gasketGeo.rotateX(Math.PI * 0.5);

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.flangeThick * 0.68],
    [L.rBolt, -L.flangeThick * 0.68],
    [L.rBolt, L.flangeThick * 0.68],
    [0, L.flangeThick * 0.68]
  ], 6));
  boltGeo.rotateX(Math.PI * 0.5);

  const rBoltRing = L.rPipe + (L.rFlange - L.rPipe) * 0.54;
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const zFlange = sz * (L.halfLen - L.flangeThick * 0.5 - 0.012 * S);
    const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matIron));
    flange.position.set(0, 0, zFlange);
    animGroup.add(flange);

    const gasket = makeMesh(`pipe_gasket_${tag}`, gasketGeo, matRubber);
    gasket.position.set(0, 0, sz * (L.halfLen - 0.008 * S));
    animGroup.add(gasket);

    for (let b = 0; b < flangeBolts; b++) {
      const ang = (b / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
      const bolt = makeMesh(`pipe_flange_bolt_${tag}_${b + 1}`, boltGeo, matBrass);
      bolt.position.set(Math.cos(ang) * rBoltRing, Math.sin(ang) * rBoltRing, zFlange);
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();
  gasketGeo.dispose();
  boltGeo.dispose();

  // 4. Pipe Support Clamps & Matte Rubber Isolator Pads
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPipe * 2.48, L.rPipe * 2.38, 0.068 * S, 0.014 * S, 2, smoothVal));
  const padGeo = makeRoundedBox(L.rPipe * 2.66, 0.036 * S, 0.096 * S, 0.008 * S, 1, 2.6);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const clampMesh = makeMesh(`pipe_clamp_${tag}`, clampGeo, matIron);
    clampMesh.position.set(0, -0.022 * S, sz * L.clampZ);
    animGroup.add(clampMesh);

    const padMesh = makeMesh(`pipe_rubber_pad_${tag}`, padGeo, matRubber);
    padMesh.position.set(0, -L.rPipe * 1.24 - 0.018 * S, sz * L.clampZ);
    animGroup.add(padMesh);
  }
  clampGeo.dispose();
  padGeo.dispose();

  // 5. Top Valve Bonnet & Rotary Handwheel Pivot (`rotor_pivot`, Y-axis spin)
  const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.032 * S],
    [0.068 * S, 0.052 * S],
    [0.068 * S, 0.115 * S],
    [0.082 * S, 0.125 * S],
    [0.082 * S, 0.145 * S],
    [0, 0.145 * S]
  ], 14));
  const bonnetMesh = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matBrass));
  bonnetMesh.position.set(0, L.manifoldH * 0.5 - 0.012 * S, 0);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  const stemGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.095 * S], [0, 0.095 * S]], 10);
  const stemMesh = makeMesh('pipe_valve_stem', stemGeo, matIron);
  stemMesh.position.set(0, L.manifoldH * 0.5 + 0.115 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const capNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.044 * S, -0.022 * S],
    [0.044 * S, 0.018 * S],
    [0.026 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 6));
  rotorPivot.add(markNamedPart(makeMesh('pipe_valve_cap_nut', capNutGeo, matBrassSpinY)));
  capNutGeo.dispose();

  if (hasValveWheel) {
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024 * S, 10, 20);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pipe_valve_rim', wheelRimGeo, matWheel)));
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    const spoke1 = makeMesh('pipe_valve_spoke_1', spokeGeo, matBrassSpinY);
    const spoke2 = makeMesh('pipe_valve_spoke_2', spokeGeo, matBrassSpinY);
    spoke2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(spoke1, spoke2);
    spokeGeo.dispose();

    const gripGeo = makeLatheProfile([[0, -0.012 * S], [0.028 * S, -0.012 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]], 8);
    for (let g = 0; g < 4; g++) {
      const ang = g * Math.PI * 0.5 + Math.PI * 0.25;
      const grip = makeMesh(`pipe_valve_grip_${g + 1}`, gripGeo, matBrassSpinY);
      grip.position.set(Math.cos(ang) * L.rWheel, 0.020 * S, Math.sin(ang) * L.rWheel);
      rotorPivot.add(grip);
    }
    gripGeo.dispose();
  }

  // 6. Side Pressure-Regulator Cog (`gear_pivot`, X-axis spin, +X hero asymmetry)
  const gearBossGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.072 * S], [0, 0.072 * S]], 12);
  gearBossGeo.rotateZ(-Math.PI * 0.5);
  const gearBoss = makeMesh('pipe_gear_boss', gearBossGeo, matIron);
  gearBoss.position.set(L.manifoldW * 0.5 - 0.014 * S, 0, 0);
  animGroup.add(gearBoss);
  gearBossGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, 0, 0], {
    role: 'regulator_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.46),
    0.044 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('pipe_regulator_gear', cogGeo, matBrassSpinX)));
  cogGeo.dispose();

  const gearHubGeo = makeLatheProfile([[0, -0.036 * S], [0.042 * S, -0.036 * S], [0.042 * S, 0.036 * S], [0, 0.036 * S]], 10);
  gearHubGeo.rotateZ(-Math.PI * 0.5);
  gearPivot.add(makeMesh('pipe_gear_hub', gearHubGeo, matIron));
  gearHubGeo.dispose();

  // 7. Front-Upper Brass Pressure Gauge (512px circular dial + glass lens)
  const gaugeX = -0.145 * S;
  const gaugeY = L.manifoldH * 0.5 + 0.095 * S;
  const gaugeZ = L.manifoldD * 0.34;

  const gaugeNeckGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.11 * S], [0, 0.11 * S]], 10);
  const gaugeNeck = makeMesh('pipe_gauge_neck', gaugeNeckGeo, matBrass);
  gaugeNeck.position.set(gaugeX, L.manifoldH * 0.5 - 0.020 * S, gaugeZ);
  animGroup.add(gaugeNeck);
  gaugeNeckGeo.dispose();

  const gaugeHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.gaugeDepth * 0.5],
    [L.rGauge * 0.86, -L.gaugeDepth * 0.5],
    [L.rGauge, -L.gaugeDepth * 0.28],
    [L.rGauge, L.gaugeDepth * 0.36],
    [L.rGauge * 0.90, L.gaugeDepth * 0.5],
    [0, L.gaugeDepth * 0.5]
  ], 18));
  gaugeHousingGeo.rotateX(Math.PI * 0.5);
  const gaugeHousing = markNamedPart(makeMesh('pipe_gauge_housing', gaugeHousingGeo, matBrass));
  gaugeHousing.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  mountSurfaceDecal('pipe_gauge_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.88, 0.012 * S, 8, 20);
  const bezelMesh = makeMesh('pipe_gauge_bezel', bezelGeo, matIron);
  bezelMesh.position.set(gaugeX, gaugeY, gaugeZ + L.gaugeDepth * 0.5 + 0.005 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const lensGeo = makeLatheProfile([[0, 0], [L.rGauge * 0.84, 0], [L.rGauge * 0.62, 0.012 * S], [0, 0.018 * S]], 16);
  lensGeo.rotateX(Math.PI * 0.5);
  const lensMesh = makeMesh('pipe_gauge_glass', lensGeo, matGlass, false);
  lensMesh.position.set(gaugeX, gaugeY, gaugeZ + L.gaugeDepth * 0.5 + 0.008 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 8. Left-Side Glowing Sight-Glass & Copper Bypass Tube (-X hero asymmetry)
  const sightX = -(L.manifoldW * 0.5 + 0.062 * S);
  const capGeo = makeLatheProfile([[0, -0.022 * S], [0.046 * S, -0.022 * S], [0.046 * S, 0.022 * S], [0, 0.022 * S]], 12);
  for (const [tag, sy] of [['top', 0.095 * S], ['bot', -0.095 * S]]) {
    const sCap = makeMesh(`pipe_sight_cap_${tag}`, capGeo, matBrass);
    sCap.position.set(sightX, sy, 0);
    animGroup.add(sCap);
  }
  capGeo.dispose();

  const coreGeo = makeLatheProfile([[0, -0.088 * S], [0.024 * S, -0.088 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]], 12);
  const coreMesh = markNamedPart(makeMesh('pipe_sight_core', coreGeo, matGlow, false));
  coreMesh.position.set(sightX, 0, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const sleeveGeo = makeLatheProfile([[0, -0.086 * S], [0.038 * S, -0.086 * S], [0.038 * S, 0.086 * S], [0, 0.086 * S]], 14);
  const sleeveMesh = makeMesh('pipe_sight_glass', sleeveGeo, matGlass, false);
  sleeveMesh.position.set(sightX, 0, 0);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const bypassPts = [
    [-L.manifoldW * 0.42, 0.095 * S, 0],
    [sightX, 0.095 * S, 0],
    [sightX - 0.035 * S, 0.095 * S, -0.085 * S],
    [sightX - 0.035 * S, -0.095 * S, -0.085 * S],
    [sightX, -0.095 * S, 0],
    [-L.manifoldW * 0.42, -0.095 * S, 0]
  ];
  const bypassGeo = makeTaperedTube(bypassPts, L.rBypass, 22, 10, { profile: 'round' });
  const bypassMesh = markNamedPart(makeMesh('pipe_bypass_tube', bypassGeo, matPipe));
  animGroup.add(bypassMesh);
  bypassGeo.dispose();

  // 9. Rear Nameplate & Underside Condensate Drain Petcock (back_34 & bottom polish)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.082 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('pipe_rear_plate', plateGeo, matBrass));
  rearPlate.position.set(0, 0.065 * S, -(L.manifoldD * 0.5 + 0.009 * S));
  animGroup.add(rearPlate);
  plateGeo.dispose();

  mountSurfaceDecal('pipe_rear_stencil', rearPlate, matNameplateDecal, [0.19 * S, 0.068 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drainStemGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.085 * S], [0, 0.085 * S]], 10);
  const drainStem = makeMesh('pipe_drain_stem', drainStemGeo, matBrass);
  drainStem.position.set(0, -(L.manifoldH * 0.5 + 0.068 * S), 0);
  animGroup.add(drainStem);
  drainStemGeo.dispose();

  const drainKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const drainKnob = makeMesh('pipe_drain_knob', drainKnobGeo, matWheel);
  drainKnob.position.set(0, -(L.manifoldH * 0.5 + 0.072 * S), 0);
  animGroup.add(drainKnob);
  drainKnobGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [0, 0, -L.halfLen], [0, Math.PI, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('port_b', animGroup, [0, 0, L.halfLen], [0, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('vfx_exhaust', animGroup, [0, L.valveY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_thruster']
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