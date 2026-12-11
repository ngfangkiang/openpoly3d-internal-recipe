// Asset: dartboard_wooden_cabinet | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'dartboard_wooden_cabinet',
  name: 'Dartboard Wooden Cabinet',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'minigame_station', 'customizable_colorway'],
  sceneTags: ['dartboard', 'cabinet', 'pub', 'tavern', 'wood', 'minigame', 'wall_prop', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center bullseye target face on the bristle dartboard for thrown darts or impact VFX',
    slot_1: 'Bottom chalk tray ledge for chalk sticks, erasers, or small pub props',
    top_stack: 'Top crown cornice center for trophies, mugs, or decorative props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'english_oak',
      options: ['english_oak', 'mahogany_pub', 'walnut_club']
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.58,
      max: 0.74,
      step: 0.02
    },
    hasOverheadLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDartSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'English Oak Pub Cabinet',
      values: { colorway: 'english_oak', cabinetWidth: 0.64, hasOverheadLamp: true, hasDartSet: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Compact Cabinet',
      values: { colorway: 'walnut_club', cabinetWidth: 0.58, hasOverheadLamp: false, hasDartSet: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Mahogany Tournament',
      values: { colorway: 'mahogany_pub', cabinetWidth: 0.74, hasOverheadLamp: true, hasDartSet: true, openAmount: 1.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Late-Night Pub Glow',
      values: { colorway: 'mahogany_pub', cabinetWidth: 0.66, hasOverheadLamp: true, hasDartSet: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Walnut Club Unlit',
      values: { colorway: 'walnut_club', cabinetWidth: 0.68, hasOverheadLamp: false, hasDartSet: true, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_pub_dart_set',
    'wooden_pub_barstool',
    'vintage_chalkboard_menu',
    'oak_tavern_high_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['english_oak', 'mahogany_pub', 'walnut_club'], 'english_oak');
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.74, 0.64);
  const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
  const hasDartSet = options.hasDartSet !== undefined ? Boolean(options.hasDartSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, cabinetWidth, hasOverheadLamp, hasDartSet, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    english_oak:  { wood: '#8F5B34', woodDark: '#623B1F', felt: '#1F5A3D', brass: '#D6A44A', steel: '#A8B4C0', flightA: '#C93B4B', flightB: '#2F6FD6', lamp: '#FF9E2C' },
    mahogany_pub: { wood: '#6B2F23', woodDark: '#471C15', felt: '#6E1E2A', brass: '#E2B454', steel: '#B4BEC9', flightA: '#2E8B57', flightB: '#E6B84C', lamp: '#FFB347' },
    walnut_club:  { wood: '#573D2B', woodDark: '#3A271B', felt: '#223B59', brass: '#C89B4B', steel: '#9AA6B4', flightA: '#D9534F', flightB: '#3FB950', lamp: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.english_oak;

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.64 * S;
  const cabD = 0.135 * S;
  const ledgeH = 0.042 * S;
  const corniceH = 0.048 * S;
  const wallBorder = 0.036 * S;
  const recessDepth = 0.095 * S;
  const doorThick = 0.026 * S;
  const doorW = cabW * 0.5 - 0.005 * S;
  const doorH = cabH - 0.014 * S;
  const rBoard = Math.min(0.225 * S, (cabW - wallBorder * 2 - 0.03 * S) * 0.5);
  const boardThick = 0.040 * S;
  const boardY = ledgeH + cabH * 0.52;
  const cavityBackZ = cabD - recessDepth;
  const boardFrontZ = cavityBackZ + 0.012 * S + boardThick;
  const slateW = doorW - 0.056 * S;
  const slateH = doorH * 0.66;
  const corniceTopY = ledgeH + cabH + corniceH;
  const ledgeTopY = ledgeH;
  const openAng = openAmount * (138 * Math.PI / 180);

  const L = strictLayout({
    S, cabW, cabH, cabD, ledgeH, corniceH, wallBorder, recessDepth,
    doorThick, doorW, doorH, rBoard, boardThick, boardY, cavityBackZ,
    boardFrontZ, slateW, slateH, corniceTopY, ledgeTopY, openAng,
    hasOverheadLamp, hasDartSet
  });

  const matWood = makeMat('mat_cab_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_cab_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matFelt = makeMat('mat_cab_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
  });
  const matCork = makeMat('mat_board_cork', 'primary_surface', {
    color: '#262320', roughness: 0.86, metalness: 0.02, microKind: 'cork'
  });
  const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matSlate = makeMat('mat_chalk_slate', 'secondary_trim', {
    color: '#1F2624', roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matFlightA = makeMat('mat_dart_flight_a', 'cloth_accent', {
    color: pal.flightA, roughness: 0.44, metalness: 0.04
  });
  const matFlightB = makeMat('mat_dart_flight_b', 'cloth_accent', {
    color: pal.flightB, roughness: 0.44, metalness: 0.04
  });
  const matChalk = makeMat('mat_chalk_white', 'secondary_trim', {
    color: '#F2EFE6', roughness: 0.92, metalness: 0.0
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.14, metalness: 0.08,
    emissive: pal.lamp, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.lamp, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.lamp, nightEmissiveIntensity: 1.45,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.english_oak;
    if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
    if (matByName.mat_cab_wood_dark) matByName.mat_cab_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cab_felt) matByName.mat_cab_felt.color.set(p.felt);
    if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
    if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
    if (matByName.mat_dart_flight_a) matByName.mat_dart_flight_a.color.set(p.flightA);
    if (matByName.mat_dart_flight_b) matByName.mat_dart_flight_b.color.set(p.flightB);
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, p.lamp, 0.18);
      setNightEmissive(matByName.mat_lamp_bulb, p.lamp, 1.45);
    }
  });

  // 1. Primary Recessed Cabinet Box, Crown Cornice, Chalk Ledge & Rear Cleats
  const cabBodyGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallBorder, L.recessDepth, 0.012 * S, { face: '+z' });
  const cabBody = markNamedPart(makeMesh('cabinet_body', cabBodyGeo, matWood));
  cabBody.position.set(0, L.ledgeH + L.cabH * 0.5, L.cabD * 0.5);
  animGroup.add(cabBody);
  cabBodyGeo.dispose();

  const feltGeo = makeRoundedBox(L.cabW - L.wallBorder * 2 - 0.008 * S, L.cabH - L.wallBorder * 2 - 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const feltBacking = markNamedPart(makeMesh('cabinet_felt_backing', feltGeo, matFelt));
  feltBacking.position.set(0, L.ledgeH + L.cabH * 0.5, L.cavityBackZ + 0.007 * S);
  animGroup.add(feltBacking);
  feltGeo.dispose();

  const corniceMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.corniceH, L.cabD + 0.036 * S, 0.011 * S, 2, 2.4, 1.04));
  const corniceMain = markNamedPart(makeMesh('cabinet_crown_cornice', corniceMainGeo, matWoodDark));
  corniceMain.position.set(0, L.ledgeH + L.cabH + L.corniceH * 0.5, (L.cabD + 0.036 * S) * 0.5);
  animGroup.add(corniceMain);
  corniceMainGeo.dispose();

  const corniceTrimGeo = makeRoundedBox(L.cabW + 0.022 * S, 0.016 * S, L.cabD + 0.016 * S, 0.005 * S, 1, 2.4);
  const corniceTrim = makeMesh('cabinet_crown_trim', corniceTrimGeo, matBrass);
  corniceTrim.position.set(0, L.ledgeH + L.cabH + 0.004 * S, (L.cabD + 0.016 * S) * 0.5);
  animGroup.add(corniceTrim);
  corniceTrimGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.048 * S, L.ledgeH, L.cabD + 0.052 * S, 0.010 * S, 2, 2.4));
  const bottomLedge = markNamedPart(makeMesh('cabinet_bottom_ledge', ledgeGeo, matWoodDark));
  bottomLedge.position.set(0, L.ledgeH * 0.5, (L.cabD + 0.052 * S) * 0.5);
  animGroup.add(bottomLedge);
  ledgeGeo.dispose();

  const chalkLipGeo = makeRoundedBox(L.cabW * 0.72, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const chalkLip = makeMesh('cabinet_chalk_lip', chalkLipGeo, matBrass);
  chalkLip.position.set(0, L.ledgeH + 0.005 * S, L.cabD + 0.038 * S);
  animGroup.add(chalkLip);
  chalkLipGeo.dispose();

  const cleatGeo = makeRoundedBox(L.cabW * 0.76, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const keyholeGeo = makeRoundedBox(0.030 * S, 0.044 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  for (const [ci, cy] of [[1, L.ledgeH + L.cabH * 0.80], [2, L.ledgeH + L.cabH * 0.22]]) {
    const cleat = makeMesh(`cabinet_back_cleat_${ci}`, cleatGeo, matWoodDark);
    cleat.position.set(0, cy, 0.006 * S);
    animGroup.add(cleat);
  }
  for (const [si, sx] of [['l', 1], ['r', -1]]) {
    const kh = makeMesh(`cabinet_keyhole_${si}`, keyholeGeo, matBrass);
    kh.position.set(sx * (L.cabW * 0.30), L.ledgeH + L.cabH * 0.80, 0.003 * S);
    animGroup.add(kh);
  }
  cleatGeo.dispose();
  keyholeGeo.dispose();

  // 2. Bristle Dartboard Drum, Number Ring, Spider Accent & High-Res Face Decal
  const boardProfile = [
    [0, 0],
    [L.rBoard * 0.98, 0],
    [L.rBoard, 0.006 * S],
    [L.rBoard, L.boardThick - 0.006 * S],
    [L.rBoard * 0.97, L.boardThick],
    [0, L.boardThick]
  ];
  const boardGeo = makeLatheProfile(boardProfile, 36);
  boardGeo.rotateX(Math.PI / 2);
  const dartboardMesh = markNamedPart(makeMesh('dartboard_drum', boardGeo, matCork));
  dartboardMesh.position.set(0, L.boardY, L.cavityBackZ + 0.012 * S);
  animGroup.add(dartboardMesh);
  boardGeo.dispose();

  const rNumRing = L.rBoard * 0.905;
  const numRingGeo = new THREE.TorusGeometry(rNumRing, 0.0055 * S, 8, 36);
  const numRing = markNamedPart(makeMesh('dartboard_number_ring', numRingGeo, matSteel));
  numRing.position.set(0, L.boardY, L.boardFrontZ + 0.007 * S);
  animGroup.add(numRing);
  numRingGeo.dispose();

  const wireClipGeo = makeRoundedBox(0.012 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const clip = makeMesh(`dartboard_ring_clip_${i + 1}`, wireClipGeo, matBrass);
    clip.position.set(Math.cos(ang) * (rNumRing + 0.008 * S), L.boardY + Math.sin(ang) * (rNumRing + 0.008 * S), L.boardFrontZ + 0.002 * S);
    clip.rotation.z = ang - Math.PI * 0.5;
    animGroup.add(clip);
  }
  wireClipGeo.dispose();

  const bullCapGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.005 * S, 12);
  bullCapGeo.rotateX(Math.PI / 2);
  const bullCap = makeMesh('dartboard_bullseye_cap', bullCapGeo, matBrass);
  bullCap.position.set(0, L.boardY, L.boardFrontZ + 0.005 * S);
  animGroup.add(bullCap);
  bullCapGeo.dispose();

  const matDartboardFace = makeCanvasDecal('mat_dartboard_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.49;
    const rDoubleOut = w * 0.39;
    const rDoubleIn = w * 0.355;
    const rTripleOut = w * 0.245;
    const rTripleIn = w * 0.212;
    const rOuterBull = w * 0.064;
    const rInnerBull = w * 0.030;
    const nums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

    ctx2d.fillStyle = '#18181A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    const step = (Math.PI * 2) / 20;
    for (let i = 0; i < 20; i++) {
      const a0 = -Math.PI * 0.5 - step * 0.5 + i * step;
      const a1 = a0 + step;
      const isEven = i % 2 === 0;

      ctx2d.fillStyle = isEven ? '#161618' : '#EFE3C8';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rDoubleOut, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = isEven ? '#C92B32' : '#1F7A46';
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

      ctx2d.strokeStyle = '#C4CDD6';
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rOuterBull, cy + Math.sin(a0) * rOuterBull);
      ctx2d.lineTo(cx + Math.cos(a0) * rDoubleOut, cy + Math.sin(a0) * rDoubleOut);
      ctx2d.stroke();

      const midA = (a0 + a1) * 0.5;
      const rTxt = w * 0.442;
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(String(nums[i]), cx + Math.cos(midA) * rTxt, cy + Math.sin(midA) * rTxt, 38);
    }

    for (const rWire of [rDoubleOut, rDoubleIn, rTripleOut, rTripleIn]) {
      ctx2d.strokeStyle = '#C8D1DA';
      ctx2d.lineWidth = 2.4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rWire, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1F7A46';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuterBull, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4DCE4';
    ctx2d.lineWidth = 2.2;
    ctx2d.stroke();

    ctx2d.fillStyle = '#C92B32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rInnerBull, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.78, metalness: 0.05 });

  mountSurfaceDecal('dartboard_face_decal', dartboardMesh, matDartboardFace, [L.rBoard * 1.82, L.rBoard * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Helper inside buildAsset: Sculpted Brass-Barrel Pub Dart
  const dartTipGeo = new THREE.ConeGeometry(0.0028 * S, 0.024 * S, 6);
  dartTipGeo.rotateX(-Math.PI / 2);
  const dartBarrelGeo = makeLatheProfile([
    [0, 0], [0.0038 * S, 0.006 * S], [0.0052 * S, 0.024 * S], [0.0046 * S, 0.044 * S], [0.0030 * S, 0.050 * S], [0, 0.050 * S]
  ], 10);
  dartBarrelGeo.rotateX(Math.PI / 2);
  const dartShaftGeo = new THREE.CylinderGeometry(0.0022 * S, 0.0026 * S, 0.034 * S, 6);
  dartShaftGeo.rotateX(Math.PI / 2);
  const flightPts = [[0, 0], [0.020 * S, 0.015 * S], [0.016 * S, 0.036 * S], [0, 0.042 * S], [-0.016 * S, 0.036 * S], [-0.020 * S, 0.015 * S]];
  const dartFlightGeo = makeBeveledExtrude(flightPts, 0.0022 * S, 0.0005 * S, { axis: 'z', bevelSegments: 1 });
  dartFlightGeo.rotateX(Math.PI / 2);

  function buildPubDart(name, flightMat) {
    const g = makeGroup(name);
    const tip = makeMesh(`${name}_tip`, dartTipGeo, matSteel);
    tip.position.set(0, 0, -0.010 * S);
    g.add(tip);
    const barrel = makeMesh(`${name}_barrel`, dartBarrelGeo, matBrass);
    barrel.position.set(0, 0, 0.001 * S);
    g.add(barrel);
    const shaft = makeMesh(`${name}_shaft`, dartShaftGeo, matWoodDark);
    shaft.position.set(0, 0, 0.066 * S);
    g.add(shaft);
    const f1 = makeMesh(`${name}_flight_a`, dartFlightGeo, flightMat);
    f1.position.set(0, 0, 0.076 * S);
    g.add(f1);
    const f2 = makeMesh(`${name}_flight_b`, dartFlightGeo, flightMat);
    f2.position.set(0, 0, 0.076 * S);
    f2.rotation.z = Math.PI / 2;
    g.add(f2);
    return g;
  }

  // 3. Articulated Double Doors (Zeroed Pivots + Offset Groups + Scoreboards + Dart Racks)
  const makeScoreboardDecal = (sideTag, titleLeft, titleRight, scoresL, scoresR) =>
    makeCanvasDecal(`mat_scoreboard_${sideTag}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1B2421';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C8A658';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);

      ctx2d.fillStyle = '#EFE7D2';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(titleLeft, w * 0.28, 52, w * 0.40);
      ctx2d.fillText(titleRight, w * 0.72, 52, w * 0.40);

      ctx2d.strokeStyle = 'rgba(239,231,210,0.65)';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(22, 72);
      ctx2d.lineTo(w - 22, 72);
      ctx2d.moveTo(w * 0.5, 24);
      ctx2d.lineTo(w * 0.5, h - 28);
      ctx2d.stroke();

      ctx2d.font = 'bold 28px monospace';
      for (let i = 0; i < scoresL.length; i++) {
        const yRow = 122 + i * 64;
        ctx2d.fillStyle = '#F2EDE0';
        ctx2d.fillText(scoresL[i], w * 0.28, yRow, w * 0.38);
        ctx2d.fillText(scoresR[i], w * 0.72, yRow, w * 0.38);
        ctx2d.strokeStyle = 'rgba(239,231,210,0.22)';
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        ctx2d.moveTo(24, yRow + 22);
        ctx2d.lineTo(w - 24, yRow + 22);
        ctx2d.stroke();
      }
    }, { width: 256, height: 512, roughness: 0.85, metalness: 0.02 });

  const matScoreL = makeScoreboardDecal('l', 'HOME', 'GUEST', ['501', '441', '381', '261', '141', '40'], ['501', '456', '396', '311', '215', '128']);
  const matScoreR = makeScoreboardDecal('r', 'CRICKET', 'MARKS', ['20  XXX', '19  XXX', '18  XX/', '17  X//', '16  ///', 'BULL X/'], ['180', '140', '95', '60', '45', '25']);

  const doorPanelGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.042 * S, 0.008 * S, 0.008 * S, { face: '+z' });
  const slateGeo = makeRoundedBox(L.slateW, L.slateH, 0.008 * S, 0.003 * S, 1, 2.4);
  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slateW * 0.92, 0.028 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const cornerBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.048 * S, 8);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.006 * S, 0.009 * S], [0.014 * S, 0.017 * S], [0.012 * S, 0.024 * S], [0, 0.026 * S]
  ], 12);
  knobGeo.rotateX(Math.PI / 2);

  const doorOffsets = {};
  for (const cfg of [
    { side: 'l', sgn: 1, hingeX: L.cabW * 0.5 - 0.004 * S, limits: [0, 145], rotY: L.openAng, scoreMat: matScoreL, flightMat: matFlightA },
    { side: 'r', sgn: -1, hingeX: -L.cabW * 0.5 + 0.004 * S, limits: [-145, 0], rotY: -L.openAng, scoreMat: matScoreR, flightMat: matFlightB }
  ]) {
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${cfg.side}_pivot`, animGroup, [cfg.hingeX, L.ledgeH + L.cabH * 0.5, L.cabD + 0.005 * S], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: cfg.limits },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${cfg.side}_open_offset`, { rot: [0, cfg.rotY, 0] });
    doorOffsets[cfg.side] = doorOff;

    const panelCenterX = -cfg.sgn * (L.doorW * 0.5);
    const doorMesh = markNamedPart(makeMesh(`cabinet_door_${cfg.side}`, doorPanelGeo, matWood));
    doorMesh.position.set(panelCenterX, 0, L.doorThick * 0.5);
    doorOff.add(doorMesh);

    const slateMesh = makeMesh(`door_${cfg.side}_scoreboard`, slateGeo, matSlate);
    slateMesh.position.set(panelCenterX, L.doorH * 0.11, -0.002 * S);
    doorOff.add(slateMesh);

    mountSurfaceDecal(`door_${cfg.side}_score_decal`, slateMesh, cfg.scoreMat, [L.slateW * 0.92, L.slateH * 0.92], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: doorOff
    });

    const rackMesh = makeMesh(`door_${cfg.side}_dart_rack`, rackGeo, matWoodDark);
    rackMesh.position.set(panelCenterX, -L.doorH * 0.34, -0.011 * S);
    doorOff.add(rackMesh);

    for (const [bi, by] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
      const hinge = makeMesh(`door_${cfg.side}_hinge_${bi}`, hingeBarrelGeo, matBrass);
      hinge.position.set(0, by, 0);
      doorPivot.add(hinge);
    }

    for (const [ci, cxOff, cyOff] of [
      [1, -cfg.sgn * 0.026 * S, L.doorH * 0.5 - 0.026 * S],
      [2, -cfg.sgn * (L.doorW - 0.026 * S), L.doorH * 0.5 - 0.026 * S],
      [3, -cfg.sgn * 0.026 * S, -L.doorH * 0.5 + 0.026 * S],
      [4, -cfg.sgn * (L.doorW - 0.026 * S), -L.doorH * 0.5 + 0.026 * S]
    ]) {
      const brk = makeMesh(`door_${cfg.side}_bracket_${ci}`, cornerBrkGeo, matBrass);
      brk.position.set(cxOff, cyOff, L.doorThick + 0.003 * S);
      doorOff.add(brk);
      const riv = makeMesh(`door_${cfg.side}_rivet_${ci}`, rivetGeo, matBrass);
      riv.position.set(cxOff, cyOff, L.doorThick + 0.008 * S);
      doorOff.add(riv);
    }

    const knob = makeMesh(`door_${cfg.side}_knob`, knobGeo, matBrass);
    knob.position.set(-cfg.sgn * (L.doorW - 0.032 * S), 0, L.doorThick + 0.002 * S);
    doorOff.add(knob);

    if (L.hasDartSet) {
      const rackSlots = [-0.055 * S, 0, 0.055 * S];
      for (let di = 0; di < rackSlots.length; di++) {
        const storedDart = buildPubDart(`rack_${cfg.side}_dart_${di + 1}`, cfg.flightMat);
        storedDart.position.set(panelCenterX + rackSlots[di], -L.doorH * 0.34 + 0.012 * S, -0.015 * S);
        storedDart.rotation.set(-Math.PI * 0.5, 0, (rand() - 0.5) * 0.06);
        doorOff.add(storedDart);
      }
    }
  }
  doorPanelGeo.dispose();
  slateGeo.dispose();
  rackGeo.dispose();
  cornerBrkGeo.dispose();
  rivetGeo.dispose();
  hingeBarrelGeo.dispose();
  knobGeo.dispose();

  // 4. Optional Dart Set Stuck in Board (When Doors Open) + Chalk & Eraser on Ledge
  if (L.hasDartSet) {
    const chalkGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.052 * S, 8);
    chalkGeo.rotateZ(Math.PI / 2);
    const chalk1 = makeMesh('ledge_chalk_1', chalkGeo, matChalk);
    chalk1.position.set(-0.08 * S, L.ledgeH + 0.006 * S, L.cabD + 0.018 * S);
    chalk1.rotation.y = 0.08;
    animGroup.add(chalk1);
    const chalk2 = makeMesh('ledge_chalk_2', chalkGeo, matChalk);
    chalk2.position.set(-0.02 * S, L.ledgeH + 0.006 * S, L.cabD + 0.022 * S);
    chalk2.rotation.y = -0.12;
    animGroup.add(chalk2);
    chalkGeo.dispose();

    const eraserGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.4);
    const eraser = makeMesh('ledge_chalk_eraser', eraserGeo, matFelt);
    eraser.position.set(0.11 * S, L.ledgeH + 0.011 * S, L.cabD + 0.018 * S);
    eraser.rotation.y = -0.06;
    animGroup.add(eraser);
    eraserGeo.dispose();

    if (openAmount >= 0.35) {
      const boardHits = [
        { id: '1', x: 0.008 * S, y: L.boardY + L.rBoard * 0.44, rx: -0.09, ry: 0.05, mat: matFlightA },
        { id: '2', x: -0.016 * S, y: L.boardY + L.rBoard * 0.41, rx: -0.06, ry: -0.08, mat: matFlightA },
        { id: '3', x: 0.004 * S, y: L.boardY - 0.005 * S, rx: -0.04, ry: 0.03, mat: matFlightB }
      ];
      for (const hit of boardHits) {
        const d = buildPubDart(`board_dart_${hit.id}`, hit.mat);
        d.position.set(hit.x, hit.y, L.boardFrontZ + 0.004 * S);
        d.rotation.set(hit.rx, hit.ry, 0);
        animGroup.add(d);
      }
    }
  }
  dartTipGeo.dispose();
  dartBarrelGeo.dispose();
  dartShaftGeo.dispose();
  dartFlightGeo.dispose();

  // 5. Optional Overhead Brass Gooseneck Pub Lamp (Structural Knob)
  if (L.hasOverheadLamp) {
    const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.065 * S, 0.006 * S, 1, 2.6));
    const lampBase = markNamedPart(makeMesh('lamp_mount_base', lampBaseGeo, matBrass));
    lampBase.position.set(0, L.corniceTopY + 0.008 * S, L.cabD * 0.55);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const armPts = [
      [0, L.corniceTopY + 0.012 * S, L.cabD * 0.55],
      [0, L.corniceTopY + 0.095 * S, L.cabD * 0.72],
      [0, L.corniceTopY + 0.125 * S, L.cabD + 0.125 * S],
      [0, L.corniceTopY + 0.072 * S, L.cabD + 0.195 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.010 * S, 0.009 * S, 0.0085 * S, 0.009 * S], 14, 10);
    const lampArm = markNamedPart(makeMesh('lamp_gooseneck_arm', armGeo, matBrass));
    animGroup.add(lampArm);
    armGeo.dispose();

    const shadeProfile = [
      [0, 0.056 * S],
      [0.022 * S, 0.054 * S],
      [0.044 * S, 0.036 * S],
      [0.074 * S, 0.004 * S],
      [0.070 * S, 0],
      [0.038 * S, 0.030 * S],
      [0, 0.046 * S]
    ];
    const shadeGeo = makeLatheProfile(shadeProfile, 20);
    const lampShade = markNamedPart(makeMesh('lamp_metal_shade', shadeGeo, matBrass));
    lampShade.position.set(0, L.corniceTopY + 0.026 * S, L.cabD + 0.205 * S);
    lampShade.rotation.x = 0.28;
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
    const lampBulb = markNamedPart(makeMesh('lamp_emissive_bulb', bulbGeo, matBulb, false));
    lampBulb.position.set(0, L.corniceTopY + 0.038 * S, L.cabD + 0.202 * S);
    animGroup.add(lampBulb);
    bulbGeo.dispose();

    makeStrutBetween('lamp_brace_strut', [0, L.corniceTopY + 0.014 * S, L.cabD * 0.88], [0, L.corniceTopY + 0.095 * S, L.cabD * 0.85], 0.005 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boardY, L.boardFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.ledgeTopY + 0.002 * S, L.cabD + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.corniceTopY, L.cabD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([cabBody, corniceMain, bottomLedge], {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffsets.l, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorOffsets.l,
    layer: 'prop'
  });
  addAutoCollider(doorOffsets.r, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorOffsets.r,
    layer: 'prop'
  });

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