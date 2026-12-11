// Asset: ox_drawn_plow | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional wooden & forged-iron ox-drawn moldboard plow with articulated depth lever,
// optional double ox yoke, front furrow gauge wheel, and dusk brass lantern.

export const meta = {
  id: 'ox_drawn_plow',
  name: 'Ox-Drawn Plow',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'farming_implement', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['farm', 'plow', 'ox', 'agriculture', 'medieval', 'wood', 'iron', 'tool', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper beam saddle mount for hanging seed sacks or small farm props',
    slot_1: 'Front iron clevis hitch point for draft chains or ox harness traces',
    slot_2: 'Rear stilt cross-rung anchor for operator tools or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'ironwood_smithy', 'harvest_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasOxYoke: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGaugeWheel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    depthSetting: {
      type: 'number',
      group: 'state',
      default: 0.5,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Ox-Drawn Plow',
      values: { colorway: 'heritage_oak', accentColor: '', scale: 1.0, hasOxYoke: true, hasGaugeWheel: true, depthSetting: 0.5, nightMode: false }
    },
    compact_min: {
      label: 'Compact Hand Ard',
      values: { colorway: 'ironwood_smithy', accentColor: '', scale: 0.75, hasOxYoke: false, hasGaugeWheel: false, depthSetting: 0.2, nightMode: false }
    },
    grand_max: {
      label: 'Grand Estate Deep Plow',
      values: { colorway: 'harvest_cedar', accentColor: '', scale: 1.25, hasOxYoke: true, hasGaugeWheel: true, depthSetting: 0.9, nightMode: false }
    },
    night_or_state: {
      label: 'Dusk Lantern Plow',
      values: { colorway: 'ironwood_smithy', accentColor: '#FF9E2C', scale: 1.0, hasOxYoke: true, hasGaugeWheel: false, depthSetting: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wheeled Furrow Plow',
      values: { colorway: 'harvest_cedar', accentColor: '#FFAA3B', scale: 1.05, hasOxYoke: false, hasGaugeWheel: true, depthSetting: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_ox_cart',
    'farm_seed_sack_cluster',
    'timber_grain_harrow',
    'blacksmith_plowshare_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLoftSurface, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'ironwood_smithy', 'harvest_cedar'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasOxYoke = options.hasOxYoke !== undefined ? Boolean(options.hasOxYoke) : true;
  const hasGaugeWheel = options.hasGaugeWheel !== undefined ? Boolean(options.hasGaugeWheel) : true;
  const depthSetting = clamp(options.depthSetting, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasOxYoke, hasGaugeWheel, depthSetting, nightMode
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
    heritage_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', leather: '#5A3A22', iron: '#3A414A', steel: '#B2BECB', brass: '#D4A24C', glow: '#FF9E2C' },
    ironwood_smithy: { wood: '#6B523E', darkWood: '#463427', leather: '#4A2E1E', iron: '#2F353E', steel: '#A8B6C4', brass: '#C8923E', glow: '#FFB347' },
    harvest_cedar:   { wood: '#B37242', darkWood: '#7D4A24', leather: '#6A4024', iron: '#434852', steel: '#BDC8D4', brass: '#E2B252', glow: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const soleW = 0.14 * S;
  const soleH = 0.095 * S;
  const soleLen = 0.72 * S;
  const soleCenterZ = -0.10 * S;
  const beamRearZ = -0.58 * S;
  const beamFrontZ = 0.90 * S;
  const beamRearY = 0.50 * S;
  const beamMidY = 0.59 * S;
  const beamFrontY = 0.56 * S;
  const rBeam = 0.052 * S;
  const rHandle = 0.028 * S;
  const handleSpreadX = 0.27 * S;
  const handleRearZ = -1.04 * S;
  const handleTopY = 0.92 * S;
  const leverZ = -0.08 * S;
  const leverX = -0.072 * S;
  const wheelZ = 0.68 * S;
  const rWheel = 0.185 * S;
  const wheelW = 0.068 * S;
  const hitchY = 0.56 * S;
  const yokeZ = 1.18 * S;
  const yokeHalfW = 0.64 * S;
  const rLantern = 0.056 * S;

  const L = strictLayout({
    S, soleW, soleH, soleLen, soleCenterZ,
    beamRearZ, beamFrontZ, beamRearY, beamMidY, beamFrontY,
    rBeam, rHandle, handleSpreadX, handleRearZ, handleTopY,
    leverZ, leverX, wheelZ, rWheel, wheelW, hitchY, yokeZ, yokeHalfW, rLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_plow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_plow_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_plow_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_plow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_plow_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
  });
  const matSteel = makeMat('mat_plow_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_plow_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plow_wood) matByName.mat_plow_wood.color.set(p.wood);
    if (matByName.mat_plow_dark_wood) matByName.mat_plow_dark_wood.color.set(p.darkWood);
    if (matByName.mat_plow_leather) matByName.mat_plow_leather.color.set(p.leather);
    if (matByName.mat_plow_iron) matByName.mat_plow_iron.color.set(p.iron);
    if (matByName.mat_plow_wheel_iron) matByName.mat_plow_wheel_iron.color.set(p.iron);
    if (matByName.mat_plow_steel) matByName.mat_plow_steel.color.set(p.steel);
    if (matByName.mat_plow_brass) matByName.mat_plow_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Primary Ground-Contact Landside Sole & Forged Wear Shoe
  const soleGeo = makeRoundedBox(L.soleW, L.soleH, L.soleLen, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92
  });
  const soleMesh = markNamedPart(makeMesh('plow_sole', soleGeo, matDarkWood));
  soleMesh.position.set(0, L.soleH * 0.5, L.soleCenterZ);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const wearShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.soleW + 0.016 * S, 0.032 * S, L.soleLen + 0.02 * S, 0.008 * S, 1, 2.5));
  const wearShoe = makeMesh('plow_wear_shoe', wearShoeGeo, matIron);
  wearShoe.position.set(0, 0.017 * S, L.soleCenterZ);
  animGroup.add(wearShoe);
  wearShoeGeo.dispose();

  // Landside vertical iron cheek plate (left/-X furrow wall)
  const landsidePts = [
    [-0.34 * S, 0.02 * S],
    [0.34 * S, 0.02 * S],
    [0.28 * S, 0.19 * S],
    [-0.18 * S, 0.22 * S],
    [-0.36 * S, 0.12 * S]
  ];
  const landsideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landsidePts, 0.024 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const landsideMesh = makeMesh('plow_landside_plate', landsideGeo, matIron);
  landsideMesh.position.set(-L.soleW * 0.5 - 0.006 * S, 0.02 * S, L.soleCenterZ);
  animGroup.add(landsideMesh);
  landsideGeo.dispose();

  // 2. Sculpted Forged Steel Plowshare Nose Wedge
  const sharePts = [
    [-0.08 * S, -0.02 * S],
    [0.18 * S, -0.04 * S],
    [0.06 * S, 0.30 * S],
    [-0.08 * S, 0.24 * S]
  ];
  const shareGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sharePts, 0.042 * S, 0.009 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const shareMesh = markNamedPart(makeMesh('plow_share', shareGeo, matSteel));
  shareMesh.position.set(0.03 * S, 0.036 * S, 0.24 * S);
  shareMesh.rotation.set(0.08, 0.0, -0.06);
  animGroup.add(shareMesh);
  shareGeo.dispose();

  // 3. Sweeping Curved Iron Moldboard Wing (Asymmetric +X Soil Turner)
  const mbPath = [
    [0.04 * S, 0.07 * S, 0.36 * S],
    [0.09 * S, 0.14 * S, 0.18 * S],
    [0.16 * S, 0.23 * S, 0.00 * S],
    [0.24 * S, 0.31 * S, -0.18 * S],
    [0.30 * S, 0.36 * S, -0.34 * S]
  ];
  const mbStations = [
    { t: 0.0, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.095 * S, twistDeg: -14 },
    { t: 0.28, profile: 'rect', scaleX: 0.026 * S, scaleY: 0.155 * S, twistDeg: 6 },
    { t: 0.58, profile: 'rect', scaleX: 0.026 * S, scaleY: 0.185 * S, twistDeg: 26 },
    { t: 0.82, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.175 * S, twistDeg: 40 },
    { t: 1.0, profile: 'rect', scaleX: 0.020 * S, scaleY: 0.140 * S, twistDeg: 48 }
  ];
  const moldboardGeo = bakeConvexEdgeHighlight(makeLoftSurface(mbPath, mbStations, {
    tubularSeg: 16, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  }));
  const moldboardMesh = markNamedPart(makeMesh('plow_moldboard', moldboardGeo, matSteel));
  animGroup.add(moldboardMesh);
  moldboardGeo.dispose();

  // Moldboard back brace struts connecting solidly to sole & beam
  makeStrutBetween('moldboard_brace_low', [0.02 * S, 0.08 * S, -0.22 * S], [0.22 * S, 0.26 * S, -0.20 * S], 0.016 * S, matIron, {
    embed: 0.018 * S, parent: animGroup
  });
  makeStrutBetween('moldboard_brace_top', [0.02 * S, 0.54 * S, -0.18 * S], [0.20 * S, 0.28 * S, -0.12 * S], 0.015 * S, matIron, {
    embed: 0.018 * S, parent: animGroup
  });

  // 4. Heavy Arched Timber Main Plow Beam
  const beamPts = [
    [0, L.beamRearY, L.beamRearZ],
    [0, L.beamMidY + 0.02 * S, -0.18 * S],
    [0, L.beamMidY + 0.01 * S, 0.20 * S],
    [0, L.beamFrontY + 0.01 * S, 0.58 * S],
    [0, L.beamFrontY, L.beamFrontZ]
  ];
  const beamRadii = [L.rBeam * 0.94, L.rBeam * 1.12, L.rBeam * 1.08, L.rBeam * 0.96, L.rBeam * 0.86];
  const beamGeo = makeTaperedTube(beamPts, beamRadii, 20, 12, {
    profile: 'rect', aspect: 1.24, squareness: 0.72, normalHint: [0, 1, 0]
  });
  const beamMesh = markNamedPart(makeMesh('plow_main_beam', beamGeo, matWood));
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // Heavy upright timber & iron frog standard bridging sole to main beam
  const standardGeo = makeRoundedBox(0.088 * S, 0.48 * S, 0.14 * S, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.88
  });
  const standardMesh = markNamedPart(makeMesh('plow_frog_standard', standardGeo, matDarkWood));
  standardMesh.position.set(0, 0.31 * S, -0.06 * S);
  standardMesh.rotation.x = 0.14;
  animGroup.add(standardMesh);
  standardGeo.dispose();

  // Rear diagonal brace pillar from sole rear to beam rear
  makeStrutBetween('plow_rear_pillar', [0, 0.07 * S, -0.38 * S], [0, L.beamRearY + 0.02 * S, -0.44 * S], [0.032 * S, 0.028 * S], matDarkWood, {
    embed: 0.022 * S, radialSeg: 8, parent: animGroup
  });

  // 5. Forged Iron Coulter Slicing Knife & Beam Clamp Collar
  const coulterPts = [
    [-0.025 * S, 0.26 * S],
    [0.028 * S, 0.26 * S],
    [0.024 * S, -0.12 * S],
    [-0.012 * S, -0.24 * S],
    [-0.038 * S, -0.14 * S]
  ];
  const coulterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coulterPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const coulterMesh = markNamedPart(makeMesh('plow_coulter_blade', coulterGeo, matSteel));
  coulterMesh.position.set(0.01 * S, 0.34 * S, 0.42 * S);
  coulterMesh.rotation.x = -0.18;
  animGroup.add(coulterMesh);
  coulterGeo.dispose();

  // Iron reinforcing collars along the main beam with chunky domed rivets
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeam * 2.18, L.rBeam * 2.55, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const collarZs = [-0.44 * S, -0.04 * S, 0.44 * S, 0.80 * S];
  const collarYs = [0.53 * S, 0.60 * S, 0.585 * S, 0.562 * S];
  for (let i = 0; i < collarZs.length; i++) {
    const col = makeMesh(`beam_iron_collar_${i + 1}`, collarGeo, matIron);
    col.position.set(0, collarYs[i], collarZs[i]);
    animGroup.add(col);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`beam_collar_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.rBeam * 1.12), collarYs[i] + 0.018 * S, collarZs[i]);
      animGroup.add(rv);
    }
  }
  collarGeo.dispose();

  // Brass maker's nameplate plaque on +X side of main beam + 256px canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.072 * S, 0.19 * S, 0.005 * S, 1, 2.8));
  const plaqueMesh = makeMesh('plow_maker_plaque', plaqueGeo, matBrass);
  plaqueMesh.position.set(L.rBeam * 0.96, 0.595 * S, 0.18 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plow_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3B18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF0C4';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VALLEY FORGE', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.fillText('NO. 4 PLOW', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('plow_plaque_emblem', plaqueMesh, matPlaqueDecal, [0.165 * S, 0.056 * S], {
    face: '+x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Twin Sweeping Timber Stilt Handles, Cross-Rungs & Leather Grips
  const gripCapGeo = new THREE.SphereGeometry(L.rHandle * 1.18, 10, 8);
  const ferruleGeo = new THREE.CylinderGeometry(L.rHandle * 1.24, L.rHandle * 1.24, 0.024 * S, 10);
  ferruleGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const microTilt = (rand() - 0.5) * 0.012 * S;
    const hPts = [
      [sx * 0.045 * S, 0.09 * S, -0.34 * S],
      [sx * 0.095 * S, 0.44 * S, -0.48 * S],
      [sx * (L.handleSpreadX * 0.72), 0.74 * S, -0.74 * S],
      [sx * L.handleSpreadX, L.handleTopY + microTilt, L.handleRearZ]
    ];
    const hGeo = makeTaperedTube(hPts, [L.rHandle * 1.18, L.rHandle * 1.05, L.rHandle * 0.96, L.rHandle * 0.92], 16, 10, {
      profile: 'round'
    });
    const hMesh = markNamedPart(makeMesh(`plow_handle_${tag}`, hGeo, matWood));
    animGroup.add(hMesh);
    hGeo.dispose();

    // Wrapped leather handgrip sleeve at rear handle tip
    const gripPts = [
      [sx * (L.handleSpreadX * 0.86), 0.83 * S, -0.88 * S],
      [sx * L.handleSpreadX, L.handleTopY + microTilt, L.handleRearZ]
    ];
    const gripGeo = makeTaperedTube(gripPts, L.rHandle * 1.16, 8, 10, { profile: 'round' });
    const gripMesh = makeMesh(`plow_handle_grip_${tag}`, gripGeo, matLeather);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const ferrule = makeMesh(`plow_handle_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.position.set(sx * (L.handleSpreadX * 0.86), 0.83 * S, -0.88 * S);
    ferrule.rotation.set(-0.46, sx * 0.24, 0);
    animGroup.add(ferrule);

    const cap = makeMesh(`plow_handle_cap_${tag}`, gripCapGeo, matBrass);
    cap.position.set(sx * L.handleSpreadX, L.handleTopY + microTilt, L.handleRearZ);
    animGroup.add(cap);
  }
  gripCapGeo.dispose();
  ferruleGeo.dispose();

  // Two mortised hardwood cross-rungs bracing the handles
  makeStrutBetween('handle_rung_low', [-0.14 * S, 0.56 * S, -0.58 * S], [0.14 * S, 0.56 * S, -0.58 * S], 0.022 * S, matDarkWood, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('handle_rung_high', [-0.21 * S, 0.77 * S, -0.78 * S], [0.21 * S, 0.77 * S, -0.78 * S], 0.022 * S, matDarkWood, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });

  // 7. Articulated Furrow Depth-Adjustment Lever & Ratchet Sector (hinge_mechanism)
  const sectorPts = [];
  const segArc = 8;
  for (let i = 0; i <= segArc; i++) {
    const a = -0.75 + (1.50 * i) / segArc;
    sectorPts.push([Math.sin(a) * 0.19 * S, Math.cos(a) * 0.19 * S]);
  }
  for (let i = segArc; i >= 0; i--) {
    const a = -0.75 + (1.50 * i) / segArc;
    sectorPts.push([Math.sin(a) * 0.125 * S, Math.cos(a) * 0.125 * S]);
  }
  const sectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sectorPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const sectorMesh = markNamedPart(makeMesh('depth_ratchet_sector', sectorGeo, matIron));
  sectorMesh.position.set(L.leverX + 0.016 * S, L.beamMidY, L.leverZ);
  animGroup.add(sectorMesh);
  sectorGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.beamMidY, L.leverZ], {
    role: 'depth_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: depthSetting
  }));
  const leverAngle = (depthSetting - 0.5) * 1.15;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverAngle, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.044 * S, 10);
  leverHubGeo.rotateZ(Math.PI / 2);
  const leverHub = makeMesh('depth_lever_hub', leverHubGeo, matBrass);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('depth_lever_arm', [-0.014 * S, 0, 0], [-0.024 * S, 0.34 * S, -0.04 * S], [0.015 * S, 0.012 * S], matIron, {
    embed: 0.012 * S, radialSeg: 8, parent: leverOffset
  });
  const leverGripGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.036 * S, 0.012 * S, 2, 2.4);
  const leverGrip = makeMesh('depth_lever_grip', leverGripGeo, matLeather);
  leverGrip.position.set(-0.024 * S, 0.36 * S, -0.045 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverKnob = makeMesh('depth_lever_knob', new THREE.SphereGeometry(0.022 * S, 10, 8), matBrass);
  leverKnob.position.set(-0.024 * S, 0.41 * S, -0.048 * S);
  leverOffset.add(leverKnob);

  // 8. Front Forged Iron Clevis & Draft Ring Hitch
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.115 * S, 0.11 * S, 0.016 * S, 1, 2.6));
  const clevisMesh = markNamedPart(makeMesh('hitch_clevis', clevisGeo, matIron));
  clevisMesh.position.set(0, L.hitchY, L.beamFrontZ + 0.03 * S);
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  const clevisPin = makeMesh('hitch_clevis_pin', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.155 * S, 10), matBrass);
  clevisPin.position.set(0, L.hitchY + 0.005 * S, L.beamFrontZ + 0.065 * S);
  animGroup.add(clevisPin);

  const hitchRing = makeMesh('hitch_draft_ring', new THREE.TorusGeometry(0.048 * S, 0.013 * S, 8, 16), matIron);
  hitchRing.rotation.x = Math.PI / 2;
  hitchRing.position.set(0, L.hitchY, L.beamFrontZ + 0.115 * S);
  animGroup.add(hitchRing);

  // 9. Hero Asymmetric Accessories: Left Hanging Brass Dusk Lantern + Right Leather Tool Pouch
  const hookPts = [
    [-0.04 * S, 0.60 * S, -0.34 * S],
    [-0.14 * S, 0.67 * S, -0.34 * S],
    [-0.20 * S, 0.64 * S, -0.34 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.011 * S, 10, 8, { profile: 'round' });
  const hookMesh = makeMesh('lantern_iron_hook', hookGeo, matIron);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternGroup = makeGroup('plow_dusk_lantern');
  lanternGroup.position.set(-0.20 * S, 0.54 * S, -0.34 * S);
  animGroup.add(lanternGroup);

  const lanternCapPts = [
    [0, 0.095 * S], [0.022 * S, 0.088 * S], [0.064 * S, 0.056 * S],
    [0.068 * S, 0.044 * S], [0.050 * S, 0.042 * S], [0, 0.042 * S]
  ];
  const lanternCapGeo = makeLatheProfile(lanternCapPts, 14);
  const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', lanternCapGeo, matBrass));
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBasePts = [
    [0, -0.082 * S], [0.058 * S, -0.082 * S], [0.062 * S, -0.058 * S],
    [0.048 * S, -0.048 * S], [0, -0.048 * S]
  ];
  const lanternBaseGeo = makeLatheProfile(lanternBasePts, 14);
  const lanternBase = makeMesh('lantern_base_cup', lanternBaseGeo, matBrass);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.78, 0.096 * S, 12);
  const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(0, -0.002 * S, 0);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternFlameGeo = makeLatheProfile([
    [0, -0.028 * S], [0.024 * S, -0.012 * S], [0.022 * S, 0.014 * S], [0, 0.036 * S]
  ], 10);
  const lanternFlame = makeMesh('lantern_emissive_core', lanternFlameGeo, matLanternCore, false);
  lanternFlame.position.set(0, -0.004 * S, 0);
  lanternGroup.add(lanternFlame);
  lanternFlameGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    makeStrutBetween(
      `lantern_cage_bar_${i + 1}`,
      [Math.cos(a) * L.rLantern * 0.92, -0.052 * S, Math.sin(a) * L.rLantern * 0.92],
      [Math.cos(a) * L.rLantern * 0.94, 0.048 * S, Math.sin(a) * L.rLantern * 0.94],
      0.005 * S, matIron, { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup }
    );
  }
  makeStrutBetween('lantern_bail_link', [0, 0.088 * S, 0], [0, 0.112 * S, 0], 0.008 * S, matIron, {
    embed: 0.008 * S, radialSeg: 6, parent: lanternGroup
  });

  // Right-side stitched leather tool pouch strapped to +X handle stilt
  const pouchGeo = makeRoundedBox(0.085 * S, 0.135 * S, 0.125 * S, 0.022 * S, 2, 2.3);
  const pouchMesh = markNamedPart(makeMesh('plow_tool_pouch', pouchGeo, matLeather));
  pouchMesh.position.set(0.185 * S, 0.63 * S, -0.64 * S);
  pouchMesh.rotation.set(-0.22, 0.18, -0.14);
  animGroup.add(pouchMesh);
  pouchGeo.dispose();

  const pouchBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.032 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const pouchBuckle = makeMesh('plow_pouch_buckle', pouchBuckleGeo, matBrass);
  pouchBuckle.position.set(0.228 * S, 0.635 * S, -0.64 * S);
  pouchBuckle.rotation.set(-0.22, 0.18, -0.14);
  animGroup.add(pouchBuckle);
  pouchBuckleGeo.dispose();

  // 10. Optional Structure 1: Front Furrow Depth Gauge Wheel (hasGaugeWheel)
  if (hasGaugeWheel) {
    const forkClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.135 * S, 0.082 * S, 0.012 * S, 1, 2.6));
    const forkClamp = makeMesh('gauge_wheel_clamp', forkClampGeo, matIron);
    forkClamp.position.set(0, L.beamFrontY + 0.005 * S, L.wheelZ);
    animGroup.add(forkClamp);
    forkClampGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `gauge_wheel_fork_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.048 * S, L.beamFrontY, L.wheelZ],
        [sx * (L.wheelW * 0.68), L.rWheel, L.wheelZ],
        0.016 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const wheelPivot = markNamedPart(mountPivotAtLocal('gauge_wheel_pivot', animGroup, [0, L.rWheel, L.wheelZ], {
      role: 'gauge_wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const outerPts = [];
    const innerPts = [];
    const rimSeg = 20;
    for (let i = 0; i < rimSeg; i++) {
      const a = (i * Math.PI * 2) / rimSeg;
      outerPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel]);
      innerPts.push([Math.cos(a) * (L.rWheel - 0.036 * S), Math.sin(a) * (L.rWheel - 0.036 * S)]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.wheelW, 0.008 * S, {
      axis: 'x', holes: [innerPts], bevelSegments: 1
    }));
    const rimMesh = markNamedPart(makeMesh('gauge_wheel_rim', rimGeo, matWheelIron));
    wheelPivot.add(rimMesh);
    rimGeo.dispose();

    const hubGeo = new THREE.CylinderGeometry(0.042 * S, 0.042 * S, L.wheelW + 0.032 * S, 12);
    hubGeo.rotateZ(Math.PI / 2);
    const hubMesh = makeMesh('gauge_wheel_hub', hubGeo, matBrass);
    wheelPivot.add(hubMesh);
    hubGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const rSpan = L.rWheel - 0.022 * S;
      makeStrutBetween(
        `gauge_wheel_spoke_${i + 1}`,
        [0, 0, 0],
        [0, Math.sin(a) * rSpan, Math.cos(a) * rSpan],
        0.011 * S, matWheelIron, { embed: 0.010 * S, radialSeg: 6, parent: wheelPivot }
      );
    }
  }

  // 11. Optional Structure 2: Articulated Double-Ox Timber Yoke & Bent Ash Bows (hasOxYoke)
  let yokePivot = null;
  if (hasOxYoke) {
    // Forged iron draft link bridging hitch ring to yoke swivel
    makeStrutBetween('yoke_draft_link', [0, L.hitchY, L.beamFrontZ + 0.13 * S], [0, L.hitchY, L.yokeZ], 0.015 * S, matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', animGroup, [0, L.hitchY, L.yokeZ], {
      role: 'ox_yoke_swivel',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-28, 28], z: [-15, 15] }
    }));
    const yokeOffset = makeOffsetGroup(yokePivot, 'yoke_offset', { rot: [0, 0, 0] });

    // Sculpted double-arch wooden ox yoke beam
    const yokePath = [
      [-L.yokeHalfW, 0.01 * S, 0],
      [-L.yokeHalfW * 0.56, 0.065 * S, 0],
      [-L.yokeHalfW * 0.20, 0.015 * S, 0],
      [0, 0.025 * S, 0],
      [L.yokeHalfW * 0.20, 0.015 * S, 0],
      [L.yokeHalfW * 0.56, 0.065 * S, 0],
      [L.yokeHalfW, 0.01 * S, 0]
    ];
    const yokeRadii = [0.044 * S, 0.058 * S, 0.052 * S, 0.064 * S, 0.052 * S, 0.058 * S, 0.044 * S];
    const yokeBeamGeo = makeTaperedTube(yokePath, yokeRadii, 24, 12, {
      profile: 'rect', aspect: 1.25, squareness: 0.68, normalHint: [0, 1, 0]
    });
    const yokeBeam = markNamedPart(makeMesh('ox_yoke_beam', yokeBeamGeo, matWood));
    yokeOffset.add(yokeBeam);
    yokeBeamGeo.dispose();

    // Central forged iron staple & ring under yoke
    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.125 * S, 0.014 * S, 1, 2.8));
    const stapleMesh = makeMesh('ox_yoke_center_collar', stapleGeo, matIron);
    stapleMesh.position.set(0, 0.022 * S, 0);
    yokeOffset.add(stapleMesh);
    stapleGeo.dispose();

    const bowPinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.055 * S, 8);
    const padGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.115 * S, 0.012 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cx = sx * L.yokeHalfW * 0.56;
      const bowSpan = 0.145 * S;
      const bowDrop = 0.30 * S;
      const bowPts = [
        [cx - bowSpan, 0.085 * S, 0],
        [cx - bowSpan, -bowDrop * 0.55, 0],
        [cx - bowSpan * 0.68, -bowDrop, 0],
        [cx, -bowDrop * 1.08, 0],
        [cx + bowSpan * 0.68, -bowDrop, 0],
        [cx + bowSpan, -bowDrop * 0.55, 0],
        [cx + bowSpan, 0.085 * S, 0]
      ];
      const bowGeo = makeTaperedTube(bowPts, 0.022 * S, 18, 10, { profile: 'round' });
      const bowMesh = markNamedPart(makeMesh(`ox_yoke_bow_${tag}`, bowGeo, matDarkWood));
      yokeOffset.add(bowMesh);
      bowGeo.dispose();

      // Leather neck cushion pad under each yoke arch
      const pad = makeMesh(`ox_yoke_pad_${tag}`, padGeo, matLeather);
      pad.position.set(cx, 0.008 * S, 0);
      yokeOffset.add(pad);

      // Brass bow locking keys on top of yoke beam
      for (const sidePin of [-1, 1]) {
        const pin = makeMesh(`ox_yoke_pin_${tag}_${sidePin > 0 ? 'o' : 'i'}`, bowPinGeo, matBrass);
        pin.position.set(cx + sidePin * bowSpan, 0.115 * S, 0);
        yokeOffset.add(pin);
      }

      // Decorative brass end cap on yoke tips
      const tipCap = makeMesh(`ox_yoke_tip_${tag}`, rivetGeo, matBrass);
      tipCap.scale.set(2.4, 2.4, 2.4);
      tipCap.position.set(sx * (L.yokeHalfW + 0.008 * S), 0.01 * S, 0);
      yokeOffset.add(tipCap);
    }
    bowPinGeo.dispose();
    padGeo.dispose();
  }
  rivetGeo.dispose();

  // 12. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.beamMidY + L.rBeam * 1.35, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hitchY, hasOxYoke ? L.yokeZ + 0.06 * S : L.beamFrontZ + 0.15 * S], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, 0.78 * S, -0.78 * S], [0, Math.PI, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider([soleMesh, beamMesh, moldboardMesh, standardMesh], {
    name: 'col_plow_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (yokePivot) {
    addAutoCollider(yokePivot, {
      name: 'col_ox_yoke',
      type: 'box',
      parentNode: yokePivot,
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}