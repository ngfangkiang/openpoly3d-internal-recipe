// Asset: sunken_anchor_chain | Pack: underwater | OpenPoly3D V1.0 Recipe
// Underwater vinyl diorama: buried admiralty anchor, interlocking stud-link chain, reef & coral.

export const meta = {
  id: 'sunken_anchor_chain',
  name: 'Sunken Anchor Chain',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'underwater_landmark', 'night_bioluminescence', 'customizable_colorway'],
  sceneTags: ['underwater', 'anchor', 'chain', 'shipwreck', 'reef', 'coral', 'pirate', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front seabed approach point in front of the coiled anchor chain',
    top_stack: 'Upper anchor stock perch for small fish, crabs, or quest signifiers',
    pipe_port: 'Free terminal shackle at the end of the sunken chain for mooring or tether links'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_iron',
      options: ['rusted_iron', 'verdigris_bronze', 'abyssal_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chainLinks: {
      type: 'number',
      group: 'proportion',
      default: 10,
      min: 6,
      max: 14,
      step: 2
    },
    hasCoralAndBarnacles: {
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
      label: 'Rusted Shipwreck Anchor',
      values: { colorway: 'rusted_iron', accentColor: '', chainLinks: 10, hasCoralAndBarnacles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Bare Bronze Anchor',
      values: { colorway: 'verdigris_bronze', accentColor: '', chainLinks: 6, hasCoralAndBarnacles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Verdigris Reef Anchor',
      values: { colorway: 'verdigris_bronze', accentColor: '', chainLinks: 14, hasCoralAndBarnacles: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Abyssal Bioluminescent Anchor',
      values: { colorway: 'abyssal_obsidian', accentColor: '#00E5FF', chainLinks: 12, hasCoralAndBarnacles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Salvage Chain Anchor',
      values: { colorway: 'rusted_iron', accentColor: '#FF9E2C', chainLinks: 8, hasCoralAndBarnacles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sunken_shipwreck_hull',
    'bioluminescent_coral_arch',
    'barnacle_treasure_chest',
    'deep_sea_diving_helmet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_iron', 'verdigris_bronze', 'abyssal_obsidian'], 'rusted_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chainLinks = clampInt(options.chainLinks, 6, 14, 10);
  const hasCoralAndBarnacles = options.hasCoralAndBarnacles !== undefined ? Boolean(options.hasCoralAndBarnacles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chainLinks, hasCoralAndBarnacles, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    rusted_iron: {
      sand: '#D9BE8B', rock: '#69747D', timber: '#6E4B2E',
      iron: '#4B4440', brass: '#C99546', coral: '#E86A58',
      kelp: '#2E7D5B', star: '#F28C38', glow: '#00E5FF'
    },
    verdigris_bronze: {
      sand: '#DEC796', rock: '#5E6E73', timber: '#5C4430',
      iron: '#3D6B66', brass: '#D6A64E', coral: '#F07592',
      kelp: '#328A62', star: '#FF9E2C', glow: '#4AF2C5'
    },
    abyssal_obsidian: {
      sand: '#7B8594', rock: '#3B4454', timber: '#473D3A',
      iron: '#2F3644', brass: '#98A8BC', coral: '#7E57C2',
      kelp: '#1F635B', star: '#FF5C8A', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    chainLinks,
    plinthRx: 1.18 * S,
    plinthRz: 1.02 * S,
    plinthH: 0.24 * S,
    shankLen: 1.36 * S,
    shankW: 0.145 * S,
    shankD: 0.125 * S,
    stockLen: 0.86 * S,
    stockW: 0.115 * S,
    armSpan: 0.62 * S,
    rRing: 0.135 * S,
    rRingTube: 0.032 * S,
    linkLen: 0.22 * S,
    linkW: 0.135 * S,
    rLinkTube: 0.028 * S,
    linkStep: 0.145 * S
  });

  const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm'
  });
  const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matTimber = makeMat('mat_anchor_stock', 'wood_natural', {
    color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matIron = makeMat('mat_anchor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_anchor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCoral = makeMat('mat_reef_coral', 'organic_skin', {
    color: pal.coral, roughness: 0.46, metalness: 0.04
  });
  const matKelp = makeMat('mat_sea_kelp', 'cloth_accent', {
    color: pal.kelp, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStar = makeMat('mat_sea_star', 'organic_skin', {
    color: pal.star, roughness: 0.44, metalness: 0.03
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: '#D8D4C8', roughness: 0.82, metalness: 0.02
  });
  const matGlow = makeMat('mat_abyssal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
    if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
    if (matByName.mat_anchor_stock) matByName.mat_anchor_stock.color.set(p.timber);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_anchor_brass) matByName.mat_anchor_brass.color.set(p.brass);
    if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
    if (matByName.mat_sea_kelp) matByName.mat_sea_kelp.color.set(p.kelp);
    if (matByName.mat_sea_star) matByName.mat_sea_star.color.set(p.star);
    if (matByName.mat_abyssal_glow) {
      matByName.mat_abyssal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_abyssal_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_abyssal_glow, gHex, 1.45);
    }
  });

  // --- 1. Seabed Plinth & Reef Boulders ---
  const seabedGroup = makeGroup('seabed_base_group');
  animGroup.add(seabedGroup);

  const sandBaseGeo = makeLatheProfile([
    [0, 0],
    [L.plinthRx * 0.96, 0],
    [L.plinthRx, L.plinthH * 0.38],
    [L.plinthRx * 0.92, L.plinthH * 0.78],
    [L.plinthRx * 0.56, L.plinthH * 1.05],
    [0, L.plinthH * 1.12]
  ], 24, [1.0, 1.0, L.plinthRz / L.plinthRx]);
  const sandBaseMesh = markNamedPart(makeMesh('seabed_sand_mound', sandBaseGeo, matSand));
  seabedGroup.add(sandBaseMesh);
  sandBaseGeo.dispose();

  const rippleGeo = makeSmoothBlob(0.38 * S, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.55, scaleY: 0.34, scaleZ: 1.15, seed: 5
  });
  const sandDrift = makeMesh('seabed_sand_drift', rippleGeo, matSand);
  sandDrift.position.set(-0.26 * S, L.plinthH * 0.85, -0.14 * S);
  sandDrift.rotation.y = 0.35;
  seabedGroup.add(sandDrift);
  rippleGeo.dispose();

  const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
    { op: 'add', pos: [0, 0.16 * S, 0], r: 0.34 * S },
    { op: 'add', pos: [-0.22 * S, 0.12 * S, -0.12 * S], r: 0.26 * S },
    { op: 'add', pos: [0.18 * S, 0.10 * S, -0.18 * S], r: 0.22 * S },
    { op: 'sub', pos: [0.06 * S, 0.32 * S, 0.16 * S], r: 0.14 * S }
  ], { resolution: 16, blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 3.5, seed: 19 })));
  const heroRock = markNamedPart(makeMesh('reef_boulder_rear', heroRockGeo, matRock));
  heroRock.position.set(-0.46 * S, L.plinthH * 0.45, -0.36 * S);
  heroRock.rotation.y = 0.42;
  seabedGroup.add(heroRock);
  heroRockGeo.dispose();

  const rockSideGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31
  })));
  const rockFrontRight = makeMesh('reef_boulder_front', rockSideGeo, matRock);
  rockFrontRight.position.set(0.62 * S, L.plinthH * 0.56, 0.24 * S);
  rockFrontRight.rotation.set(0.06, -0.65, -0.05);
  seabedGroup.add(rockFrontRight);

  const rockBackRight = makeMesh('reef_boulder_back_r', rockSideGeo, matRock);
  rockBackRight.position.set(0.42 * S, L.plinthH * 0.50, -0.52 * S);
  rockBackRight.scale.setScalar(0.82);
  rockBackRight.rotation.set(-0.08, 1.15, 0.04);
  seabedGroup.add(rockBackRight);
  rockSideGeo.dispose();

  // --- 2. Hero Sunken Admiralty Anchor ---
  const anchorGroup = makeGroup('sunken_anchor_assembly');
  const anchorOrigin = new THREE.Vector3(-0.22 * S, L.plinthH * 0.68, -0.06 * S);
  const anchorEuler = new THREE.Euler(0.18, 0.36, -0.34, 'XYZ');
  anchorGroup.position.copy(anchorOrigin);
  anchorGroup.rotation.copy(anchorEuler);
  animGroup.add(anchorGroup);

  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankW, L.shankLen, L.shankD, 0.024 * S, 2, 2.5, 0.78
  ));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  shankMesh.position.set(0, L.shankLen * 0.5, 0);
  anchorGroup.add(shankMesh);
  shankGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankW * 1.65, 0.16 * S, L.shankD * 1.45, 0.032 * S, 2, 2.4
  ));
  const crownMesh = markNamedPart(makeMesh('anchor_crown', crownGeo, matIron));
  crownMesh.position.set(0, 0.06 * S, 0);
  anchorGroup.add(crownMesh);
  crownGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankW * 1.32, 0.065 * S, L.shankD * 1.32, 0.016 * S, 2, 2.5
  ));
  for (const [ci, cy] of [[1, L.shankLen * 0.28], [2, L.shankLen * 0.68], [3, L.shankLen * 0.90]]) {
    const col = makeMesh(`anchor_collar_${ci}`, collarGeo, matBrass);
    col.position.set(0, cy, 0);
    col.scale.setScalar(1.0 - ci * 0.06);
    anchorGroup.add(col);
  }
  collarGeo.dispose();

  const flukePts = [
    [0, 0.22 * S],
    [0.135 * S, -0.04 * S],
    [0.055 * S, -0.11 * S],
    [-0.055 * S, -0.11 * S],
    [-0.135 * S, -0.04 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.046 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const armPts = [
      [0, 0.07 * S, 0],
      [sgn * L.armSpan * 0.34, 0.04 * S, 0],
      [sgn * L.armSpan * 0.68, 0.16 * S, 0],
      [sgn * L.armSpan * 0.92, 0.38 * S, 0],
      [sgn * L.armSpan, 0.56 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.068 * S, 0.062 * S, 0.056 * S, 0.048 * S, 0.036 * S], 16, 10, {
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${sideTag}`, armGeo, matIron));
    anchorGroup.add(armMesh);
    armGeo.dispose();

    const fluke = markNamedPart(makeMesh(`anchor_fluke_${sideTag}`, flukeGeo, matIron));
    fluke.position.set(sgn * L.armSpan * 0.97, 0.53 * S, 0);
    fluke.rotation.z = -sgn * 0.42;
    anchorGroup.add(fluke);
  }
  flukeGeo.dispose();

  const stockY = L.shankLen * 0.80;
  const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.stockW, L.stockW * 1.06, L.stockLen, 0.020 * S, 2, 2.45
  ));
  const stockMesh = markNamedPart(makeMesh('anchor_cross_stock', stockGeo, matTimber));
  stockMesh.position.set(0, stockY, 0);
  anchorGroup.add(stockMesh);
  stockGeo.dispose();

  const stockBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.stockW + 0.022 * S, L.stockW * 1.06 + 0.022 * S, 0.068 * S, 0.012 * S, 1, 2.6
  ));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const band = makeMesh(`anchor_stock_band_${tag}`, stockBandGeo, matIron);
    band.position.set(0, stockY, sz * (L.stockLen * 0.42));
    anchorGroup.add(band);

    for (const sx of [-1, 1]) {
      const rv = makeMesh(`anchor_stock_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.stockW * 0.5 + 0.012 * S), stockY, sz * (L.stockLen * 0.42));
      anchorGroup.add(rv);
    }
  }
  stockBandGeo.dispose();
  rivetGeo.dispose();

  const matAnchorCrest = makeCanvasDecal('mat_anchor_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: pal.timber, primaryColor: pal.brass, accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('anchor_stock_crest', stockMesh, matAnchorCrest, [0.11 * S, 0.11 * S], {
    face: '+x', offsetUV: [0.18 * S, 0], surfaceOffset: 0.005 * S, parent: anchorGroup
  });

  // Shackle + Anchor Ring
  const shackleY = L.shankLen + 0.04 * S;
  const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.075 * S, 0.018 * S, 2, 2.4));
  const shackleMesh = markNamedPart(makeMesh('anchor_shackle', shackleGeo, matIron));
  shackleMesh.position.set(0, shackleY, 0);
  anchorGroup.add(shackleMesh);
  shackleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.135 * S, 10);
  const shacklePin = makeMesh('anchor_shackle_pin', pinGeo, matBrass);
  shacklePin.rotation.z = Math.PI * 0.5;
  shacklePin.position.set(0, shackleY - 0.012 * S, 0);
  anchorGroup.add(shacklePin);
  pinGeo.dispose();

  const ringLocalCenter = new THREE.Vector3(0, shackleY + L.rRing * 0.92, 0);
  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 22);
  const anchorRing = markNamedPart(makeMesh('anchor_ring', ringGeo, matIron));
  anchorRing.position.copy(ringLocalCenter);
  anchorGroup.add(anchorRing);
  ringGeo.dispose();

  // --- 3. Interlocking Stud-Link Anchor Chain ---
  const chainGroup = makeGroup('anchor_chain_assembly');
  animGroup.add(chainGroup);

  anchorGroup.updateMatrixWorld(true);
  const ringAttachWorld = new THREE.Vector3(L.rRing * 0.88, shackleY + L.rRing * 0.82, 0)
    .applyEuler(anchorEuler).add(anchorOrigin);

  const linkLoopPts = [];
  const halfStraight = (L.linkLen - L.linkW) * 0.5;
  const rEnd = L.linkW * 0.5;
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const cx = Math.cos(a) >= 0 ? halfStraight : -halfStraight;
    linkLoopPts.push([cx + Math.cos(a) * rEnd, Math.sin(a) * rEnd, 0]);
  }
  const linkGeo = makeTaperedTube(linkLoopPts, L.rLinkTube, 14, 7, { closed: true });
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rLinkTube * 1.45, L.linkW - L.rLinkTube * 1.1, L.rLinkTube * 1.35, 0.008 * S, 1, 2.6
  ));

  const floorY = L.plinthH * 0.92 + L.linkW * 0.42;
  const curveCtrlPts = [
    ringAttachWorld.clone(),
    new THREE.Vector3(ringAttachWorld.x + 0.16 * S, ringAttachWorld.y - 0.24 * S, ringAttachWorld.z + 0.14 * S),
    new THREE.Vector3(0.32 * S, floorY + 0.22 * S, 0.26 * S),
    new THREE.Vector3(0.28 * S, floorY, 0.52 * S),
    new THREE.Vector3(-0.08 * S, floorY, 0.66 * S),
    new THREE.Vector3(-0.48 * S, floorY, 0.48 * S),
    new THREE.Vector3(-0.62 * S, floorY, 0.12 * S),
    new THREE.Vector3(-0.38 * S, floorY, -0.22 * S)
  ];
  const chainCurve = new THREE.CatmullRomCurve3(curveCtrlPts, false, 'centripetal', 0.5);
  const totalCurveLen = chainCurve.getLength();
  const activeLen = Math.min(totalCurveLen * 0.96, L.chainLinks * L.linkStep);

  const dirVec = new THREE.Vector3();
  const upRef = new THREE.Vector3();
  const zAxis = new THREE.Vector3();
  const yAxis = new THREE.Vector3();
  const basisMat = new THREE.Matrix4();
  const rollMat = new THREE.Matrix4();
  let endChainPos = ringAttachWorld.clone();

  for (let i = 0; i < L.chainLinks; i++) {
    const u = Math.min(0.995, ((i + 0.35) * L.linkStep) / Math.max(totalCurveLen, activeLen));
    const p = chainCurve.getPointAt(u);
    if (p.y < floorY * 0.85) p.y = floorY * 0.85;
    const t = chainCurve.getTangentAt(u).normalize();
    dirVec.copy(t);
    upRef.set(0, 1, 0);
    if (Math.abs(dirVec.y) > 0.90) upRef.set(0, 0, 1);
    zAxis.crossVectors(dirVec, upRef).normalize();
    yAxis.crossVectors(zAxis, dirVec).normalize();

    const rollAng = (i % 2) * (Math.PI * 0.5) + (rand() - 0.5) * 0.14;
    basisMat.makeBasis(dirVec, yAxis, zAxis);
    rollMat.makeRotationX(rollAng);
    basisMat.multiply(rollMat);

    const linkMesh = makeMesh(`chain_link_${i + 1}`, linkGeo, i % 4 === 3 ? matBrass : matIron);
    linkMesh.position.copy(p);
    linkMesh.quaternion.setFromRotationMatrix(basisMat);
    chainGroup.add(linkMesh);

    const studMesh = makeMesh(`chain_stud_${i + 1}`, studGeo, matIron);
    studMesh.position.copy(p);
    studMesh.quaternion.copy(linkMesh.quaternion);
    chainGroup.add(studMesh);

    if (i === L.chainLinks - 1) endChainPos = p.clone();
  }
  linkGeo.dispose();
  studGeo.dispose();

  const endShackleGeo = new THREE.TorusGeometry(0.072 * S, 0.022 * S, 8, 16);
  const endShackle = markNamedPart(makeMesh('chain_end_shackle', endShackleGeo, matBrass));
  endShackle.position.set(endChainPos.x, Math.max(floorY, endChainPos.y), endChainPos.z);
  endShackle.rotation.set(Math.PI * 0.45, 0.4, 0);
  chainGroup.add(endShackle);
  endShackleGeo.dispose();

  // --- 4. Marine Growth: Bioluminescent Coral, Kelp, Barnacles & Starfish ---
  if (hasCoralAndBarnacles) {
    const coralGeo = makeImplicitBlob([
      { op: 'add', pos: [0, 0.08 * S, 0], r: 0.14 * S },
      { op: 'add', pos: [-0.10 * S, 0.24 * S, 0.04 * S], r: 0.10 * S },
      { op: 'add', pos: [0.11 * S, 0.28 * S, -0.05 * S], r: 0.095 * S },
      { op: 'add', pos: [0.02 * S, 0.36 * S, 0.08 * S], r: 0.085 * S },
      { op: 'add', pos: [-0.14 * S, 0.38 * S, -0.02 * S], r: 0.072 * S }
    ], { resolution: 16, blend: 0.09 * S, noiseAmp: 0.015 * S, noiseFreq: 5.0, seed: 41 });
    const coralMesh = markNamedPart(makeMesh('reef_coral_cluster', coralGeo, matCoral));
    coralMesh.position.set(-0.62 * S, L.plinthH * 0.88, -0.26 * S);
    coralMesh.rotation.y = 0.55;
    animGroup.add(coralMesh);
    coralGeo.dispose();

    const polypGeo = new THREE.SphereGeometry(0.032 * S, 8, 6);
    const polypCoords = [
      [-0.74 * S, L.plinthH * 0.88 + 0.40 * S, -0.25 * S],
      [-0.52 * S, L.plinthH * 0.88 + 0.32 * S, -0.32 * S],
      [-0.60 * S, L.plinthH * 0.88 + 0.41 * S, -0.18 * S],
      [0.64 * S, L.plinthH * 0.86 + 0.14 * S, 0.22 * S],
      [0.54 * S, L.plinthH * 0.86 + 0.12 * S, 0.30 * S]
    ];
    for (const [pi, px, py, pz] of polypCoords.map((c, idx) => [idx + 1, c[0], c[1], c[2]])) {
      const polyp = makeMesh(`biolum_polyp_${pi}`, polypGeo, matGlow, false);
      polyp.position.set(px, py, pz);
      animGroup.add(polyp);
    }
    polypGeo.dispose();

    const kelpConfigs = [
      { id: 1, x: -0.34 * S, z: -0.58 * S, h: 0.92 * S, leanX: 0.14 * S, leanZ: -0.08 * S },
      { id: 2, x: -0.22 * S, z: -0.64 * S, h: 0.72 * S, leanX: -0.10 * S, leanZ: 0.09 * S },
      { id: 3, x: 0.56 * S, z: -0.44 * S, h: 0.66 * S, leanX: 0.12 * S, leanZ: 0.08 * S }
    ];
    for (const kc of kelpConfigs) {
      const kPts = [
        [kc.x, L.plinthH * 0.65, kc.z],
        [kc.x + kc.leanX * 0.45, L.plinthH * 0.65 + kc.h * 0.35, kc.z + kc.leanZ * 0.5],
        [kc.x - kc.leanX * 0.30, L.plinthH * 0.65 + kc.h * 0.70, kc.z - kc.leanZ * 0.4],
        [kc.x + kc.leanX, L.plinthH * 0.65 + kc.h, kc.z + kc.leanZ]
      ];
      const kGeo = makeTaperedTube(kPts, [0.055 * S, 0.068 * S, 0.052 * S, 0.014 * S], 14, 6, {
        profile: 'ribbon', aspect: 0.32, capEnds: true
      });
      const kMesh = makeMesh(`sea_kelp_frond_${kc.id}`, kGeo, matKelp);
      animGroup.add(kMesh);
      kGeo.dispose();
    }

    const barnacleGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.036 * S, 0.022 * S],
      [0.024 * S, 0.048 * S],
      [0.015 * S, 0.046 * S],
      [0.012 * S, 0.026 * S],
      [0, 0.024 * S]
    ], 10);
    const barnacleSpecs = [
      { id: 1, pos: [0.065 * S, L.shankLen * 0.38, 0.03 * S], rot: [0, 0, -Math.PI * 0.48], sc: 1.0 },
      { id: 2, pos: [0.062 * S, L.shankLen * 0.44, -0.02 * S], rot: [0.2, 0, -Math.PI * 0.50], sc: 0.78 },
      { id: 3, pos: [-0.062 * S, L.shankLen * 0.56, 0.02 * S], rot: [0, 0, Math.PI * 0.48], sc: 0.90 },
      { id: 4, pos: [0.34 * S, 0.16 * S, 0.045 * S], rot: [Math.PI * 0.48, 0, 0], sc: 0.85 }
    ];
    for (const bs of barnacleSpecs) {
      const bm = makeMesh(`anchor_barnacle_${bs.id}`, barnacleGeo, matBarnacle);
      bm.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
      bm.rotation.set(bs.rot[0], bs.rot[1], bs.rot[2]);
      bm.scale.setScalar(bs.sc);
      anchorGroup.add(bm);
    }
    barnacleGeo.dispose();

    const starPts = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 - Math.PI * 0.5;
      const r = k % 2 === 0 ? 0.145 * S : 0.062 * S;
      starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.032 * S, 0.010 * S, {
      axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const starfish = markNamedPart(makeMesh('seabed_starfish', starGeo, matStar));
    starfish.position.set(0.46 * S, L.plinthH * 0.94, 0.12 * S);
    starfish.rotation.set(0.14, 0.62, -0.18);
    animGroup.add(starfish);
    starGeo.dispose();
  }

  // --- 5. Sockets & Colliders ---
  const stockTopWorld = new THREE.Vector3(0, stockY + L.stockW * 0.55, 0)
    .applyEuler(anchorEuler).add(anchorOrigin);

  addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.plinthRz + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [stockTopWorld.x, stockTopWorld.y, stockTopWorld.z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('pipe_port', animGroup, [endChainPos.x, Math.max(floorY, endChainPos.y), endChainPos.z], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small', 'vfx_status']
  });

  addAutoCollider(seabedGroup, {
    name: 'col_seabed_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider([anchorGroup, chainGroup], {
    name: 'col_anchor_chain',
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