// Asset: industrial_pressure_gauge | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Features: Flanged T-manifold, 512px circular dial, zeroed needle pivot, optional relief valve wheel

export const meta = {
  id: 'industrial_pressure_gauge',
  name: 'Industrial Pressure Gauge',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['pressure', 'gauge', 'dial', 'factory', 'machinery', 'industrial', 'valve', 'steampunk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged pipe inlet port for connecting steam or hydraulic lines',
    port_b: 'Right flanged pipe outlet port for inline manifold chaining'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_steam',
      options: ['brass_steam', 'factory_steel', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasReliefValve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressureLevel: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Brass Steam Gauge',
      values: { colorway: 'brass_steam', accentColor: '', dialRadius: 0.34, hasReliefValve: true, pressureLevel: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Inline Gauge',
      values: { colorway: 'factory_steel', accentColor: '', dialRadius: 0.26, hasReliefValve: false, pressureLevel: 0.15, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Heavy Overpressure Unit',
      values: { colorway: 'hazard_yellow', accentColor: '', dialRadius: 0.44, hasReliefValve: true, pressureLevel: 0.85, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Redline Alert',
      values: { colorway: 'brass_steam', accentColor: '#00E5FF', dialRadius: 0.36, hasReliefValve: true, pressureLevel: 0.92, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Steel Dial',
      values: { colorway: 'factory_steel', accentColor: '#FF9E2C', dialRadius: 0.38, hasReliefValve: false, pressureLevel: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'steam_relief_valve',
    'flanged_pipe_elbow',
    'industrial_boiler_tank',
    'factory_control_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_steam', 'factory_steel', 'hazard_yellow'], 'brass_steam');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialRadius = clamp(options.dialRadius, 0.26, 0.44, 0.34);
  const hasReliefValve = options.hasReliefValve !== undefined ? Boolean(options.hasReliefValve) : true;
  const pressureLevel = clamp(options.pressureLevel, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, dialRadius, hasReliefValve, pressureLevel, nightMode, scale: S });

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
    brass_steam:   { casing: '#363D47', brass: '#D4A24C', steel: '#4B5360', base: '#252932', valve: '#C93B4B', dialBg: '#F6EEDB', dialInk: '#1F242C', glow: '#FF9E2C' },
    factory_steel: { casing: '#46505E', brass: '#B8C4D0', steel: '#323944', base: '#20242C', valve: '#2F6FD6', dialBg: '#EBF0F5', dialInk: '#1B222C', glow: '#00E5FF' },
    hazard_yellow: { casing: '#D99B26', brass: '#3A414A', steel: '#2E343E', base: '#1E2229', valve: '#C93B4B', dialBg: '#FFF6E5', dialInk: '#1A1E24', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_steam;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rDial = dialRadius * S;
  const rDialFace = rDial * 0.84;
  const rBezel = rDial + 0.032 * S;
  const drumHalfD = 0.125 * S;
  const baseW = 0.68 * S;
  const baseH = 0.11 * S;
  const baseD = 0.42 * S;
  const rPipe = 0.095 * S;
  const rFlange = 0.155 * S;
  const pipeHalfL = 0.44 * S;
  const flangeThick = 0.042 * S;
  const manifoldY = baseH + rPipe * 0.92;
  const rStem = 0.068 * S;
  const stemH = 0.24 * S;
  const dialY = manifoldY + rPipe * 0.72 + stemH + rDial - 0.035 * S;
  const dialFaceZ = drumHalfD + 0.004 * S;
  const needleZ = dialFaceZ + 0.020 * S;
  const glassBaseZ = needleZ + 0.020 * S;
  const rBeacon = 0.052 * S;
  const beaconY = dialY + rBezel + 0.055 * S;
  const valveY = manifoldY + rPipe * 0.72 + stemH * 0.46;
  const valveWheelX = rStem + 0.22 * S;
  const rValveWheel = 0.125 * S;

  const L = strictLayout({
    S, rDial, rDialFace, rBezel, drumHalfD, baseW, baseH, baseD,
    rPipe, rFlange, pipeHalfL, flangeThick, manifoldY, rStem, stemH,
    dialY, dialFaceZ, needleZ, glassBaseZ, rBeacon, beaconY,
    valveY, valveWheelX, rValveWheel
  });

  const matBase = makeMat('mat_gauge_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matCasing = makeMat('mat_gauge_casing', 'primary_surface', {
    color: pal.casing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_gauge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_gauge_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matNeedle = makeMat('mat_gauge_needle', 'metal_hardware', {
    color: pal.valve, roughness: 0.20, metalness: 0.32, hdrMetalness: 0.60, aoAxis: 'radial_z'
  });
  const matNeedleHub = makeMat('mat_gauge_needle_hub', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matValveWheel = makeMat('mat_gauge_valve_wheel', 'cloth_accent', {
    color: pal.valve, roughness: 0.30, metalness: 0.28, aoAxis: 'radial_x'
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#AEE3FA', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const isRedline = pressureLevel >= 0.8;
  const beaconDayInt = isRedline ? 0.55 : 0.22;
  const beaconNightInt = isRedline ? 1.65 : 1.25;
  const matGlow = makeMat('mat_gauge_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? beaconNightInt : beaconDayInt,
    dayEmissive: glowHex, dayEmissiveIntensity: beaconDayInt,
    nightEmissive: glowHex, nightEmissiveIntensity: beaconNightInt,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.dialInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    const startA = Math.PI * 0.75;
    const sweepA = Math.PI * 1.5;
    const zones = [
      [0.0, 0.55, '#3B8C5A'],
      [0.55, 0.80, '#E89B24'],
      [0.80, 1.0, '#D63638']
    ];
    ctx2d.lineWidth = 22;
    for (const [z0, z1, col] of zones) {
      ctx2d.strokeStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, startA + sweepA * z0, startA + sweepA * z1);
      ctx2d.stroke();
    }

    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const a = startA + sweepA * t;
      const isMajor = i % 4 === 0;
      const r0 = rad * (isMajor ? 0.64 : 0.72);
      const r1 = rad * 0.86;
      ctx2d.strokeStyle = pal.dialInk;
      ctx2d.lineWidth = isMajor ? 8 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();

      if (isMajor) {
        const val = String(i * 5);
        const rTxt = rad * 0.49;
        ctx2d.fillStyle = pal.dialInk;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(val, cx + Math.cos(a) * rTxt, cy + Math.sin(a) * rTxt, 68);
      }
    }

    ctx2d.fillStyle = pal.dialInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PSI / BAR', cx, cy + rad * 0.44, rad * 0.9);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#6B7280';
    ctx2d.fillText('CLASS 1.0', cx, cy + rad * 0.62, rad * 0.75);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.42
  });

  const matRearPlate = makeCanvasDecal('mat_gauge_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D-100', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('MAX 100 PSI', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_steam;
    const gHex = rHex(applied.accentColor, p.glow);
    const highP = Number(applied.pressureLevel) >= 0.8;
    if (matByName.mat_gauge_base) matByName.mat_gauge_base.color.set(p.base);
    if (matByName.mat_gauge_casing) matByName.mat_gauge_casing.color.set(p.casing);
    if (matByName.mat_gauge_brass) matByName.mat_gauge_brass.color.set(p.brass);
    if (matByName.mat_gauge_steel) matByName.mat_gauge_steel.color.set(p.steel);
    if (matByName.mat_gauge_needle) matByName.mat_gauge_needle.color.set(p.valve);
    if (matByName.mat_gauge_needle_hub) matByName.mat_gauge_needle_hub.color.set(p.brass);
    if (matByName.mat_gauge_valve_wheel) matByName.mat_gauge_valve_wheel.color.set(p.valve);
    if (matByName.mat_gauge_beacon) {
      matByName.mat_gauge_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_gauge_beacon, gHex, highP ? 0.55 : 0.22);
      setNightEmissive(matByName.mat_gauge_beacon, gHex, highP ? 1.65 : 1.25);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_gauge_dial_decal, '#FFE8B8', 0.42);
    }
  });

  // 1. Base plinth & anchor bolts
  const basePlinth = markNamedPart(makeMesh(
    'gauge_base_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, 2.5)),
    matBase
  ));
  basePlinth.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(basePlinth);

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.58, 0.06 * S, L.rPipe * 2.1, 0.014 * S, 2, 2.5));
  const saddleMesh = makeMesh('gauge_pipe_saddle', saddleGeo, matSteel);
  saddleMesh.position.set(0, L.baseH + 0.022 * S, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.032 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`gauge_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.39), L.baseH + 0.012 * S, sz * (L.baseD * 0.35));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Horizontal flanged T-manifold pipe & pipe ports
  const pipeBodyGeo = makeLatheProfile([
    [0, -L.pipeHalfL],
    [L.rPipe, -L.pipeHalfL],
    [L.rPipe, -0.15 * S],
    [L.rPipe * 1.18, -0.12 * S],
    [L.rPipe * 1.18, 0.12 * S],
    [L.rPipe, 0.15 * S],
    [L.rPipe, L.pipeHalfL],
    [0, L.pipeHalfL]
  ], 18);
  pipeBodyGeo.rotateZ(-Math.PI * 0.5);
  const pipeBody = markNamedPart(makeMesh('gauge_manifold_pipe', pipeBodyGeo, matSteel));
  pipeBody.position.set(0, L.manifoldY, 0);
  animGroup.add(pipeBody);
  pipeBodyGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeThick],
    [L.rPipe * 1.15, L.flangeThick],
    [L.rPipe * 1.15, L.flangeThick + 0.022 * S],
    [0, L.flangeThick + 0.022 * S]
  ], 18);
  const fBoltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.028 * S, 6);
  fBoltGeo.rotateZ(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const flange = markNamedPart(makeMesh(`gauge_pipe_flange_${tag}`, flangeGeo, matSteel));
    flange.rotation.z = sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.pipeHalfL + L.flangeThick), L.manifoldY, 0);
    animGroup.add(flange);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const fb = makeMesh(`gauge_flange_bolt_${tag}_${bi + 1}`, fBoltGeo, matBrass);
      fb.position.set(
        sgn * (L.pipeHalfL + L.flangeThick + 0.008 * S),
        L.manifoldY + Math.sin(ang) * (L.rFlange * 0.78),
        Math.cos(ang) * (L.rFlange * 0.78)
      );
      animGroup.add(fb);
    }
  }
  flangeGeo.dispose();
  fBoltGeo.dispose();

  // 3. Vertical riser stem & hex union nut
  const stemBaseY = L.manifoldY + L.rPipe * 0.55;
  const stemTopY = L.dialY - L.rDial + 0.05 * S;
  const stemLen = Math.max(0.14 * S, stemTopY - stemBaseY);
  const stemGeo = makeLatheProfile([
    [0, 0],
    [L.rStem * 1.38, 0],
    [L.rStem * 1.38, 0.036 * S],
    [L.rStem, 0.052 * S],
    [L.rStem, stemLen - 0.045 * S],
    [L.rStem * 1.30, stemLen - 0.030 * S],
    [L.rStem * 1.30, stemLen],
    [0, stemLen]
  ], 16);
  const stemMesh = markNamedPart(makeMesh('gauge_riser_stem', stemGeo, matBrass));
  stemMesh.position.set(0, stemBaseY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const unionNutGeo = new THREE.CylinderGeometry(L.rStem * 1.56, L.rStem * 1.56, 0.062 * S, 6);
  const unionNut = markNamedPart(makeMesh('gauge_union_nut', unionNutGeo, matBrass));
  unionNut.position.set(0, stemBaseY + stemLen * 0.52, 0);
  animGroup.add(unionNut);
  unionNutGeo.dispose();

  // 4. Hero gauge drum casing, front bezel, dial face, glass dome & rear plate
  const drumGeo = makeLatheProfile([
    [0, -L.drumHalfD - 0.022 * S],
    [L.rDial * 0.76, -L.drumHalfD - 0.022 * S],
    [L.rDial * 0.88, -L.drumHalfD],
    [L.rDial, -L.drumHalfD + 0.025 * S],
    [L.rDial * 1.03, -L.drumHalfD * 0.25],
    [L.rDial * 1.03, L.drumHalfD * 0.45],
    [L.rDial, L.drumHalfD],
    [0, L.drumHalfD]
  ], 24);
  drumGeo.rotateX(Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('gauge_drum_casing', drumGeo, matCasing));
  drumMesh.position.set(0, L.dialY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [L.rDialFace, L.drumHalfD - 0.012 * S],
    [L.rBezel, L.drumHalfD - 0.012 * S],
    [L.rBezel, L.drumHalfD + 0.036 * S],
    [L.rDial * 0.96, L.drumHalfD + 0.046 * S],
    [L.rDialFace + 0.008 * S, L.drumHalfD + 0.042 * S],
    [L.rDialFace, L.drumHalfD + 0.024 * S],
    [L.rDialFace, L.drumHalfD - 0.012 * S]
  ], 24);
  bezelGeo.rotateX(Math.PI * 0.5);
  const bezelMesh = markNamedPart(makeMesh('gauge_front_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, L.dialY, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const dialFaceGeo = new THREE.CylinderGeometry(L.rDialFace, L.rDialFace, 0.012 * S, 24);
  dialFaceGeo.rotateX(Math.PI * 0.5);
  const dialFaceMesh = markNamedPart(makeMesh('gauge_dial_face', dialFaceGeo, matBase));
  dialFaceMesh.position.set(0, L.dialY, L.dialFaceZ - 0.006 * S);
  animGroup.add(dialFaceMesh);
  dialFaceGeo.dispose();

  const decalDiam = L.rDialFace * 1.80;
  mountSurfaceDecal('gauge_dial_graphic', dialFaceMesh, matDialDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bezelRivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let ri = 0; ri < 6; ri++) {
    const a = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const rRing = (L.rDialFace + L.rBezel) * 0.52;
    const riv = makeMesh(`gauge_bezel_screw_${ri + 1}`, bezelRivetGeo, matSteel);
    riv.position.set(Math.cos(a) * rRing, L.dialY + Math.sin(a) * rRing, L.drumHalfD + 0.044 * S);
    animGroup.add(riv);
  }
  bezelRivetGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, L.glassBaseZ + 0.044 * S],
    [L.rDialFace * 0.45, L.glassBaseZ + 0.036 * S],
    [L.rDialFace * 0.80, L.glassBaseZ + 0.018 * S],
    [L.rDialFace * 0.99, L.glassBaseZ],
    [L.rDialFace * 0.99, L.glassBaseZ - 0.008 * S],
    [L.rDialFace * 0.78, L.glassBaseZ + 0.010 * S],
    [L.rDialFace * 0.44, L.glassBaseZ + 0.028 * S],
    [0, L.glassBaseZ + 0.036 * S]
  ], 22);
  glassGeo.rotateX(Math.PI * 0.5);
  const glassMesh = markNamedPart(makeMesh('gauge_glass_dome', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.dialY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Rear inspection plate, bolts & nameplate (Back-3/4 polish)
  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDial * 0.98, L.rDial * 0.56, 0.024 * S, 0.008 * S, 1, 2.6));
  const rearCap = markNamedPart(makeMesh('gauge_rear_plate', rearCapGeo, matSteel));
  rearCap.position.set(0, L.dialY, -L.drumHalfD - 0.026 * S);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  mountSurfaceDecal('gauge_rear_nameplate', rearCap, matRearPlate, [L.rDial * 0.82, L.rDial * 0.42], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 6);
  rearBoltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rb = makeMesh(`gauge_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearBoltGeo, matBrass);
      rb.position.set(sx * L.rDial * 0.42, L.dialY + sy * L.rDial * 0.20, -L.drumHalfD - 0.036 * S);
      animGroup.add(rb);
    }
  }
  rearBoltGeo.dispose();

  // 5. Rotating dial needle (`rotor_pivot`, Zeroed Rest Pose)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.dialY, L.needleZ], {
    role: 'gauge_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const needleAngleRad = (0.75 - pressureLevel * 1.5) * Math.PI;
  const needleOffset = makeOffsetGroup(rotorPivot, 'needle_angle_offset', { rot: [0, 0, needleAngleRad] });

  const needleLen = L.rDialFace * 0.78;
  const tailLen = L.rDialFace * 0.24;
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, -tailLen],
    [0.016 * S, -tailLen],
    [0.012 * S, 0.0],
    [0.004 * S, needleLen],
    [0.0, needleLen + 0.016 * S],
    [-0.004 * S, needleLen],
    [-0.012 * S, 0.0]
  ], 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  needleOffset.add(markNamedPart(makeMesh('gauge_dial_needle', needleGeo, matNeedle)));
  needleGeo.dispose();

  const needleCapGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.036 * S, -0.006 * S],
    [0.036 * S, 0.010 * S],
    [0.020 * S, 0.018 * S],
    [0, 0.020 * S]
  ], 14);
  needleCapGeo.rotateX(Math.PI * 0.5);
  needleOffset.add(makeMesh('gauge_needle_cap', needleCapGeo, matNeedleHub));
  needleCapGeo.dispose();

  // 6. Top warning beacon & asymmetric left copper siphon loop
  const beaconPedGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.35, 0],
    [L.rBeacon * 1.25, 0.032 * S],
    [L.rBeacon * 0.96, 0.056 * S],
    [0, 0.056 * S]
  ], 14);
  const beaconPed = markNamedPart(makeMesh('gauge_beacon_pedestal', beaconPedGeo, matSteel));
  beaconPed.position.set(0, L.dialY + L.rDial - 0.010 * S, 0);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconLens = markNamedPart(makeMesh('gauge_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
  beaconLens.position.set(0, L.beaconY, 0);
  animGroup.add(beaconLens);

  const siphonPts = [
    [-L.pipeHalfL * 0.52, L.manifoldY + L.rPipe * 0.5, 0],
    [-L.pipeHalfL * 0.68, L.manifoldY + 0.16 * S, 0.02 * S],
    [-L.rDial - 0.08 * S, L.dialY - L.rDial * 0.35, 0.01 * S],
    [-L.rDial + 0.025 * S, L.dialY, 0]
  ];
  const siphonGeo = makeTaperedTube(siphonPts, 0.022 * S, 16, 10, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('gauge_copper_siphon', siphonGeo, matBrass)));
  siphonGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.036 * S, 10);
  const collarBot = makeMesh('gauge_siphon_collar_bot', collarGeo, matSteel);
  collarBot.position.set(-L.pipeHalfL * 0.54, L.manifoldY + L.rPipe * 0.78, 0);
  const collarTop = makeMesh('gauge_siphon_collar_top', collarGeo, matSteel);
  collarTop.rotation.z = Math.PI * 0.5;
  collarTop.position.set(-L.rDial - 0.008 * S, L.dialY, 0);
  animGroup.add(collarBot, collarTop);
  collarGeo.dispose();

  // 7. Optional side relief valve & spoked handwheel (`hasReliefValve` structure knob)
  if (hasReliefValve) {
    const valveBodyGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.056 * S, 0.05 * S],
      [0.040 * S, 0.06 * S],
      [0.040 * S, L.valveWheelX - L.rStem * 0.45],
      [0.024 * S, L.valveWheelX - L.rStem * 0.35],
      [0.024 * S, L.valveWheelX - L.rStem * 0.15],
      [0, L.valveWheelX - L.rStem * 0.15]
    ], 14);
    valveBodyGeo.rotateZ(-Math.PI * 0.5);
    const valveBody = markNamedPart(makeMesh('gauge_relief_valve_body', valveBodyGeo, matBrass));
    valveBody.position.set(L.rStem * 0.45, L.valveY, 0);
    animGroup.add(valveBody);
    valveBodyGeo.dispose();

    const bleedGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.022 * S, 0.075 * S],
      [0.032 * S, 0.088 * S],
      [0, 0.088 * S]
    ], 10);
    const bleedNozzle = makeMesh('gauge_bleed_nozzle', bleedGeo, matSteel);
    bleedNozzle.rotation.z = Math.PI * 0.85;
    bleedNozzle.position.set(L.rStem + 0.08 * S, L.valveY - 0.015 * S, 0);
    animGroup.add(bleedNozzle);
    bleedGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.valveWheelX, L.valveY, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rValveWheel, 0.018 * S, 8, 16);
    rimGeo.rotateY(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('gauge_valve_wheel_rim', rimGeo, matValveWheel)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.018 * S, L.rValveWheel * 1.92, 0.018 * S, 0.004 * S, 1, 2.5);
    const sp1 = makeMesh('gauge_valve_spoke_1', spokeGeo, matValveWheel);
    const sp2 = makeMesh('gauge_valve_spoke_2', spokeGeo, matValveWheel);
    sp2.rotation.x = Math.PI * 0.5;
    gearPivot.add(sp1, sp2);
    spokeGeo.dispose();

    const vHubGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.038 * S, 6);
    vHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('gauge_valve_hub_nut', vHubGeo, matBrass));
    vHubGeo.dispose();
  }

  // 8. Pipe sockets & analytical colliders
  addSocket('port_a', animGroup, [-(L.pipeHalfL + L.flangeThick), L.manifoldY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pipeHalfL + L.flangeThick, L.manifoldY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([basePlinth, pipeBody], {
    name: 'col_gauge_manifold',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([drumMesh, bezelMesh], {
    name: 'col_gauge_drum',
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