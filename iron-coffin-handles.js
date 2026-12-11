// Asset: iron_coffin_handles | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic forged iron coffin handles on beveled crypt oak rail with articulated swinging bails,
// optional heraldic crest & draped iron security chain (hinge_mechanism / wall-back).

export const meta = {
  id: 'iron_coffin_handles',
  name: 'Iron Coffin Handles',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'hinged_pull_handle', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crypt', 'gothic', 'coffin', 'iron', 'handle', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting plane flush against coffin side wall or crypt door',
    slot_1: 'Left swinging bail grip center for hanging lanterns, chains, or status VFX',
    slot_2: 'Right swinging bail grip center for hanging lanterns, chains, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wrought_iron',
      options: ['wrought_iron', 'oxidized_bronze', 'gilded_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    ornamentTier: {
      type: 'select',
      group: 'structure',
      default: 'chained_crest',
      options: ['plain', 'crest', 'chained_crest']
    },
    liftAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wrought Iron Chained Pair',
      values: { colorway: 'wrought_iron', accentColor: '', railWidth: 0.78, ornamentTier: 'chained_crest', liftAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Utility Handles',
      values: { colorway: 'wrought_iron', accentColor: '', railWidth: 0.62, ornamentTier: 'plain', liftAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Sarcophagus Pulls',
      values: { colorway: 'gilded_crypt', accentColor: '', railWidth: 0.98, ornamentTier: 'chained_crest', liftAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spectral Seal Crypt Handles',
      values: { colorway: 'oxidized_bronze', accentColor: '#00E5FF', railWidth: 0.82, ornamentTier: 'crest', liftAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Raised Bare Pulls',
      values: { colorway: 'gilded_crypt', accentColor: '#FF9E2C', railWidth: 0.90, ornamentTier: 'plain', liftAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_oak_coffin',
    'wrought_iron_crypt_gate',
    'crypt_wall_sconce',
    'iron_padlock_and_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wrought_iron', 'oxidized_bronze', 'gilded_crypt'], 'wrought_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railWidth = clamp(options.railWidth, 0.62, 0.98, 0.78);
  const ornamentTier = pick(options.ornamentTier, ['plain', 'crest', 'chained_crest'], 'chained_crest');
  const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, railWidth, ornamentTier, liftAmount, nightMode, scale: scaleVal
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
    wrought_iron:    { wood: '#4A3628', iron: '#343A42', trim: '#8F9AA6', brass: '#C49A48', gem: '#FF3B6B' },
    oxidized_bronze: { wood: '#3D342E', iron: '#3A4A46', trim: '#6B8F83', brass: '#B6894A', gem: '#00E5FF' },
    gilded_crypt:    { wood: '#3A241E', iron: '#2C3038', trim: '#D8A648', brass: '#E8BD5A', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.wrought_iron;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const hasCrest = ornamentTier === 'crest' || ornamentTier === 'chained_crest';
  const hasChain = ornamentTier === 'chained_crest';

  const railW = railWidth * S;
  const railH = 0.25 * S;
  const railD = 0.044 * S;
  const centerY = 0.19 * S;
  const railFrontZ = railD;

  const handleSpanX = Math.max(0.28 * S, railW * 0.56);
  const plateW = 0.21 * S;
  const plateH = 0.23 * S;
  const plateD = 0.020 * S;
  const plateFrontZ = railFrontZ + plateD;

  const lugHalfSpanX = 0.068 * S;
  const lugW = 0.026 * S;
  const lugH = 0.046 * S;
  const lugD = 0.048 * S;
  const hingeY = centerY + 0.036 * S;
  const hingeZ = plateFrontZ + 0.026 * S;

  const bailSpanHalfX = lugHalfSpanX + 0.018 * S;
  const bailDrop = 0.125 * S;
  const bailForwardZ = 0.024 * S;
  const rBail = 0.0135 * S;
  const rGrip = 0.020 * S;
  const rAxle = 0.011 * S;
  const rRivet = 0.0105 * S;
  const rMedallion = 0.056 * S;
  const rChainRing = 0.019 * S;
  const rChainTube = 0.0052 * S;
  const rBolt = 0.015 * S;

  const L = strictLayout({
    S, hasCrest, hasChain,
    railW, railH, railD, centerY, railFrontZ,
    handleSpanX, plateW, plateH, plateD, plateFrontZ,
    lugHalfSpanX, lugW, lugH, lugD, hingeY, hingeZ,
    bailSpanHalfX, bailDrop, bailForwardZ,
    rBail, rGrip, rAxle, rRivet, rMedallion, rChainRing, rChainTube, rBolt
  });

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_gothic_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_crypt_seal_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wrought_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
    if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
    if (matByName.mat_crypt_seal_gem) {
      matByName.mat_crypt_seal_gem.color.set(gHex);
      setDayEmissive(matByName.mat_crypt_seal_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_crypt_seal_gem, gHex, 1.45);
    }
  });

  // 1. Primary Coffin-Side Mounting Rail & Moldings
  const railGeo = makeRoundedBox(L.railW, L.railH, L.railD, 0.011 * S, 2, 2.4, 0.97);
  const railMesh = markNamedPart(makeMesh('coffin_mount_rail', railGeo, matWood));
  railMesh.position.set(0, L.centerY, L.railD * 0.5);
  animGroup.add(railMesh);
  railGeo.dispose();

  const moldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW - 0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, 1, 2.5));
  for (const [mTag, sy] of [['top', 1], ['bot', -1]]) {
    const molding = makeMesh(`rail_molding_${mTag}`, moldingGeo, matIron);
    molding.position.set(0, L.centerY + sy * (L.railH * 0.5 - 0.018 * S), L.railFrontZ + 0.003 * S);
    animGroup.add(molding);
  }
  moldingGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.022 * S, -L.railH * 0.48],
      [0.016 * S, -L.railH * 0.42],
      [0.028 * S, 0],
      [0.016 * S, L.railH * 0.42],
      [-0.022 * S, L.railH * 0.48]
    ],
    L.railD + 0.012 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`rail_endcap_${eTag}`, endCapGeo, matIron);
    cap.position.set(sx * (L.railW * 0.5 + 0.006 * S), L.centerY, L.railD * 0.5 + 0.002 * S);
    if (sx < 0) cap.rotation.y = Math.PI;
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Rear carriage bolts & washers for back_34 engineering polish
  const washerGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.45, 0], [L.rBolt * 1.45, 0.006 * S], [L.rBolt * 0.9, 0.008 * S], [0, 0.008 * S]
  ], 12);
  washerGeo.rotateX(-Math.PI * 0.5);
  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6)));
  nutGeo.rotateX(Math.PI * 0.5);

  for (const [bTag, bx] of [['l', L.handleSpanX * 0.5], ['r', -L.handleSpanX * 0.5]]) {
    for (const [vTag, by] of [['t', L.centerY + 0.058 * S], ['b', L.centerY - 0.058 * S]]) {
      const washer = makeMesh(`rear_washer_${bTag}_${vTag}`, washerGeo, matTrim);
      washer.position.set(bx, by, 0.002 * S);
      animGroup.add(washer);

      const nut = makeMesh(`rear_bolt_${bTag}_${vTag}`, nutGeo, matIron);
      nut.position.set(bx, by, -0.003 * S);
      animGroup.add(nut);
    }
  }
  washerGeo.dispose();
  nutGeo.dispose();

  // 2. Shared Escutcheon, Lug, Axle & Bail Geometries
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, L.plateH * 0.54],
      [L.plateW * 0.28, L.plateH * 0.36],
      [L.plateW * 0.52, L.plateH * 0.22],
      [L.plateW * 0.44, 0],
      [L.plateW * 0.48, -L.plateH * 0.26],
      [L.plateW * 0.22, -L.plateH * 0.42],
      [0, -L.plateH * 0.56],
      [-L.plateW * 0.22, -L.plateH * 0.42],
      [-L.plateW * 0.48, -L.plateH * 0.26],
      [-L.plateW * 0.44, 0],
      [-L.plateW * 0.52, L.plateH * 0.22],
      [-L.plateW * 0.28, L.plateH * 0.36]
    ],
    L.plateD, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));

  const strikeBossGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.028 * S, 0.007 * S], [0.019 * S, 0.015 * S], [0.010 * S, 0.019 * S], [0, 0.020 * S]
  ], 14);
  strikeBossGeo.rotateX(Math.PI * 0.5);

  const rivetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rRivet, 0)));
  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lugW, L.lugH, L.lugD, 0.007 * S, 1, 2.6));
  const axleGeo = makeLatheProfile([
    [0, -L.lugHalfSpanX - 0.026 * S],
    [L.rAxle * 1.4, -L.lugHalfSpanX - 0.026 * S],
    [L.rAxle * 1.4, -L.lugHalfSpanX - 0.014 * S],
    [L.rAxle, -L.lugHalfSpanX - 0.012 * S],
    [L.rAxle, L.lugHalfSpanX + 0.012 * S],
    [L.rAxle * 1.4, L.lugHalfSpanX + 0.014 * S],
    [L.rAxle * 1.4, L.lugHalfSpanX + 0.026 * S],
    [0, L.lugHalfSpanX + 0.026 * S]
  ], 12);
  axleGeo.rotateZ(-Math.PI * 0.5);

  const bailPts = [
    [-L.lugHalfSpanX + 0.006 * S, 0, 0],
    [-L.bailSpanHalfX, -0.010 * S, L.bailForwardZ * 0.45],
    [-L.bailSpanHalfX * 1.04, -L.bailDrop * 0.54, L.bailForwardZ * 0.85],
    [-L.bailSpanHalfX * 0.72, -L.bailDrop, L.bailForwardZ],
    [0, -L.bailDrop - 0.008 * S, L.bailForwardZ * 1.04],
    [L.bailSpanHalfX * 0.72, -L.bailDrop, L.bailForwardZ],
    [L.bailSpanHalfX * 1.04, -L.bailDrop * 0.54, L.bailForwardZ * 0.85],
    [L.bailSpanHalfX, -0.010 * S, L.bailForwardZ * 0.45],
    [L.lugHalfSpanX - 0.006 * S, 0, 0]
  ];
  const bailRadii = [
    L.rBail * 0.92, L.rBail * 1.05, L.rBail * 0.95, L.rBail * 1.02,
    L.rBail * 1.12, L.rBail * 1.02, L.rBail * 0.95, L.rBail * 1.05, L.rBail * 0.92
  ];
  const bailTubeGeo = makeTaperedTube(bailPts, bailRadii, 24, 10, { profile: 'round', capEnds: true });

  const gripHalfW = L.bailSpanHalfX * 0.62;
  const gripSleeveGeo = makeLatheProfile([
    [0, -gripHalfW],
    [L.rGrip * 0.86, -gripHalfW],
    [L.rGrip * 1.12, -gripHalfW * 0.82],
    [L.rGrip * 0.92, -gripHalfW * 0.64],
    [L.rGrip * 1.08, -gripHalfW * 0.25],
    [L.rGrip * 1.24, 0],
    [L.rGrip * 1.08, gripHalfW * 0.25],
    [L.rGrip * 0.92, gripHalfW * 0.64],
    [L.rGrip * 1.12, gripHalfW * 0.82],
    [L.rGrip * 0.86, gripHalfW],
    [0, gripHalfW]
  ], 14);
  gripSleeveGeo.rotateZ(-Math.PI * 0.5);

  const dropFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.018 * S], [0.016 * S, 0], [0, -0.032 * S], [-0.016 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));

  const collarGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rBail * 1.38, -0.012 * S], [L.rBail * 1.52, 0], [L.rBail * 1.38, 0.012 * S], [0, 0.012 * S]
  ], 10);

  // 3. Build Left & Right Escutcheons + Articulated Swinging Bail Handles
  const handleConfigs = [
    { tag: 'l', hx: L.handleSpanX * 0.5, pivotName: 'lever_pivot', offsetName: 'lever_offset', slotName: 'slot_1' },
    { tag: 'r', hx: -L.handleSpanX * 0.5, pivotName: 'handle_r_pivot', offsetName: 'handle_r_offset', slotName: 'slot_2' }
  ];

  for (const cfg of handleConfigs) {
    const esc = markNamedPart(makeMesh(`escutcheon_${cfg.tag}`, escutcheonGeo, matIron));
    esc.position.set(cfg.hx, L.centerY, L.railFrontZ + L.plateD * 0.5 - 0.003 * S);
    animGroup.add(esc);

    const boss = makeMesh(`strike_boss_${cfg.tag}`, strikeBossGeo, matTrim);
    boss.position.set(cfg.hx, L.centerY - 0.068 * S, L.plateFrontZ - 0.004 * S);
    animGroup.add(boss);

    const crownGem = makeMesh(`crown_rune_${cfg.tag}`, crownGemGeo, matGem, false);
    crownGem.position.set(cfg.hx, L.centerY + L.plateH * 0.38, L.plateFrontZ + 0.002 * S);
    animGroup.add(crownGem);

    for (const [rIdx, rx, ry] of [
      [1, L.plateW * 0.34, L.plateH * 0.16],
      [2, -L.plateW * 0.34, L.plateH * 0.16],
      [3, L.plateW * 0.32, -L.plateH * 0.24],
      [4, -L.plateW * 0.32, -L.plateH * 0.24]
    ]) {
      const riv = makeMesh(`escutcheon_rivet_${cfg.tag}_${rIdx}`, rivetGeo, matBrass);
      riv.position.set(cfg.hx + rx, L.centerY + ry, L.plateFrontZ + 0.001 * S);
      animGroup.add(riv);
    }

    for (const [lTag, sx] of [['out', 1], ['in', -1]]) {
      const lug = makeMesh(`hinge_lug_${cfg.tag}_${lTag}`, lugGeo, matTrim);
      lug.position.set(cfg.hx + sx * L.lugHalfSpanX, L.hingeY, L.plateFrontZ + L.lugD * 0.38);
      animGroup.add(lug);
    }

    const axle = makeMesh(`hinge_axle_${cfg.tag}`, axleGeo, matBrass);
    axle.position.set(cfg.hx, L.hingeY, L.hingeZ);
    animGroup.add(axle);

    const bailPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.hx, L.hingeY, L.hingeZ], {
      role: 'handle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] },
      defaultOpenRatio: liftAmount
    }));
    const bailOffset = makeOffsetGroup(bailPivot, cfg.offsetName, { rot: [-liftAmount * 1.48, 0, 0] });

    const bailMesh = markNamedPart(makeMesh(`coffin_bail_${cfg.tag}`, bailTubeGeo, matIron));
    bailOffset.add(bailMesh);

    const gripMesh = markNamedPart(makeMesh(`coffin_grip_${cfg.tag}`, gripSleeveGeo, matTrim));
    gripMesh.position.set(0, -L.bailDrop - 0.006 * S, L.bailForwardZ * 1.02);
    bailOffset.add(gripMesh);

    const dropMesh = makeMesh(`bail_drop_finial_${cfg.tag}`, dropFinialGeo, matBrass);
    dropMesh.position.set(0, -L.bailDrop - 0.026 * S, L.bailForwardZ * 1.02);
    bailOffset.add(dropMesh);

    for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
      const collar = makeMesh(`bail_collar_${cfg.tag}_${cTag}`, collarGeo, matBrass);
      collar.position.set(sx * L.bailSpanHalfX * 1.01, -L.bailDrop * 0.42, L.bailForwardZ * 0.78);
      collar.rotation.z = sx * 0.14;
      bailOffset.add(collar);
    }

    addSocket(cfg.slotName, bailOffset, [0, -L.bailDrop - 0.006 * S, L.bailForwardZ * 1.02], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  escutcheonGeo.dispose();
  strikeBossGeo.dispose();
  rivetGeo.dispose();
  crownGemGeo.dispose();
  lugGeo.dispose();
  axleGeo.dispose();
  bailTubeGeo.dispose();
  gripSleeveGeo.dispose();
  dropFinialGeo.dispose();
  collarGeo.dispose();

  // 4. Center Gothic Bridge Bar & Optional Heraldic Crest
  const bridgeBarW = Math.max(0.10 * S, L.handleSpanX - L.plateW * 0.72);
  const bridgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeBarW, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const bridgeBar = markNamedPart(makeMesh('center_tie_bar', bridgeBarGeo, matIron));
  bridgeBar.position.set(0, L.centerY, L.railFrontZ + 0.005 * S);
  animGroup.add(bridgeBar);
  bridgeBarGeo.dispose();

  if (L.hasCrest) {
    const crestPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0.115 * S],
        [0.036 * S, 0.072 * S],
        [0.078 * S, 0.044 * S],
        [0.068 * S, -0.044 * S],
        [0.034 * S, -0.078 * S],
        [0, -0.108 * S],
        [-0.034 * S, -0.078 * S],
        [-0.068 * S, -0.044 * S],
        [-0.078 * S, 0.044 * S],
        [-0.036 * S, 0.072 * S]
      ],
      0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ));
    const crestPlate = markNamedPart(makeMesh('gothic_center_crest', crestPlateGeo, matIron));
    crestPlate.position.set(0, L.centerY + 0.004 * S, L.railFrontZ + 0.010 * S);
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const medallionGeo = makeLatheProfile([
      [0, 0],
      [L.rMedallion, 0],
      [L.rMedallion, 0.010 * S],
      [L.rMedallion * 0.88, 0.015 * S],
      [0, 0.015 * S]
    ], 20);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallion = markNamedPart(makeMesh('crest_medallion', medallionGeo, matBrass));
    medallion.position.set(0, L.centerY + 0.004 * S, L.railFrontZ + 0.020 * S);
    animGroup.add(medallion);
    medallionGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#252830';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D8A648';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#9AA6B4';
      ctx2d.lineWidth = 5;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#E8BD5A';
      ctx2d.font = 'bold 30px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('XIII', cx, cy + 44, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });

    mountSurfaceDecal('crest_medallion_decal', medallion, matCrestDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const centerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const centerGem = markNamedPart(makeMesh('crest_seal_gem', centerGemGeo, matGem, false));
    centerGem.position.set(0, L.centerY + 0.012 * S, L.railFrontZ + 0.042 * S);
    animGroup.add(centerGem);
    centerGemGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.056 * S], [0.018 * S, 0.014 * S], [0.008 * S, -0.010 * S], [-0.008 * S, -0.010 * S], [-0.018 * S, 0.014 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const spire = makeMesh('crest_fleur_spire', spireGeo, matTrim);
    spire.position.set(0, L.centerY + 0.125 * S, L.railFrontZ + 0.012 * S);
    animGroup.add(spire);
    spireGeo.dispose();
  }

  // 5. Optional Draped Iron Security Chain (Catenary Interlocking Links)
  if (L.hasChain) {
    const anchorRingGeo = new THREE.TorusGeometry(L.rChainRing * 0.92, L.rChainTube * 1.1, 8, 14);
    const linkGeo = new THREE.TorusGeometry(L.rChainRing, L.rChainTube, 7, 12);
    const anchorX = L.handleSpanX * 0.5;
    const anchorY = L.centerY - L.plateH * 0.44;
    const anchorZ = L.plateFrontZ + 0.008 * S;

    for (const [aTag, sx] of [['l', 1], ['r', -1]]) {
      const aRing = makeMesh(`chain_anchor_${aTag}`, anchorRingGeo, matBrass);
      aRing.position.set(sx * anchorX, anchorY, anchorZ);
      aRing.rotation.y = Math.PI * 0.5;
      animGroup.add(aRing);
    }

    const linkCount = 13;
    const sagY = 0.072 * S;
    for (let i = 0; i < linkCount; i++) {
      const t = (i + 0.5) / linkCount;
      const u = (t - 0.5) * 2.0;
      const lx = -u * (anchorX - 0.014 * S);
      const ly = anchorY - sagY * (1.0 - u * u) - 0.006 * S;
      const lz = anchorZ + 0.010 * S + 0.008 * S * (1.0 - u * u);
      const slopeAng = Math.atan2(2.0 * sagY * u, anchorX);
      const link = makeMesh(`security_chain_link_${i + 1}`, linkGeo, matIron);
      link.position.set(lx, ly, lz);
      link.rotation.set(i % 2 === 0 ? 0.18 : Math.PI * 0.48, 0, slopeAng);
      animGroup.add(link);
    }

    const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.020 * S, 0.006 * S, 1, 2.5));
    const charm = markNamedPart(makeMesh('chain_center_padlock', charmGeo, matBrass));
    charm.position.set(0, anchorY - sagY - 0.028 * S, anchorZ + 0.020 * S);
    animGroup.add(charm);

    anchorRingGeo.dispose();
    linkGeo.dispose();
    charmGeo.dispose();
  }

  // 6. Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, L.centerY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_coffin_handles_body',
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