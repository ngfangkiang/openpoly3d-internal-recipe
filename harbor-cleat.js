// Asset: harbor_cleat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron marine mooring cleat on a timber pier bolster with optional figure-eight rope hitch and solar dock beacon.

export const meta = {
  id: 'harbor_cleat',
  name: 'Harbor Mooring Cleat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['harbor', 'dock', 'pier', 'cleat', 'mooring', 'nautical', 'fishing', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the cleat horn saddle for small dockside props or perched seabirds',
    slot_1: 'Front mooring hitch anchor point for attaching boat lines or buoy ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_harbor',
      options: ['cast_iron_harbor', 'brass_yacht_club', 'coastal_weathered']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cleatSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasMooringRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockBeacon: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cast-Iron Harbor Cleat',
      values: { colorway: 'cast_iron_harbor', accentColor: '', cleatSpan: 0.78, hasMooringRope: true, hasDockBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pier Cleat',
      values: { colorway: 'coastal_weathered', accentColor: '', cleatSpan: 0.58, hasMooringRope: false, hasDockBeacon: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Yacht Club Bollard Cleat',
      values: { colorway: 'brass_yacht_club', accentColor: '', cleatSpan: 1.02, hasMooringRope: true, hasDockBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Harbor Beacon Cleat',
      values: { colorway: 'cast_iron_harbor', accentColor: '#FF9E2C', cleatSpan: 0.82, hasMooringRope: true, hasDockBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unrigged Brass Beacon Cleat',
      values: { colorway: 'brass_yacht_club', accentColor: '#00E5FF', cleatSpan: 0.90, hasMooringRope: false, hasDockBeacon: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_pier_piling',
    'dockside_lantern_post',
    'coiled_mooring_rope',
    'harbor_lifebuoy_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_harbor', 'brass_yacht_club', 'coastal_weathered'], 'cast_iron_harbor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cleatSpan = clamp(options.cleatSpan, 0.58, 1.02, 0.78);
  const hasMooringRope = options.hasMooringRope !== undefined ? Boolean(options.hasMooringRope) : true;
  const hasDockBeacon = options.hasDockBeacon !== undefined ? Boolean(options.hasDockBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cleatSpan, hasMooringRope, hasDockBeacon, nightMode, scale: scaleVal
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
    cast_iron_harbor:  { wood: '#875B38', iron: '#3A414A', brass: '#D4A24C', rope: '#D8BD8A', stone: '#7C858E', beacon: '#FF9E2C' },
    brass_yacht_club:  { wood: '#6E4527', iron: '#C79643', brass: '#E8C268', rope: '#EDE0C2', stone: '#8B949E', beacon: '#00E5FF' },
    coastal_weathered: { wood: '#7D6E5D', iron: '#4B545E', brass: '#B68A48', rope: '#CBB896', stone: '#727B82', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_harbor;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const span = cleatSpan * S;
  const bolsterW = Math.max(span * 1.24, 0.98 * S);
  const bolsterH = 0.145 * S;
  const bolsterD = 0.58 * S;
  const plateW = span * 0.62;
  const plateH = 0.038 * S;
  const plateD = 0.22 * S;
  const plateTopY = bolsterH + plateH;
  const legH = 0.135 * S;
  const legOffsetX = span * 0.205;
  const legMidY = plateTopY + legH * 0.5;
  const hornBaseY = plateTopY + legH;
  const rHornMid = 0.044 * S;
  const rHornTip = 0.022 * S;
  const hornCenterY = hornBaseY + rHornMid * 0.66;
  const hornHalfL = span * 0.5;
  const hornTopY = hornCenterY + rHornMid + 0.042 * S;
  const rRope = 0.021 * S;
  const rBolt = 0.022 * S;
  const rBeaconBase = 0.062 * S;
  const beaconX = -bolsterW * 0.37;
  const beaconZ = -bolsterD * 0.29;
  const coilX = bolsterW * 0.34;
  const coilZ = bolsterD * 0.26;

  const L = strictLayout({
    S, span, bolsterW, bolsterH, bolsterD,
    plateW, plateH, plateD, plateTopY,
    legH, legOffsetX, legMidY, hornBaseY,
    rHornMid, rHornTip, hornCenterY, hornHalfL, hornTopY,
    rRope, rBolt, rBeaconBase, beaconX, beaconZ, coilX, coilZ
  });

  const matWood = makeMat('mat_cleat_timber', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_cleat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_cleat_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_cleat_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_cleat_shell', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_harbor;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cleat_timber) matByName.mat_cleat_timber.color.set(p.wood);
    if (matByName.mat_cleat_iron) matByName.mat_cleat_iron.color.set(p.iron);
    if (matByName.mat_cleat_brass) matByName.mat_cleat_brass.color.set(p.brass);
    if (matByName.mat_cleat_rope) matByName.mat_cleat_rope.color.set(p.rope);
    if (matByName.mat_cleat_shell) matByName.mat_cleat_shell.color.set(p.stone);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Timber Pier Bolster Plinth + Iron End-Clamp Straps + Domed Rivets
  const bolsterGeo = makeRoundedBox(L.bolsterW, L.bolsterH, L.bolsterD, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  });
  const bolsterMesh = markNamedPart(makeMesh('cleat_timber_bolster', bolsterGeo, matWood));
  bolsterMesh.position.set(0, L.bolsterH * 0.5, 0);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.bolsterH + 0.012 * S, L.bolsterD + 0.016 * S, 0.008 * S, {
    segments: 2, smoothness: 2.6
  }));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = markNamedPart(makeMesh(`bolster_strap_${tag}`, strapGeo, matIron));
    strap.position.set(sx * (L.bolsterW * 0.5 - 0.048 * S), L.bolsterH * 0.5, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      for (const [ryIdx, ry] of [0.30, 0.72].entries()) {
        const rivet = makeMesh(`bolster_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${ryIdx + 1}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.bolsterW * 0.5 - 0.048 * S),
          L.bolsterH * ry,
          sz * (L.bolsterD * 0.5 + 0.009 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // 2. Cast-Iron Stadium Base Flange Plate
  const platePts = [];
  const pHalfStraight = Math.max(0.04 * S, L.plateW * 0.5 - L.plateD * 0.5);
  const pRad = L.plateD * 0.5;
  const arcSegs = lodSeg(10, 6);
  for (let i = 0; i <= arcSegs; i++) {
    const a = -Math.PI * 0.5 + (Math.PI * i) / arcSegs;
    platePts.push([pHalfStraight + Math.cos(a) * pRad, Math.sin(a) * pRad]);
  }
  for (let i = 0; i <= arcSegs; i++) {
    const a = Math.PI * 0.5 + (Math.PI * i) / arcSegs;
    platePts.push([-pHalfStraight + Math.cos(a) * pRad, Math.sin(a) * pRad]);
  }
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateH + 0.010 * S, 0.008 * S, {
    axis: 'y', bevelSegments: 2, smoothBevel: true
  }));
  const plateMesh = markNamedPart(makeMesh('cleat_base_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.bolsterH + L.plateH * 0.5 - 0.005 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // 3. Four Oversized Hex Anchor Bolts & Washers
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rBolt, Math.sin(a) * L.rBolt]);
  }
  const washerGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.42, 0], [L.rBolt * 1.42, 0.009 * S], [L.rBolt * 1.25, 0.013 * S], [0, 0.013 * S]
  ], lodSeg(12, 8));
  const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.028 * S, 0.005 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const boltX = Math.max(L.legOffsetX * 0.52, L.plateW * 0.34);
  const boltZ = L.plateD * 0.29;
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * boltX;
      const bz = sz * boltZ;
      const washer = makeMesh(`anchor_washer_${boltIdx}`, washerGeo, matBrass);
      washer.position.set(bx, L.plateTopY - 0.002 * S, bz);
      animGroup.add(washer);

      const bolt = makeMesh(`anchor_bolt_${boltIdx}`, boltGeo, matBrass);
      bolt.position.set(bx, L.plateTopY + 0.014 * S, bz);
      bolt.rotation.y = (boltIdx * 0.42);
      animGroup.add(bolt);
      boltIdx++;
    }
  }
  washerGeo.dispose();
  boltGeo.dispose();

  // 4. Twin Flared Stanchion Legs (Open Throat Marine Cleat)
  const legStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.056 * S },
    { t: 0.25, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.040 * S },
    { t: 0.65, profile: 'circle', scaleX: 0.040 * S, scaleY: 0.036 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.048 * S }
  ];
  for (const sx of [-1, 1]) {
    const legPath = [
      [sx * (L.legOffsetX * 0.92), L.plateTopY - 0.012 * S, 0],
      [sx * (L.legOffsetX * 0.98), L.legMidY, 0],
      [sx * (L.legOffsetX * 1.06), L.hornCenterY + 0.006 * S, 0]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeLoftSurface(legPath, legStations, {
      tubularSeg: lodSeg(12, 8),
      radialSeg: lodSeg(14, 10),
      normalHint: [1, 0, 0],
      binormalHint: [0, 0, 1]
    }));
    const legMesh = markNamedPart(makeMesh(`cleat_stanchion_${sx > 0 ? 'l' : 'r'}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();
  }

  // 5. Swept Twin-Horn Crossbar (Primary Hero Silhouette)
  const hornPath = [];
  const hornStations = [];
  const hornSamples = 9;
  for (let i = 0; i < hornSamples; i++) {
    const t = i / (hornSamples - 1);
    const u = -1 + 2 * t;
    const absU = Math.abs(u);
    const hx = u * L.hornHalfL;
    const hy = L.hornCenterY + 0.046 * S * Math.pow(absU, 2.2) - 0.008 * S * Math.cos(u * Math.PI);
    hornPath.push([hx, hy, 0]);

    const taper = 1.0 - 0.52 * Math.pow(absU, 1.5);
    const rx = L.rHornMid * (0.86 + 0.14 * (1 - absU)) * taper;
    const rz = L.rHornMid * 1.18 * taper;
    hornStations.push({ t, profile: 'circle', scaleX: rx, scaleY: rz });
  }
  const hornGeo = bakeConvexEdgeHighlight(makeLoftSurface(hornPath, hornStations, {
    tubularSeg: lodSeg(26, 16),
    radialSeg: lodSeg(16, 10),
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  }));
  const hornMesh = markNamedPart(makeMesh('cleat_horn_bar', hornGeo, matIron));
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // Central saddle crest bolt cap
  const saddleCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.010 * S], [0.018 * S, 0.018 * S], [0, 0.020 * S]
  ], lodSeg(12, 8));
  const saddleCap = makeMesh('cleat_saddle_cap', saddleCapGeo, matBrass);
  saddleCap.position.set(0, L.hornCenterY + L.rHornMid * 0.72, 0);
  animGroup.add(saddleCap);
  saddleCapGeo.dispose();

  // 6. Front Fairlead Shackle & Mooring D-Ring
  const fairleadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, 0.034 * S, 0.008 * S, {
    segments: 2, smoothness: 2.5
  }));
  const fairleadBase = markNamedPart(makeMesh('front_fairlead_mount', fairleadBaseGeo, matIron));
  fairleadBase.position.set(-L.bolsterW * 0.24, L.bolsterH * 0.52, L.bolsterD * 0.5 + 0.006 * S);
  animGroup.add(fairleadBase);
  fairleadBaseGeo.dispose();

  const shackleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, lodSeg(16, 10));
  const shackleRing = markNamedPart(makeMesh('front_mooring_ring', shackleRingGeo, matBrass));
  shackleRing.position.set(-L.bolsterW * 0.24, L.bolsterH * 0.42, L.bolsterD * 0.5 + 0.032 * S);
  shackleRing.rotation.x = 0.28;
  animGroup.add(shackleRing);
  shackleRingGeo.dispose();

  // 7. Front & Back Brass Berth Plaques (4-View Polish)
  const matFrontPlaque = makeCanvasDecal('mat_berth_plaque_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#C9A25B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX 12T MOOR', w * 0.5, h * 0.76, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('berth_plaque_front', bolsterMesh, matFrontPlaque, [0.22 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackPlaque = makeCanvasDecal('mat_berth_plaque_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8924A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E0C078';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT AUTH.', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('berth_plaque_back', bolsterMesh, matBackPlaque, [0.19 * S, 0.076 * S], {
    face: '-z',
    offsetUV: [0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Coastal Barnacle / Pebble Accent Cluster (Macro Organic Asymmetry)
  const shellSpecs = [
    { x: L.bolsterW * 0.39, z: -L.bolsterD * 0.34, r: 0.032 * S, sy: 0.55, seed: 11 },
    { x: L.bolsterW * 0.33, z: -L.bolsterD * 0.39, r: 0.024 * S, sy: 0.62, seed: 19 },
    { x: L.bolsterW * 0.42, z: -L.bolsterD * 0.27, r: 0.020 * S, sy: 0.58, seed: 29 }
  ];
  for (const [si, sh] of shellSpecs.entries()) {
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sh.r, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.12, scaleY: sh.sy, scaleZ: 0.96, seed: sh.seed
    })));
    const sMesh = makeMesh(`coastal_shell_${si + 1}`, sGeo, matStone);
    sMesh.position.set(sh.x, L.bolsterH + sh.r * sh.sy * 0.35, sh.z);
    sMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(sMesh);
    sGeo.dispose();
  }

  // 9. Optional Figure-Eight Mooring Rope Hitch & Deck Coil (Structure Knob)
  if (hasMooringRope) {
    const rWr = L.rRope;
    const zClear = 0.056 * S + rWr * 1.15;
    const xLoop = L.legOffsetX + 0.068 * S;
    const yNeck = L.plateTopY + L.legH * 0.42;
    const yOver = L.hornCenterY + L.rHornMid + rWr * 0.92;
    const yUnder = L.hornBaseY - rWr * 0.45;

    const hitchPts = [
      [L.coilX - 0.04 * S, L.bolsterH + rWr * 0.82, L.coilZ - 0.02 * S],
      [xLoop * 0.85, L.plateTopY + rWr * 1.1, zClear * 1.35],
      [xLoop, yNeck, zClear],
      [xLoop + 0.025 * S, yUnder, 0],
      [xLoop * 0.88, yUnder + 0.018 * S, -zClear],
      [0, yOver, 0],
      [-xLoop * 0.88, yUnder + 0.018 * S, zClear],
      [-xLoop - 0.025 * S, yUnder, 0],
      [-xLoop, yNeck + 0.020 * S, -zClear],
      [0, yOver + rWr * 0.55, 0],
      [xLoop * 0.92, yNeck + 0.024 * S, zClear * 1.05],
      [xLoop + 0.015 * S, yNeck - 0.016 * S, 0],
      [xLoop * 0.72, L.plateTopY + rWr * 0.85, -zClear * 1.15]
    ];
    const hitchGeo = makeTaperedTube(hitchPts, rWr, lodSeg(52, 30), lodSeg(10, 7), {
      capEnds: true
    });
    const hitchMesh = markNamedPart(makeMesh('mooring_rope_hitch', hitchGeo, matRope));
    animGroup.add(hitchMesh);
    hitchGeo.dispose();

    const coilPts = [];
    const coilTurns = 2.65;
    const coilSteps = lodSeg(42, 26);
    const rStart = 0.032 * S;
    const rEnd = 0.096 * S;
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const ang = t * coilTurns * Math.PI * 2;
      const rad = rStart + (rEnd - rStart) * t;
      const cy = L.bolsterH + rWr * 0.78 + (t > 0.75 ? (t - 0.75) * 0.012 * S : 0);
      coilPts.push([L.coilX + Math.cos(ang) * rad, cy, L.coilZ + Math.sin(ang) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, rWr * 0.94, lodSeg(46, 28), lodSeg(10, 7), {
      capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh('mooring_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const tipPt = coilPts[coilPts.length - 1];
    const ferruleGeo = makeLatheProfile([
      [0, 0], [rWr * 1.15, 0], [rWr * 1.15, 0.036 * S], [rWr * 0.82, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(10, 8));
    const ferrule = makeMesh('rope_brass_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(tipPt[0], tipPt[1], tipPt[2]);
    ferrule.rotation.z = Math.PI * 0.5;
    animGroup.add(ferrule);
    ferruleGeo.dispose();
  }

  // 10. Optional Corner Solar Mooring Beacon (Structure Knob + Night Atmosphere)
  if (hasDockBeacon) {
    const bBaseY = L.bolsterH - 0.008 * S;
    const pedestalH = 0.14 * S;
    const lensH = 0.115 * S;
    const capBaseY = bBaseY + pedestalH + lensH;

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeaconBase, 0],
      [L.rBeaconBase, 0.022 * S],
      [L.rBeaconBase * 0.74, 0.038 * S],
      [L.rBeaconBase * 0.62, pedestalH - 0.018 * S],
      [L.rBeaconBase * 0.86, pedestalH - 0.008 * S],
      [L.rBeaconBase * 0.86, pedestalH],
      [0, pedestalH]
    ], lodSeg(16, 10)));
    const pedMesh = markNamedPart(makeMesh('dock_beacon_pedestal', pedGeo, matIron));
    pedMesh.position.set(L.beaconX, bBaseY, L.beaconZ);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeaconBase * 0.42, 0],
      [L.rBeaconBase * 0.48, lensH * 0.35],
      [L.rBeaconBase * 0.46, lensH * 0.75],
      [L.rBeaconBase * 0.24, lensH * 0.96],
      [0, lensH]
    ], lodSeg(14, 10));
    const coreMesh = markNamedPart(makeMesh('dock_beacon_core', coreGeo, matBeaconCore, false));
    coreMesh.position.set(L.beaconX, bBaseY + pedestalH - 0.004 * S, L.beaconZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rBeaconBase * 0.72, 0],
      [L.rBeaconBase * 0.76, lensH * 0.5],
      [L.rBeaconBase * 0.72, lensH],
      [0, lensH]
    ], lodSeg(16, 10));
    const glassMesh = markNamedPart(makeMesh('dock_beacon_lens', glassGeo, matGlass, false));
    glassMesh.position.set(L.beaconX, bBaseY + pedestalH - 0.004 * S, L.beaconZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeaconBase * 0.94, 0],
      [L.rBeaconBase * 0.94, 0.016 * S],
      [L.rBeaconBase * 0.72, 0.042 * S],
      [L.rBeaconBase * 0.32, 0.052 * S],
      [0, 0.054 * S]
    ], lodSeg(16, 10)));
    const capMesh = markNamedPart(makeMesh('dock_beacon_cap', capGeo, matBrass));
    capMesh.position.set(L.beaconX, capBaseY - 0.004 * S, L.beaconZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rCage = L.rBeaconBase * 0.80;
      const cx = L.beaconX + Math.cos(ang) * rCage;
      const cz = L.beaconZ + Math.sin(ang) * rCage;
      makeStrutBetween(
        `beacon_cage_bar_${ci + 1}`,
        [cx, bBaseY + pedestalH - 0.006 * S, cz],
        [cx, capBaseY + 0.004 * S, cz],
        0.0065 * S,
        matBrass,
        { radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 11. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.hornTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.legMidY, L.plateD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_harbor_cleat',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}