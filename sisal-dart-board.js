// Asset: sisal_dart_board | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted tournament sisal bristle dart board with spider wire, optional catch-ring surround, brass gooseneck pub lamp, and lodged steel-tip darts.
// Archetype: #11 interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'sisal_dart_board',
  name: 'Sisal Dart Board',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'target_minigame', 'illuminated_prop', 'customizable_colorway'],
  sceneTags: ['dartboard', 'sisal', 'pub', 'minigame', 'target', 'wall_prop', 'casual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    bullseye_target: 'Center of the sisal bullseye (+Z outward) for dart impact VFX or projectile attachment',
    wall_mount: 'Rear wall-mounting anchor point on the back bracket (-Z rear face)',
    slot_1: 'Upper-left triple-20 target zone for attaching custom dart projectiles',
    slot_2: 'Upper-right 18-sector target zone for attaching custom dart projectiles',
    slot_3: 'Lower-left 19-sector target zone for attaching custom dart projectiles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pub',
      options: ['classic_pub', 'tournament_pro', 'royal_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.62,
      step: 0.02
    },
    hasSurroundRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLampAndDarts: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Pub Dartboard',
      values: { colorway: 'classic_pub', accentColor: '', boardDiameter: 0.48, hasSurroundRing: true, hasLampAndDarts: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Bristle Board',
      values: { colorway: 'tournament_pro', accentColor: '', boardDiameter: 0.42, hasSurroundRing: false, hasLampAndDarts: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tournament Rig',
      values: { colorway: 'royal_brass', accentColor: '', boardDiameter: 0.60, hasSurroundRing: true, hasLampAndDarts: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Pub Night Match',
      values: { colorway: 'classic_pub', accentColor: '#FF9E2C', boardDiameter: 0.50, hasSurroundRing: true, hasLampAndDarts: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Practice Board With Darts',
      values: { colorway: 'tournament_pro', accentColor: '#00E5FF', boardDiameter: 0.46, hasSurroundRing: false, hasLampAndDarts: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_steel_tip_dart',
    'pub_chalk_scoreboard',
    'wooden_bar_stool',
    'vintage_pendant_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pub', 'tournament_pro', 'royal_brass'], 'classic_pub');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardDiameter = clamp(options.boardDiameter, 0.40, 0.62, 0.48);
  const hasSurroundRing = options.hasSurroundRing !== undefined ? Boolean(options.hasSurroundRing) : true;
  const hasLampAndDarts = options.hasLampAndDarts !== undefined ? Boolean(options.hasLampAndDarts) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardDiameter, hasSurroundRing, hasLampAndDarts, nightMode, scale: scaleVal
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
    classic_pub: {
      sisalEdge: '#2A2724',
      surround: '#7B2528',
      wood: '#7A4B28',
      steel: '#3A414A',
      wire: '#C4CCD4',
      brass: '#D4A24C',
      flightA: '#C93B4B',
      flightB: '#2F6FD6',
      bulb: '#FF9E2C'
    },
    tournament_pro: {
      sisalEdge: '#23262B',
      surround: '#262C34',
      wood: '#5A3D28',
      steel: '#30363E',
      wire: '#D2DAE2',
      brass: '#B8C4D0',
      flightA: '#E0483E',
      flightB: '#3B8C5A',
      bulb: '#FFE0A3'
    },
    royal_brass: {
      sisalEdge: '#2E2620',
      surround: '#1F4B38',
      wood: '#6E3F24',
      steel: '#343A44',
      wire: '#E2C478',
      brass: '#E2B44B',
      flightA: '#C93B4B',
      flightB: '#E2B44B',
      bulb: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pub;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rBoard = boardDiameter * 0.5 * S;
  const boardD = 0.044 * S;
  const rearStandOff = 0.014 * S;
  const zBoardBack = rearStandOff;
  const zBoardFront = zBoardBack + boardD;
  const bevelEdge = 0.005 * S;
  const rFlatCap = rBoard - bevelEdge;
  const rDecal = rFlatCap * 0.91;
  const rDoubleOuter = rDecal * 0.77;
  const rDoubleInner = rDecal * 0.715;
  const rTripleOuter = rDecal * 0.49;
  const rTripleInner = rDecal * 0.435;
  const rBullOuter = rDecal * 0.085;
  const rBullInner = rDecal * 0.036;
  const rNumberRing = rDecal * 0.905;
  const rWire = 0.0018 * S;
  const zSpider = zBoardFront + 0.0055 * S;
  const zNumberRing = zBoardFront + 0.011 * S;
  const rSurroundOuter = rBoard * 1.32;
  const surroundD = boardD - 0.006 * S;
  const rOuterTop = hasSurroundRing ? rSurroundOuter : rBoard;

  const L = strictLayout({
    S, rBoard, boardD, rearStandOff, zBoardBack, zBoardFront, bevelEdge,
    rFlatCap, rDecal, rDoubleOuter, rDoubleInner, rTripleOuter, rTripleInner,
    rBullOuter, rBullInner, rNumberRing, rWire, zSpider, zNumberRing,
    rSurroundOuter, surroundD, rOuterTop, hasSurroundRing, hasLampAndDarts
  });

  const matSisalEdge = makeMat('mat_sisal_edge', 'primary_surface', {
    color: pal.sisalEdge,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    weathering: roleProfile.weatheringPreset
  });
  const matSurround = makeMat('mat_surround_foam', 'secondary_trim', {
    color: pal.surround,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_pub_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matSteel = makeMat('mat_board_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matWire = makeMat('mat_spider_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pub_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: '#2A2E34',
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFlightA = makeMat('mat_dart_flight_a', 'cloth_accent', {
    color: pal.flightA,
    roughness: 0.42,
    metalness: 0.04
  });
  const matFlightB = makeMat('mat_dart_flight_b', 'cloth_accent', {
    color: pal.flightB,
    roughness: 0.42,
    metalness: 0.04
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pub;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_sisal_edge) matByName.mat_sisal_edge.color.set(p.sisalEdge);
    if (matByName.mat_surround_foam) matByName.mat_surround_foam.color.set(p.surround);
    if (matByName.mat_pub_wood) matByName.mat_pub_wood.color.set(p.wood);
    if (matByName.mat_board_steel) matByName.mat_board_steel.color.set(p.steel);
    if (matByName.mat_spider_wire) matByName.mat_spider_wire.color.set(p.wire);
    if (matByName.mat_pub_brass) matByName.mat_pub_brass.color.set(p.brass);
    if (matByName.mat_dart_flight_a) matByName.mat_dart_flight_a.color.set(p.flightA);
    if (matByName.mat_dart_flight_b) matByName.mat_dart_flight_b.color.set(p.flightB);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.55);
    }
  });

  // 1. Primary Sisal Drum & Steel Outer Band
  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rFlatCap, 0],
    [L.rBoard, L.bevelEdge],
    [L.rBoard, L.boardD - L.bevelEdge],
    [L.rFlatCap, L.boardD],
    [0, L.boardD]
  ], 36, null, 38);
  const boardMesh = markNamedPart(makeMesh('board_sisal_drum', drumGeo, matSisalEdge));
  boardMesh.rotation.x = Math.PI * 0.5;
  boardMesh.position.set(0, 0, L.zBoardBack);
  animGroup.add(boardMesh);
  drumGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFlatCap * 0.90, L.boardD - 0.002 * S],
    [L.rBoard + 0.006 * S, L.boardD - 0.002 * S],
    [L.rBoard + 0.009 * S, L.boardD - 0.008 * S],
    [L.rBoard + 0.009 * S, 0.004 * S],
    [L.rBoard + 0.004 * S, -0.002 * S],
    [L.rFlatCap * 0.94, -0.002 * S],
    [L.rFlatCap * 0.94, 0.004 * S],
    [L.rBoard - 0.001 * S, 0.004 * S],
    [L.rBoard - 0.001 * S, L.boardD - 0.005 * S],
    [L.rFlatCap * 0.90, L.boardD - 0.005 * S],
    [L.rFlatCap * 0.90, L.boardD - 0.002 * S]
  ], 36, null, 35));
  const rimBand = markNamedPart(makeMesh('board_steel_rim_band', rimBandGeo, matSteel));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, 0, L.zBoardBack);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // 2. Regulation 512px Sisal Face Decal (Clock-face 20-Sector Layout)
  const matBoardFaceDecal = makeCanvasDecal('mat_board_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = w * 0.495;
    ctx2d.fillStyle = '#181A1D';
    ctx2d.fillRect(0, 0, w, h);

    const sectorNums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
    const step = (Math.PI * 2) / 20;
    const rDOut = R * 0.77;
    const rDIn = R * 0.715;
    const rTOut = R * 0.49;
    const rTIn = R * 0.435;
    const rBOut = R * 0.085;
    const rBIn = R * 0.036;

    for (let i = 0; i < 20; i++) {
      const a0 = -Math.PI * 0.5 - step * 0.5 + i * step;
      const a1 = a0 + step;
      const isDark = i % 2 === 0;

      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rDOut, a0, a1);
      ctx2d.closePath();
      ctx2d.fillStyle = isDark ? '#1E1F22' : '#EFE1C2';
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rDOut, a0, a1);
      ctx2d.arc(cx, cy, rDIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fillStyle = isDark ? '#C9302C' : '#267347';
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rTOut, a0, a1);
      ctx2d.arc(cx, cy, rTIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fillStyle = isDark ? '#C9302C' : '#267347';
      ctx2d.fill();

      const midA = (a0 + a1) * 0.5;
      const numR = R * 0.885;
      const nx = cx + Math.cos(midA) * numR;
      const ny = cy + Math.sin(midA) * numR;
      ctx2d.fillStyle = '#F2F4F7';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(String(sectorNums[i]), nx, ny, 38);
    }

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rBOut, 0, Math.PI * 2);
    ctx2d.fillStyle = '#267347';
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rBIn, 0, Math.PI * 2);
    ctx2d.fillStyle = '#C9302C';
    ctx2d.fill();

    // Subtle sisal bristle speckling for tactile authenticity
    ctx2d.fillStyle = 'rgba(255,250,235,0.06)';
    for (let s = 0; s < 320; s++) {
      const ang = (s * 2.39996) % (Math.PI * 2);
      const rad = Math.sqrt((s + 0.5) / 320) * rDOut;
      ctx2d.fillRect(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 2, 2);
    }
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.01, clipCircle: true });

  mountSurfaceDecal('board_face_decal', boardMesh, matBoardFaceDecal, [L.rDecal * 2, L.rDecal * 2], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0032 * S,
    parent: animGroup
  });

  // 3. Metallic Spider Wire Rings, Radial Spokes & Rotatable Number Ring
  const spiderSpecs = [
    ['spider_ring_double_outer', L.rDoubleOuter],
    ['spider_ring_double_inner', L.rDoubleInner],
    ['spider_ring_triple_outer', L.rTripleOuter],
    ['spider_ring_triple_inner', L.rTripleInner],
    ['spider_ring_bull_outer', L.rBullOuter],
    ['spider_ring_bull_inner', L.rBullInner]
  ];
  for (const [ringName, ringRad] of spiderSpecs) {
    const ringGeo = new THREE.TorusGeometry(ringRad, L.rWire, 6, 32);
    const ringMesh = makeMesh(ringName, ringGeo, matWire, false);
    ringMesh.position.set(0, 0, L.zSpider);
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  const sectorStep = (Math.PI * 2) / 20;
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI * 0.5 - sectorStep * 0.5 + i * sectorStep;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const pA = [c * L.rDoubleOuter, s * L.rDoubleOuter, L.zSpider + 0.0006 * S];
    const pB = [c * L.rBullOuter, s * L.rBullOuter, L.zSpider + 0.0006 * S];
    makeStrutBetween(`spider_spoke_a_${i + 1}`, pA, pB, L.rWire * 0.9, matWire, {
      embed: 0.001 * S, radialSeg: 6, shadow: false, parent: animGroup
    });
    const pC = [-c * L.rDoubleOuter, -s * L.rDoubleOuter, L.zSpider + 0.0006 * S];
    const pD = [-c * L.rBullOuter, -s * L.rBullOuter, L.zSpider + 0.0006 * S];
    makeStrutBetween(`spider_spoke_b_${i + 1}`, pC, pD, L.rWire * 0.9, matWire, {
      embed: 0.001 * S, radialSeg: 6, shadow: false, parent: animGroup
    });
  }

  const numRingGeo = new THREE.TorusGeometry(L.rNumberRing, L.rWire * 1.45, 6, 36);
  const numRingMesh = markNamedPart(makeMesh('number_wire_ring', numRingGeo, matWire, false));
  numRingMesh.position.set(0, 0, L.zNumberRing);
  animGroup.add(numRingMesh);
  numRingGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  for (let ci = 0; ci < 4; ci++) {
    const ang = Math.PI * 0.25 + ci * Math.PI * 0.5;
    const clip = makeMesh(`number_ring_clip_${ci + 1}`, clipGeo, matBrass);
    clip.position.set(
      Math.cos(ang) * (L.rNumberRing + 0.012 * S),
      Math.sin(ang) * (L.rNumberRing + 0.012 * S),
      L.zBoardFront + 0.006 * S
    );
    clip.rotation.z = ang + Math.PI * 0.5;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 4. Rear Hardware Detail (Keyhole Wall Bracket, Leveling Bumpers & Maker Plaque)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.125 * S, L.rearStandOff, 0.006 * S, 1, 2.6));
  const backPlate = markNamedPart(makeMesh('rear_mounting_plate', backPlateGeo, matSteel));
  backPlate.position.set(0, 0.015 * S, L.rearStandOff * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0.008 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const centerScrew = makeMesh('rear_center_screw', screwGeo, matBrass);
  centerScrew.rotation.x = -Math.PI * 0.5;
  centerScrew.position.set(0, 0.015 * S, L.rearStandOff * 0.9);
  animGroup.add(centerScrew);
  screwGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, L.rearStandOff * 0.5], [0.014 * S, L.rearStandOff + 0.004 * S], [0, L.rearStandOff + 0.004 * S]
  ], 12);
  for (let bi = 0; bi < 3; bi++) {
    const ang = -Math.PI * 0.5 + bi * ((Math.PI * 2) / 3);
    const bumper = makeMesh(`rear_bumper_${bi + 1}`, bumperGeo, matRubber);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(Math.cos(ang) * L.rBoard * 0.72, Math.sin(ang) * L.rBoard * 0.72, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const makerPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const makerPlaque = makeMesh('rear_maker_plaque', makerPlaqueGeo, matWood);
  makerPlaque.position.set(0, -L.rBoard * 0.44, L.zBoardBack - 0.003 * S);
  animGroup.add(makerPlaque);
  makerPlaqueGeo.dispose();

  // 5. Optional Protective Catch-Ring Surround & Asymmetric Side Dart Caddy
  if (L.hasSurroundRing) {
    const rSurIn = L.rBoard - 0.004 * S;
    const surGeo = makeLatheProfile([
      [rSurIn, 0.004 * S],
      [L.rSurroundOuter - 0.012 * S, 0.004 * S],
      [L.rSurroundOuter, 0.014 * S],
      [L.rSurroundOuter, L.surroundD - 0.010 * S],
      [L.rSurroundOuter - 0.012 * S, L.surroundD],
      [rSurIn + 0.006 * S, L.surroundD],
      [rSurIn, L.surroundD - 0.005 * S],
      [rSurIn, 0.004 * S]
    ], 36, null, 38);
    const surroundMesh = markNamedPart(makeMesh('surround_ring_body', surGeo, matSurround));
    surroundMesh.rotation.x = Math.PI * 0.5;
    surroundMesh.position.set(0, 0, L.zBoardBack);
    animGroup.add(surroundMesh);
    surGeo.dispose();

    const trimHoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rSurroundOuter - 0.006 * S, L.surroundD - 0.005 * S],
      [L.rSurroundOuter + 0.007 * S, L.surroundD - 0.005 * S],
      [L.rSurroundOuter + 0.007 * S, 0.010 * S],
      [L.rSurroundOuter - 0.004 * S, 0.010 * S],
      [L.rSurroundOuter - 0.004 * S, 0.016 * S],
      [L.rSurroundOuter + 0.001 * S, 0.016 * S],
      [L.rSurroundOuter + 0.001 * S, L.surroundD - 0.011 * S],
      [L.rSurroundOuter - 0.006 * S, L.surroundD - 0.011 * S],
      [L.rSurroundOuter - 0.006 * S, L.surroundD - 0.005 * S]
    ], 36, null, 35));
    const trimHoop = makeMesh('surround_trim_outer', trimHoopGeo, matBrass);
    trimHoop.rotation.x = Math.PI * 0.5;
    trimHoop.position.set(0, 0, L.zBoardBack);
    animGroup.add(trimHoop);
    trimHoopGeo.dispose();

    const plaqueW = L.rBoard * 0.72;
    const plaqueH = 0.036 * S;
    const plaqueD = 0.009 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 1, 2.4));
    const yPlaque = (L.rBoard + L.rSurroundOuter) * 0.5;
    const zPlaque = L.zBoardBack + L.surroundD + plaqueD * 0.35;

    const topPlaque = markNamedPart(makeMesh('surround_plaque_top', plaqueGeo, matBrass));
    topPlaque.position.set(0, yPlaque, zPlaque);
    animGroup.add(topPlaque);

    const botPlaque = markNamedPart(makeMesh('surround_plaque_bottom', plaqueGeo, matBrass));
    botPlaque.position.set(0, -yPlaque, zPlaque);
    animGroup.add(botPlaque);
    plaqueGeo.dispose();

    const matTopPlaqueDecal = makeCanvasDecal('mat_plaque_top_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1F14';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B44B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#F7E3B5';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TOURNAMENT SISAL', w * 0.5, h * 0.5 + 1, w - 28);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25 });

    mountSurfaceDecal('surround_top_label', topPlaque, matTopPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const matBotPlaqueDecal = makeCanvasDecal('mat_plaque_bot_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1F14';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B44B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#F7E3B5';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('501 · DOUBLE OUT', w * 0.5, h * 0.5 + 1, w - 28);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25 });

    mountSurfaceDecal('surround_bot_label', botPlaque, matBotPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sy of [-1, 1]) {
      for (const sx of [-1, 1]) {
        const rv = makeMesh(`surround_rivet_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rv.position.set(sx * (plaqueW * 0.45), sy * yPlaque, zPlaque + plaqueD * 0.45);
        animGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    // Asymmetric wooden side dart-holder caddy on right (-X) flank
    const caddyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.036 * S, 0.007 * S, 1, 2.4));
    const caddyMesh = markNamedPart(makeMesh('side_dart_caddy', caddyGeo, matWood));
    caddyMesh.position.set(-L.rSurroundOuter - 0.012 * S, -0.02 * S, L.zBoardBack + L.surroundD * 0.55);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const ferruleGeo = new THREE.TorusGeometry(0.0055 * S, 0.0022 * S, 6, 12);
    for (let fi = 0; fi < 3; fi++) {
      const ferrule = makeMesh(`caddy_ferrule_${fi + 1}`, ferruleGeo, matBrass);
      ferrule.rotation.x = Math.PI * 0.5;
      ferrule.position.set(-L.rSurroundOuter - 0.012 * S, 0.036 * S, L.zBoardBack + L.surroundD * 0.42 + fi * 0.010 * S);
      animGroup.add(ferrule);
    }
    ferruleGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.055 * S, L.rearStandOff + 0.008 * S, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const cleat = makeMesh(`rear_surround_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matSteel);
      cleat.position.set(sx * L.rBoard * 1.08, 0, (L.rearStandOff + 0.008 * S) * 0.5);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();
  }

  // 6. Optional Overhead Brass Gooseneck Lamp & 3 Lodged Steel-Tip Darts
  if (L.hasLampAndDarts) {
    const yLampMount = L.rOuterTop + 0.032 * S;
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, 0.008 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const lampFlange = markNamedPart(makeMesh('lamp_wall_flange', flangeGeo, matBrass));
    lampFlange.rotation.x = Math.PI * 0.5;
    lampFlange.position.set(0, yLampMount, 0);
    animGroup.add(lampFlange);
    flangeGeo.dispose();

    // Bridge flange down into the board/surround so it is mechanically grounded in all presets
    makeStrutBetween(
      'lamp_mount_spine',
      [0, yLampMount, L.rearStandOff * 0.55],
      [0, L.rBoard * 0.55, L.rearStandOff * 0.55],
      0.009 * S,
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const lampPts = [
      [0, yLampMount, 0.010 * S],
      [0, yLampMount + 0.055 * S, 0.060 * S],
      [0, yLampMount + 0.072 * S, 0.165 * S],
      [0, yLampMount + 0.042 * S, 0.255 * S]
    ];
    const armGeo = makeTaperedTube(lampPts, [0.0085 * S, 0.0075 * S, 0.0070 * S, 0.0065 * S], 18, 10, {
      capEnds: true
    });
    const lampArm = markNamedPart(makeMesh('lamp_gooseneck_arm', armGeo, matBrass));
    animGroup.add(lampArm);
    armGeo.dispose();

    const shadeGroup = makeGroup('lamp_head_group');
    shadeGroup.position.set(0, yLampMount + 0.036 * S, 0.258 * S);
    shadeGroup.rotation.x = -0.52;
    animGroup.add(shadeGroup);

    const shadeGeo = makeLatheProfile([
      [0, 0.026 * S],
      [0.018 * S, 0.026 * S],
      [0.026 * S, 0.012 * S],
      [0.058 * S, -0.024 * S],
      [0.064 * S, -0.028 * S],
      [0.056 * S, -0.030 * S],
      [0.020 * S, 0.006 * S],
      [0, 0.006 * S]
    ], 24, null, 36);
    const shadeMesh = markNamedPart(makeMesh('lamp_shade_hood', shadeGeo, matBrass));
    shadeGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.020 * S, 12, 10);
    const bulbMesh = markNamedPart(makeMesh('lamp_bulb_core', bulbGeo, matBulb, false));
    bulbMesh.position.set(0, -0.012 * S, 0);
    shadeGroup.add(bulbMesh);
    bulbGeo.dispose();

    // 3 Lodged Steel-Tip Darts (T20, Upper-Right 18, Bullseye)
    const dartPlacements = [
      { idx: 1, x: -0.022 * S, y: L.rTripleOuter * 0.94, rx: -0.08, ry: -0.06, flightMat: matFlightA },
      { idx: 2, x: 0.028 * S, y: L.rTripleOuter * 0.78, rx: -0.05, ry: 0.08, flightMat: matFlightB },
      { idx: 3, x: -0.006 * S, y: -0.008 * S, rx: 0.04, ry: -0.04, flightMat: matFlightA }
    ];

    const pointGeo = makeLatheProfile([
      [0, -0.014 * S], [0.0014 * S, 0.014 * S], [0.0022 * S, 0.018 * S], [0, 0.018 * S]
    ], 8);
    const barrelGeo = makeLatheProfile([
      [0, 0.016 * S],
      [0.0030 * S, 0.018 * S],
      [0.0052 * S, 0.028 * S],
      [0.0044 * S, 0.036 * S],
      [0.0052 * S, 0.044 * S],
      [0.0044 * S, 0.052 * S],
      [0.0038 * S, 0.064 * S],
      [0, 0.064 * S]
    ], 12, null, 40);
    const shaftGeo = makeLatheProfile([
      [0, 0.062 * S], [0.0032 * S, 0.064 * S], [0.0024 * S, 0.112 * S], [0, 0.112 * S]
    ], 10);
    const flightGeo = makeRoundedBox(0.034 * S, 0.0022 * S, 0.042 * S, 0.0008 * S, 1, 2.2);

    for (const dp of dartPlacements) {
      const dartGrp = makeGroup(`lodged_dart_${dp.idx}`);
      dartGrp.position.set(dp.x, dp.y, L.zBoardFront);
      dartGrp.rotation.set(dp.rx, dp.ry, 0);
      animGroup.add(dartGrp);

      const pt = makeMesh(`dart_${dp.idx}_point`, pointGeo, matWire, false);
      pt.rotation.x = Math.PI * 0.5;
      dartGrp.add(pt);

      const brl = makeMesh(`dart_${dp.idx}_barrel`, barrelGeo, matBrass);
      brl.rotation.x = Math.PI * 0.5;
      dartGrp.add(brl);

      const shf = makeMesh(`dart_${dp.idx}_shaft`, shaftGeo, matRubber);
      shf.rotation.x = Math.PI * 0.5;
      dartGrp.add(shf);

      const flA = makeMesh(`dart_${dp.idx}_flight_a`, flightGeo, dp.flightMat);
      flA.position.set(0, 0, 0.118 * S);
      dartGrp.add(flA);

      const flB = makeMesh(`dart_${dp.idx}_flight_b`, flightGeo, dp.flightMat);
      flB.position.set(0, 0, 0.118 * S);
      flB.rotation.z = Math.PI * 0.5;
      dartGrp.add(flB);
    }

    pointGeo.dispose();
    barrelGeo.dispose();
    shaftGeo.dispose();
    flightGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Collider
  addSocket('bullseye_target', animGroup, [0, 0, L.zSpider + 0.002 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.rTripleOuter * 0.94, L.zSpider + 0.002 * S], [0, 0, 0], {
    accepts: ['projectile']
  });
  addSocket('slot_2', animGroup, [L.rDoubleOuter * 0.56, L.rDoubleOuter * 0.56, L.zSpider + 0.002 * S], [0, 0, 0], {
    accepts: ['projectile']
  });
  addSocket('slot_3', animGroup, [-L.rTripleOuter * 0.55, -L.rTripleOuter * 0.55, L.zSpider + 0.002 * S], [0, 0, 0], {
    accepts: ['projectile']
  });

  addAutoCollider(animGroup, {
    name: 'col_dartboard_body',
    type: 'box',
    parentNode: animGroup,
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