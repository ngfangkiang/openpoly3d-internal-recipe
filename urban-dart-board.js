// Asset: urban_dart_board | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Urban pub & arcade wall-mounted dartboard cabinet with twin hinged scoreboard doors,
// regulation bristle target, embedded darts, and optional gooseneck sconce lamp.

export const meta = {
  id: 'urban_dart_board',
  name: 'Urban Dart Board',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'minigame_target', 'customizable_colorway'],
  sceneTags: ['urban', 'pub', 'arcade', 'dartboard', 'minigame', 'prop', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Bullseye target center for incoming dart projectiles or hit VFX',
    slot_1: 'Lower chalk ledge for spare darts, chalk sticks, or small props',
    top_stack: 'Top crown shelf for trophies, small signs, or accent props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_pub',
      options: ['metro_pub', 'neon_arcade', 'industrial_loft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.56,
      max: 0.80,
      step: 0.02
    },
    hasCabinetLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Pub Open Cabinet',
      values: { colorway: 'metro_pub', accentColor: '', cabinetWidth: 0.66, hasCabinetLamp: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Loft Cabinet',
      values: { colorway: 'industrial_loft', accentColor: '', cabinetWidth: 0.56, hasCabinetLamp: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Championship Board',
      values: { colorway: 'metro_pub', accentColor: '#FF9E2C', cabinetWidth: 0.80, hasCabinetLamp: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Night Mode',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', cabinetWidth: 0.68, hasCabinetLamp: true, openAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Open Industrial Board',
      values: { colorway: 'industrial_loft', accentColor: '#FF3B6B', cabinetWidth: 0.72, hasCabinetLamp: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pub_bar_stool',
    'neon_arcade_sign',
    'wall_chalkboard_menu',
    'brass_dart_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_pub', 'neon_arcade', 'industrial_loft'], 'metro_pub');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.80, 0.66);
  const hasCabinetLamp = options.hasCabinetLamp !== undefined ? Boolean(options.hasCabinetLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasCabinetLamp, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_pub:       { wood: '#6E4427', trim: '#233B2E', steel: '#3A414A', brass: '#D4A24C', flight: '#C93B4B', lamp: '#FF9E2C', glow: '#FF9E2C' },
    neon_arcade:     { wood: '#2B303A', trim: '#1F2430', steel: '#4A5464', brass: '#B8C4D0', flight: '#FF3B6B', lamp: '#FFE2B0', glow: '#00E5FF' },
    industrial_loft: { wood: '#5A4636', trim: '#2E333B', steel: '#323842', brass: '#C79248', flight: '#2F6FD6', lamp: '#FFB347', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_pub;
  const glowHex = resolveHex(accentColor, pal.glow);
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.72 * S;
  const cabD = 0.118 * S;
  const wallT = 0.032 * S;
  const recessD = 0.080 * S;
  const crownH = 0.034 * S;
  const ledgeH = 0.030 * S;
  const doorW = cabW * 0.5 - 0.004 * S;
  const doorH = cabH - 0.014 * S;
  const doorT = 0.024 * S;
  const cavityBackZ = cabD - recessD;
  const rBoard = Math.min(cabW - wallT * 2, cabH - wallT * 2) * 0.415;
  const boardThick = 0.038 * S;
  const boardY = cabH * 0.53;
  const boardFrontZ = cavityBackZ - 0.005 * S + boardThick;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, cabW, cabH, cabD, wallT, recessD, crownH, ledgeH,
    doorW, doorH, doorT, cavityBackZ, rBoard, boardThick, boardY, boardFrontZ, smooth
  });

  const matWood = makeMat('mat_cab_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matFelt = makeMat('mat_cab_felt', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matSteel = makeMat('mat_cab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSlate = makeMat('mat_cab_slate', 'stone_mineral', {
    color: '#232830', roughness: 0.88, metalness: 0.02
  });
  const matChalk = makeMat('mat_cab_chalk', 'stone_mineral', {
    color: '#F2EFE6', roughness: 0.90, metalness: 0.0
  });
  const matFlight = makeMat('mat_dart_flight', 'cloth_accent', {
    color: pal.flight, roughness: 0.42, metalness: 0.05
  });
  const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRimGlow = makeMat('mat_rim_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_pub;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
    if (matByName.mat_cab_felt) matByName.mat_cab_felt.color.set(p.trim);
    if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
    if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
    if (matByName.mat_dart_flight) matByName.mat_dart_flight.color.set(p.flight);
    if (matByName.mat_lamp_glow) {
      setDayEmissive(matByName.mat_lamp_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_lamp_glow, lHex, 1.55);
    }
    if (matByName.mat_rim_glow) {
      matByName.mat_rim_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rim_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_rim_glow, gHex, 1.35);
    }
  });

  const buildDartMeshGroup = (prefix) => {
    const dartGrp = makeGroup(`${prefix}_grp`);
    const tipGeo = makeLatheProfile([[0, 0], [0.0022 * S, 0.022 * S], [0, 0.022 * S]], 8);
    const tipMesh = makeMesh(`${prefix}_tip`, tipGeo, matSteel, false);
    tipMesh.rotation.x = Math.PI * 0.5;
    dartGrp.add(tipMesh);
    tipGeo.dispose();

    const barrelGeo = makeLatheProfile([
      [0, 0.020 * S], [0.0046 * S, 0.026 * S], [0.0056 * S, 0.044 * S],
      [0.0048 * S, 0.068 * S], [0.0028 * S, 0.074 * S], [0, 0.074 * S]
    ], 10);
    const barrelMesh = makeMesh(`${prefix}_barrel`, barrelGeo, matBrass);
    barrelMesh.rotation.x = Math.PI * 0.5;
    dartGrp.add(barrelMesh);
    barrelGeo.dispose();

    const shaftGeo = makeLatheProfile([
      [0, 0.072 * S], [0.0026 * S, 0.074 * S], [0.0022 * S, 0.118 * S], [0, 0.118 * S]
    ], 8);
    const shaftMesh = makeMesh(`${prefix}_shaft`, shaftGeo, matSteel, false);
    shaftMesh.rotation.x = Math.PI * 0.5;
    dartGrp.add(shaftMesh);
    shaftGeo.dispose();

    const flightPts = [
      [0, 0], [0.020 * S, 0.008 * S], [0.022 * S, 0.036 * S],
      [0.011 * S, 0.044 * S], [0, 0.042 * S],
      [-0.011 * S, 0.044 * S], [-0.022 * S, 0.036 * S], [-0.020 * S, 0.008 * S]
    ];
    const flightGeo = makeBeveledExtrude(flightPts, 0.0024 * S, 0.0006 * S, { axis: 'z', bevelSegments: 1 });
    for (let fi = 0; fi < 2; fi++) {
      const fin = makeMesh(`${prefix}_flight_${fi + 1}`, flightGeo, matFlight, false);
      fin.rotation.x = Math.PI * 0.5;
      fin.rotation.z = fi * Math.PI * 0.5;
      fin.position.set(0, 0, 0.102 * S);
      dartGrp.add(fin);
    }
    flightGeo.dispose();
    return dartGrp;
  };

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.010 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, L.cabH * 0.5, L.cabD * 0.5);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const feltW = L.cabW - L.wallT * 2 - 0.010 * S;
  const feltH = L.cabH - L.wallT * 2 - 0.010 * S;
  const feltGeo = makeRoundedBox(feltW, feltH, 0.008 * S, 0.002 * S, 1, 2.4);
  const feltMesh = makeMesh('cabinet_felt_back', feltGeo, matFelt);
  feltMesh.position.set(0, L.cabH * 0.5, L.cavityBackZ + 0.003 * S);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.crownH, L.cabD + 0.022 * S, 0.008 * S, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown', crownGeo, matWood));
  crownMesh.position.set(0, L.cabH + L.crownH * 0.5 - 0.004 * S, (L.cabD + 0.022 * S) * 0.5);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.ledgeH, L.cabD + 0.030 * S, 0.007 * S, 2, L.smooth));
  const ledgeMesh = markNamedPart(makeMesh('cabinet_chalk_ledge', ledgeGeo, matWood));
  ledgeMesh.position.set(0, -L.ledgeH * 0.5 + 0.004 * S, (L.cabD + 0.030 * S) * 0.5);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const chalkGeo = makeRoundedBox(0.046 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (const [ci, cx, rotY] of [[1, -L.cabW * 0.16, 0.08], [2, -L.cabW * 0.05, -0.14]]) {
    const chalk = makeMesh(`chalk_stick_${ci}`, chalkGeo, matChalk, false);
    chalk.position.set(cx, 0.008 * S, L.cabD + 0.014 * S);
    chalk.rotation.y = rotY;
    animGroup.add(chalk);
  }
  chalkGeo.dispose();

  const cleatGeo = makeRoundedBox(L.cabW * 0.78, 0.058 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const backCleat = makeMesh('cabinet_back_cleat', cleatGeo, matWood);
  backCleat.position.set(0, L.cabH * 0.74, 0.004 * S);
  animGroup.add(backCleat);
  cleatGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bp = makeMesh(`cabinet_mount_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matSteel);
    bp.position.set(sx * L.cabW * 0.34, L.cabH * 0.84, 0.002 * S);
    animGroup.add(bp);
  }
  plateGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      const cy = sy === 1 ? L.cabH - 0.018 * S : 0.018 * S;
      const corner = makeMesh(`cabinet_corner_${sx > 0 ? 'l' : 'r'}_${sy === 1 ? 't' : 'b'}`, cornerGeo, matSteel);
      corner.position.set(sx * (L.cabW * 0.5 - 0.014 * S), cy, L.cabD - 0.018 * S);
      animGroup.add(corner);
      const riv = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sy === 1 ? 't' : 'b'}`, rivetGeo, matBrass, false);
      riv.position.set(sx * (L.cabW * 0.5 + 0.006 * S), cy, L.cabD - 0.018 * S);
      animGroup.add(riv);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rBoard * 0.99, 0],
    [L.rBoard, 0.005 * S],
    [L.rBoard, L.boardThick - 0.005 * S],
    [L.rBoard * 0.96, L.boardThick],
    [0, L.boardThick]
  ], 36);
  const drumMesh = markNamedPart(makeMesh('dartboard_drum', drumGeo, matSlate));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.boardY, L.cavityBackZ - 0.005 * S);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const matBoardFace = makeCanvasDecal('mat_dartboard_face', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    const rDoubleOut = w * 0.375;
    const rDoubleIn = w * 0.335;
    const rTripleOut = w * 0.245;
    const rTripleIn = w * 0.208;
    const rBullOut = w * 0.068;
    const rBullIn = w * 0.032;

    ctx2d.fillStyle = '#181B20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    const nums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
    const step = (Math.PI * 2) / 20;
    for (let i = 0; i < 20; i++) {
      const a0 = -Math.PI * 0.5 - step * 0.5 + i * step;
      const a1 = a0 + step;
      const isEven = i % 2 === 0;

      ctx2d.fillStyle = isEven ? '#1B1F26' : '#F3E5C8';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rDoubleOut, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = isEven ? '#D6333B' : '#248A4D';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rDoubleOut, a0, a1);
      ctx2d.arc(cx, cy, rDoubleIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rTripleOut, a0, a1);
      ctx2d.arc(cx, cy, rTripleIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#248A4D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rBullOut, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#D6333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rBullIn, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 2.5;
    for (const rRing of [rDoubleOut, rDoubleIn, rTripleOut, rTripleIn, rBullOut, rBullIn]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rRing, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    for (let i = 0; i < 20; i++) {
      const a = -Math.PI * 0.5 - step * 0.5 + i * step;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rBullOut, cy + Math.sin(a) * rBullOut);
      ctx2d.lineTo(cx + Math.cos(a) * rDoubleOut, cy + Math.sin(a) * rDoubleOut);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const rNum = w * 0.428;
    for (let i = 0; i < 20; i++) {
      const a = -Math.PI * 0.5 + i * step;
      ctx2d.fillText(String(nums[i]), cx + Math.cos(a) * rNum, cy + Math.sin(a) * rNum, 36);
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.78, metalness: 0.05 });

  mountSurfaceDecal('dartboard_face_decal', drumMesh, matBoardFace, [L.rBoard * 1.80, L.rBoard * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const wireRingGeo = new THREE.TorusGeometry(L.rBoard * 0.96, 0.0042 * S, 8, 36);
  const wireRing = markNamedPart(makeMesh('dartboard_wire_ring', wireRingGeo, matSteel, false));
  wireRing.position.set(0, L.boardY, L.boardFrontZ + 0.002 * S);
  animGroup.add(wireRing);
  wireRingGeo.dispose();

  const rimGlowGeo = new THREE.TorusGeometry(L.rBoard + 0.006 * S, 0.0048 * S, 8, 36);
  const rimGlow = makeMesh('dartboard_led_ring', rimGlowGeo, matRimGlow, false);
  rimGlow.position.set(0, L.boardY, L.cavityBackZ + L.boardThick * 0.45);
  animGroup.add(rimGlow);
  rimGlowGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  for (let ci = 0; ci < 4; ci++) {
    const a = Math.PI * 0.25 + ci * Math.PI * 0.5;
    const clip = makeMesh(`dartboard_clip_${ci + 1}`, clipGeo, matBrass, false);
    clip.position.set(Math.cos(a) * (L.rBoard + 0.004 * S), L.boardY + Math.sin(a) * (L.rBoard + 0.004 * S), L.boardFrontZ - 0.008 * S);
    clip.rotation.z = a;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const interiorRackGeo = makeRoundedBox(L.cabW * 0.46, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  const interiorRack = makeMesh('cabinet_dart_rack', interiorRackGeo, matWood);
  interiorRack.position.set(0, L.wallT + 0.018 * S, L.cavityBackZ + 0.020 * S);
  animGroup.add(interiorRack);
  interiorRackGeo.dispose();

  if (openAmount >= 0.25) {
    const dartSpots = [
      [0.004 * S, 0.006 * S, -0.14, 0.08],
      [-0.006 * S, L.rBoard * 0.48, -0.22, -0.06],
      [L.rBoard * 0.44, -L.rBoard * 0.22, -0.18, 0.14]
    ];
    for (let di = 0; di < dartSpots.length; di++) {
      const [dx, dy, rx, ry] = dartSpots[di];
      const dGrp = markNamedPart(buildDartMeshGroup(`embedded_dart_${di + 1}`));
      dGrp.position.set(dx, L.boardY + dy, L.boardFrontZ - 0.009 * S);
      dGrp.rotation.set(rx + (rand() - 0.5) * 0.06, ry + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.4);
      animGroup.add(dGrp);
    }
  } else {
    for (let di = 0; di < 3; di++) {
      const dGrp = markNamedPart(buildDartMeshGroup(`stowed_dart_${di + 1}`));
      dGrp.position.set((di - 1) * 0.048 * S, L.wallT + 0.014 * S, L.cavityBackZ + 0.022 * S);
      dGrp.rotation.set(-Math.PI * 0.5, 0, 0);
      animGroup.add(dGrp);
    }
  }

  const matScoreDecal = makeCanvasDecal('mat_scoreboard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRICKET 501', w * 0.5, 52, w - 40);

    ctx2d.strokeStyle = 'rgba(242,239,230,0.65)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(22, 74);
    ctx2d.lineTo(w - 22, 74);
    ctx2d.moveTo(w * 0.34, 74);
    ctx2d.lineTo(w * 0.34, h - 24);
    ctx2d.moveTo(w * 0.66, 74);
    ctx2d.lineTo(w * 0.66, h - 24);
    ctx2d.stroke();

    const rows = ['20', '19', '18', '17', '16', '15', 'BULL'];
    const marksL = ['X', 'X', '/', 'O', 'X', '/', ''];
    const marksR = ['X', '/', 'X', 'X', '/', '', 'O'];
    ctx2d.font = 'bold 28px sans-serif';
    for (let r = 0; r < rows.length; r++) {
      const ry = 114 + r * 54;
      ctx2d.fillStyle = '#F2EFE6';
      ctx2d.fillText(rows[r], w * 0.5, ry, 76);
      ctx2d.fillStyle = '#FFE082';
      ctx2d.fillText(marksL[r], w * 0.18, ry, 60);
      ctx2d.fillStyle = '#80DEEA';
      ctx2d.fillText(marksR[r], w * 0.82, ry, 60);
    }
  }, { width: 256, height: 512, roughness: 0.86, metalness: 0.02 });

  const matDoorFrontDecal = makeCanvasDecal('mat_door_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#251912';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DARTS 180', w * 0.5, h * 0.66, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12 });

  const openAngleRad = openAmount * 2.15;
  const doorGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.032 * S, 0.008 * S, 0.006 * S, { upAxis: '+z' });
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.044 * S, 8);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.115 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const handlePostGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.022 * S, 8);
  const holsterGeo = makeRoundedBox(L.doorW * 0.72, 0.026 * S, 0.020 * S, 0.005 * S, 1, 2.5);
  const scorePlateGeo = makeRoundedBox(L.doorW - 0.056 * S, L.doorH * 0.68, 0.006 * S, 0.002 * S, 1, 2.2);

  let doorLOffset = null;
  let doorROffset = null;

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const hingeX = sgn * L.cabW * 0.5;
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.cabH * 0.5, L.cabD], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 135] } : { y: [-135, 0] },
      defaultOpenRatio: openAmount
    }));

    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * openAngleRad, 0]
    });
    if (side === 'l') doorLOffset = doorOffset;
    else doorROffset = doorOffset;

    const panelCenterX = -sgn * (L.doorW * 0.5);
    const panelCenterZ = L.doorT * 0.5 + 0.002 * S;
    const doorMesh = markNamedPart(makeMesh(`cabinet_door_${side}`, doorGeo, matWood));
    doorMesh.position.set(panelCenterX, 0, panelCenterZ);
    doorOffset.add(doorMesh);

    mountSurfaceDecal(`door_${side}_front_emblem`, doorMesh, matDoorFrontDecal, [L.doorW * 0.64, 0.095 * S], {
      face: '+z',
      offsetUV: [0, 0.14 * S],
      surfaceOffset: 0.0045 * S,
      parent: doorOffset
    });

    const scorePlate = makeMesh(`door_${side}_scoreboard`, scorePlateGeo, matSlate);
    scorePlate.position.set(panelCenterX, L.doorH * 0.08, panelCenterZ - L.doorT * 0.5 - 0.002 * S);
    doorOffset.add(scorePlate);

    mountSurfaceDecal(`door_${side}_score_decal`, scorePlate, matScoreDecal, [L.doorW - 0.072 * S, L.doorH * 0.64], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: doorOffset
    });

    const holster = makeMesh(`door_${side}_holster`, holsterGeo, matWood);
    holster.position.set(panelCenterX, -L.doorH * 0.36, panelCenterZ - L.doorT * 0.5 - 0.009 * S);
    doorOffset.add(holster);

    const handleX = -sgn * (L.doorW - 0.036 * S);
    const handleBar = makeMesh(`door_${side}_handle`, handleBarGeo, matBrass);
    handleBar.position.set(handleX, 0, panelCenterZ + L.doorT * 0.5 + 0.018 * S);
    doorOffset.add(handleBar);

    for (const py of [-0.042 * S, 0.042 * S]) {
      const post = makeMesh(`door_${side}_handle_post_${py > 0 ? 't' : 'b'}`, handlePostGeo, matBrass, false);
      post.rotation.x = Math.PI * 0.5;
      post.position.set(handleX, py, panelCenterZ + L.doorT * 0.5 + 0.008 * S);
      doorOffset.add(post);
    }

    for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
      const hb = makeMesh(`door_${side}_hinge_${hy > 0 ? 't' : 'b'}`, hingeBarrelGeo, matBrass, false);
      hb.position.set(0, hy, 0.002 * S);
      doorPivot.add(hb);
    }
  }
  doorGeo.dispose();
  hingeBarrelGeo.dispose();
  handleBarGeo.dispose();
  handlePostGeo.dispose();
  holsterGeo.dispose();
  scorePlateGeo.dispose();

  if (hasCabinetLamp) {
    const lampBaseY = L.cabH + L.crownH - 0.006 * S;
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.032 * S, 0.012 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const flange = markNamedPart(makeMesh('lamp_crown_flange', flangeGeo, matSteel));
    flange.position.set(0, lampBaseY, L.cabD * 0.55);
    animGroup.add(flange);
    flangeGeo.dispose();

    const armPts = [
      [0, lampBaseY + 0.010 * S, L.cabD * 0.55],
      [0, lampBaseY + 0.095 * S, L.cabD * 0.72],
      [0, lampBaseY + 0.135 * S, L.cabD + 0.105 * S],
      [0, lampBaseY + 0.112 * S, L.cabD + 0.215 * S],
      [0, lampBaseY + 0.068 * S, L.cabD + 0.255 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.009 * S, 0.0085 * S, 0.008 * S, 0.008 * S, 0.0095 * S], 18, 10);
    const armMesh = markNamedPart(makeMesh('lamp_gooseneck_arm', armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const shadePivotPos = [0, lampBaseY + 0.068 * S, L.cabD + 0.255 * S];
    const shadeGeo = makeLatheProfile([
      [0, 0.022 * S], [0.018 * S, 0.022 * S], [0.028 * S, 0.006 * S],
      [0.068 * S, -0.044 * S], [0.064 * S, -0.048 * S],
      [0.022 * S, 0.002 * S], [0, 0.002 * S]
    ], 20);
    const shadeMesh = markNamedPart(makeMesh('lamp_sconce_shade', shadeGeo, matSteel));
    shadeMesh.position.set(shadePivotPos[0], shadePivotPos[1], shadePivotPos[2]);
    shadeMesh.rotation.x = 0.42;
    animGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
    const bulbMesh = makeMesh('lamp_sconce_bulb', bulbGeo, matLampGlow, false);
    bulbMesh.position.set(shadePivotPos[0], shadePivotPos[1] - 0.022 * S, shadePivotPos[2] - 0.010 * S);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.boardY, L.boardFrontZ + 0.005 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.14, 0.006 * S, L.cabD + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.cabH + L.crownH - 0.004 * S, L.cabD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cabMesh, {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (doorLOffset) {
    addAutoCollider(doorLOffset, {
      name: 'col_door_l',
      type: 'box',
      parentNode: doorLOffset,
      layer: 'prop'
    });
  }
  if (doorROffset) {
    addAutoCollider(doorROffset, {
      name: 'col_door_r',
      type: 'box',
      parentNode: doorROffset,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}