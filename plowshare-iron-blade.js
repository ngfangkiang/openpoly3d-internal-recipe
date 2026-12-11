// Asset: plowshare_iron_blade | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'plowshare_iron_blade',
  name: 'Plowshare Iron Blade',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'crafting_material', 'forge_workpiece', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'farm', 'iron', 'blade', 'plowshare', 'crafting', 'forged', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Beam-coupling collar receiver for mounting onto a timber plow frame or workshop rack',
    top_stack: 'Upper collar boss for attaching inspection tags, hammers, or forge status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'tempered_steel', 'weathered_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasBeamStub: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTimberCradle: {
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
      label: 'Forged Iron Plowshare',
      values: { colorway: 'forged_iron', accentColor: '', bladeLength: 0.95, hasBeamStub: true, hasTimberCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Replacement Share',
      values: { colorway: 'tempered_steel', accentColor: '', bladeLength: 0.72, hasBeamStub: false, hasTimberCradle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Deep-Furrow Share',
      values: { colorway: 'weathered_bronze', accentColor: '', bladeLength: 1.22, hasBeamStub: true, hasTimberCradle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Forge-Heated Quench Blade',
      values: { colorway: 'forged_iron', accentColor: '#FF6B1A', bladeLength: 1.00, hasBeamStub: false, hasTimberCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Beamed Field Plowshare',
      values: { colorway: 'tempered_steel', accentColor: '#00E5FF', bladeLength: 1.10, hasBeamStub: true, hasTimberCradle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_quench_trough',
    'forged_iron_ingot_stack',
    'heavy_blacksmith_anvil',
    'wooden_plow_yoke_beam'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'tempered_steel', 'weathered_bronze'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.72, 1.22, 0.95);
  const hasBeamStub = options.hasBeamStub !== undefined ? Boolean(options.hasBeamStub) : true;
  const hasTimberCradle = options.hasTimberCradle !== undefined ? Boolean(options.hasTimberCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasBeamStub, hasTimberCradle, nightMode, scale: scaleVal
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
    forged_iron:      { iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', wood: '#9C6B3F', darkWood: '#6E4726', ember: '#FF6B1A' },
    tempered_steel:   { iron: '#525964', steel: '#D0DCE8', brass: '#C49A48', wood: '#8B5E38', darkWood: '#5A3A22', ember: '#00E5FF' },
    weathered_bronze: { iron: '#5E4B3C', steel: '#C9A86A', brass: '#E2B659', wood: '#7C5230', darkWood: '#4E3420', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const bladeL = bladeLength * S;
  const halfL = bladeL * 0.5;
  const cradleH = hasTimberCradle ? 0.115 * S : 0.0;
  const baseY = cradleH + 0.020 * S;
  const xLand = -0.155 * S;
  const landH = 0.095 * S;
  const landW = 0.036 * S;
  const frogX = xLand + 0.088 * S;
  const frogY = baseY + 0.145 * S;
  const frogZ = -bladeL * 0.14;
  const collarY = frogY + 0.088 * S;
  const collarZ = frogZ - 0.015 * S;
  const rBolt = 0.014 * S;
  const rWasher = 0.022 * S;
  const rPin = 0.016 * S;
  const rBoss = 0.038 * S;

  const L = strictLayout({
    S, bladeL, halfL, cradleH, baseY, xLand, landH, landW,
    frogX, frogY, frogZ, collarY, collarZ,
    rBolt, rWasher, rPin, rBoss, hasBeamStub, hasTimberCradle
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matIron = makeMat('mat_plow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: weatherMode
  });
  const matSteel = makeMat('mat_plow_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_plow_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_plow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherMode
  });
  const matDarkWood = makeMat('mat_plow_dark_wood', 'primary_surface', {
    color: pal.darkWood, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherMode
  });
  const matEmber = makeMat('mat_plow_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.05,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.05,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_plow_iron) matByName.mat_plow_iron.color.set(p.iron);
    if (matByName.mat_plow_steel) matByName.mat_plow_steel.color.set(p.steel);
    if (matByName.mat_plow_brass) matByName.mat_plow_brass.color.set(p.brass);
    if (matByName.mat_plow_wood) matByName.mat_plow_wood.color.set(p.wood);
    if (matByName.mat_plow_dark_wood) matByName.mat_plow_dark_wood.color.set(p.darkWood);
    if (matByName.mat_plow_ember) {
      matByName.mat_plow_ember.color.set(eHex);
      setDayEmissive(matByName.mat_plow_ember, eHex, 0.05);
      setNightEmissive(matByName.mat_plow_ember, eHex, 1.45);
    }
  });

  const makeBladeProfile = (camber, thick) => [
    [0.50, camber + thick * 0.30],
    [0.24, camber * 0.52 + thick * 0.54],
    [0.00, thick * 0.58],
    [-0.26, thick * 0.52],
    [-0.50, thick * 0.36],
    [-0.50, -thick * 0.36],
    [-0.26, -thick * 0.46],
    [0.00, -thick * 0.46],
    [0.24, camber * 0.38 - thick * 0.40],
    [0.50, camber - thick * 0.22]
  ];

  const stRear = makeBladeProfile(0.54, 0.24);
  const stMidRear = makeBladeProfile(0.42, 0.28);
  const stMidFront = makeBladeProfile(0.24, 0.32);
  const stNeck = makeBladeProfile(0.10, 0.40);
  const stTip = makeBladeProfile(0.02, 0.46);

  const bladePath = [
    [L.xLand + 0.215 * S, L.baseY + 0.175 * S, -L.halfL * 0.96],
    [L.xLand + 0.185 * S, L.baseY + 0.118 * S, -L.halfL * 0.28],
    [L.xLand + 0.125 * S, L.baseY + 0.062 * S,  L.halfL * 0.36],
    [L.xLand + 0.058 * S, L.baseY + 0.032 * S,  L.halfL * 0.80],
    [L.xLand + 0.020 * S, L.baseY + 0.022 * S,  L.halfL * 1.00]
  ];

  const bladeStations = [
    { t: 0.00, profile: stRear,     scaleX: 0.43 * S, scaleY: 0.22 * S, twistDeg: 14 },
    { t: 0.35, profile: stMidRear,  scaleX: 0.37 * S, scaleY: 0.17 * S, twistDeg: 10 },
    { t: 0.68, profile: stMidFront, scaleX: 0.25 * S, scaleY: 0.12 * S, twistDeg: 5 },
    { t: 0.90, profile: stNeck,     scaleX: 0.115 * S, scaleY: 0.075 * S, twistDeg: 2 },
    { t: 1.00, profile: stTip,      scaleX: 0.036 * S, scaleY: 0.042 * S, twistDeg: 0 }
  ];

  const shareGeo = bakeConvexEdgeHighlight(makeLoftSurface(bladePath, bladeStations, {
    tubularSeg: lodSeg(22, 14),
    radialSeg: 10,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothStep: true,
    smoothCapNormals: true
  }));
  const shareMesh = markNamedPart(makeMesh('plow_share_blade', shareGeo, matIron));
  animGroup.add(shareMesh);
  shareGeo.dispose();

  const cutPts = [
    [L.xLand + 0.024 * S, L.baseY + 0.020 * S,  L.halfL * 1.015],
    [L.xLand + 0.112 * S, L.baseY + 0.034 * S,  L.halfL * 0.78],
    [L.xLand + 0.242 * S, L.baseY + 0.082 * S,  L.halfL * 0.34],
    [L.xLand + 0.362 * S, L.baseY + 0.180 * S, -L.halfL * 0.28],
    [L.xLand + 0.422 * S, L.baseY + 0.285 * S, -L.halfL * 0.95]
  ];
  const cutEdgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    cutPts,
    [0.011 * S, 0.016 * S, 0.020 * S, 0.021 * S, 0.018 * S],
    lodSeg(18, 12), lodSeg(8, 6),
    { profile: 'blade_lock', aspect: 1.45, normalHint: [0, 1, 0] }
  ));
  const cutEdgeMesh = markNamedPart(makeMesh('plow_cutting_edge', cutEdgeGeo, matSteel));
  animGroup.add(cutEdgeMesh);
  cutEdgeGeo.dispose();

  const tipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.0, 0.042 * S], [0.064 * S, -0.028 * S], [0.042 * S, -0.072 * S], [-0.032 * S, -0.068 * S], [-0.036 * S, -0.018 * S]],
    0.042 * S, 0.009 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const tipMesh = markNamedPart(makeMesh('plow_tip_cap', tipGeo, matSteel));
  tipMesh.position.set(L.xLand + 0.038 * S, L.baseY + 0.024 * S, L.halfL * 0.92);
  animGroup.add(tipMesh);
  tipGeo.dispose();

  const landLen = L.bladeL * 0.84;
  const landGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.landW, L.landH, landLen, 0.011 * S, 2, smoothVal));
  const landMesh = markNamedPart(makeMesh('plow_landside_runner', landGeo, matIron));
  landMesh.position.set(L.xLand - 0.008 * S, L.baseY + L.landH * 0.5, -L.halfL * 0.08);
  animGroup.add(landMesh);
  landGeo.dispose();

  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.landW + 0.016 * S, L.landH * 0.54, 0.145 * S, 0.010 * S, 2, smoothVal));
  const heelMesh = markNamedPart(makeMesh('plow_heel_pad', heelGeo, matSteel));
  heelMesh.position.set(L.xLand - 0.010 * S, L.baseY + L.landH * 0.27, -L.halfL * 0.82);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  const spinePts = [
    [L.xLand + 0.032 * S, L.baseY + 0.040 * S,  L.halfL * 0.74],
    [L.xLand + 0.095 * S, L.baseY + 0.088 * S,  L.halfL * 0.20],
    [L.xLand + 0.158 * S, L.baseY + 0.155 * S, -L.halfL * 0.34],
    [L.xLand + 0.208 * S, L.baseY + 0.228 * S, -L.halfL * 0.90]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    spinePts,
    [0.016 * S, 0.022 * S, 0.024 * S, 0.018 * S],
    lodSeg(14, 10), lodSeg(8, 6),
    { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] }
  ));
  const spineMesh = markNamedPart(makeMesh('plow_spine_rib', spineGeo, matIron));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const lipPts = [
    [L.xLand + 0.345 * S, L.baseY + 0.195 * S, -L.halfL * 0.22],
    [L.xLand + 0.395 * S, L.baseY + 0.258 * S, -L.halfL * 0.60],
    [L.xLand + 0.424 * S, L.baseY + 0.302 * S, -L.halfL * 0.94]
  ];
  const lipGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    lipPts,
    [0.013 * S, 0.017 * S, 0.015 * S],
    lodSeg(10, 8), lodSeg(8, 6),
    { profile: 'round', normalHint: [0, 1, 0] }
  ));
  const lipMesh = markNamedPart(makeMesh('plow_wing_lip', lipGeo, matBrass));
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const temperPts = [
    [L.xLand + 0.056 * S, L.baseY + 0.044 * S,  L.halfL * 0.68],
    [L.xLand + 0.158 * S, L.baseY + 0.095 * S,  L.halfL * 0.22],
    [L.xLand + 0.268 * S, L.baseY + 0.172 * S, -L.halfL * 0.30],
    [L.xLand + 0.332 * S, L.baseY + 0.246 * S, -L.halfL * 0.80]
  ];
  const temperGeo = makeTaperedTube(
    temperPts,
    [0.007 * S, 0.010 * S, 0.011 * S, 0.008 * S],
    lodSeg(14, 10), lodSeg(6, 6),
    { profile: 'd_trim', aspect: 0.75, normalHint: [0, 1, 0] }
  );
  const temperMesh = markNamedPart(makeMesh('plow_temper_groove', temperGeo, matEmber, false));
  animGroup.add(temperMesh);
  temperGeo.dispose();

  const frogGeo = makeRecessedPanel(0.155 * S, 0.115 * S, 0.255 * S, 0.024 * S, 0.032 * S, 0.010 * S, { upAxis: '+y' });
  const frogMesh = markNamedPart(makeMesh('plow_mounting_frog', frogGeo, matIron));
  frogMesh.position.set(L.frogX, L.frogY, L.frogZ);
  animGroup.add(frogMesh);
  frogGeo.dispose();

  makeStrutBetween(
    'plow_gusset_front',
    [L.xLand + 0.004 * S, L.baseY + 0.068 * S, L.frogZ + 0.125 * S],
    [L.frogX - 0.015 * S, L.frogY + 0.010 * S, L.frogZ + 0.065 * S],
    [0.016 * S, 0.018 * S], matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'plow_gusset_rear',
    [L.xLand + 0.225 * S, L.baseY + 0.165 * S, -L.halfL * 0.62],
    [L.frogX + 0.035 * S, L.frogY + 0.005 * S, L.frogZ - 0.075 * S],
    [0.015 * S, 0.017 * S], matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const collarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.074 * S, 0.165 * S, 0.012 * S, 2, smoothVal));
  const collarBase = markNamedPart(makeMesh('plow_coupling_collar', collarBaseGeo, matSteel));
  collarBase.position.set(L.frogX, L.collarY, L.collarZ);
  animGroup.add(collarBase);
  collarBaseGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.135 * S, 0.008 * S, 1, 3.0));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`plow_collar_lug_${sideTag}`, lugGeo, matIron);
    lug.position.set(L.frogX + sx * 0.066 * S, L.collarY + 0.022 * S, L.collarZ);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.185 * S, lodSeg(10, 8));
  pinGeo.rotateZ(Math.PI * 0.5);
  const pinMesh = markNamedPart(makeMesh('plow_collar_pin', pinGeo, matBrass));
  pinMesh.position.set(L.frogX, L.collarY + 0.026 * S, L.collarZ + 0.032 * S);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const bossGeo = new THREE.CylinderGeometry(L.rBoss, L.rBoss * 1.06, 0.022 * S, lodSeg(14, 10));
  bossGeo.rotateZ(Math.PI * 0.5);
  const bossMesh = markNamedPart(makeMesh('plow_maker_boss', bossGeo, matBrass));
  bossMesh.position.set(L.xLand - L.landW * 0.5 - 0.006 * S, L.baseY + L.landH * 0.54, L.frogZ + 0.02 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('plow_ember_core', coreGeo, matEmber, false));
  coreMesh.position.set(L.frogX, L.collarY + 0.042 * S, L.collarZ + 0.062 * S);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const boltHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBolt * 2.0, L.rBolt * 1.3, L.rBolt * 2.0, 0.004 * S, 1, 3.0));
  const washerGeo = new THREE.CylinderGeometry(L.rWasher, L.rWasher, 0.008 * S, lodSeg(10, 8));
  const boltCoords = [
    [L.xLand - L.landW * 0.5 - 0.004 * S, L.baseY + L.landH * 0.54,  L.halfL * 0.24,  Math.PI * 0.5],
    [L.xLand - L.landW * 0.5 - 0.004 * S, L.baseY + L.landH * 0.54, -L.halfL * 0.52,  Math.PI * 0.5],
    [L.frogX - 0.044 * S,                 L.frogY + 0.056 * S,       L.frogZ + 0.088 * S, 0.0],
    [L.frogX + 0.044 * S,                 L.frogY + 0.056 * S,       L.frogZ - 0.088 * S, 0.0]
  ];
  for (const [idx, [bx, by, bz, rz]] of boltCoords.entries()) {
    const wMesh = makeMesh(`plow_washer_${idx + 1}`, washerGeo, matBrass);
    wMesh.position.set(bx, by, bz);
    wMesh.rotation.z = rz;
    animGroup.add(wMesh);

    const bMesh = makeMesh(`plow_bolt_${idx + 1}`, boltHeadGeo, matSteel);
    bMesh.position.set(bx + (rz > 0 ? -0.008 * S : 0), by + (rz > 0 ? 0 : 0.008 * S), bz);
    bMesh.rotation.z = rz;
    bMesh.rotation.y = (idx % 2) * 0.35;
    animGroup.add(bMesh);
  }
  boltHeadGeo.dispose();
  washerGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_plow_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C068';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('SHARE NO. 04', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.30 });

  mountSurfaceDecal('plow_foundry_stamp', landMesh, matFoundryDecal, [0.18 * S, 0.068 * S], {
    face: '-x',
    offsetUV: [0.06 * S, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSealDecal = makeCanvasDecal('mat_plow_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#8F6A28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2CF78';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 56px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('F4', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.45 });

  mountSurfaceDecal('plow_maker_seal', bossMesh, matSealDecal, [L.rBoss * 1.72, L.rBoss * 1.72], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasBeamStub) {
    const beamLen = 0.42 * S;
    const beamGeo = makeRoundedBox(0.098 * S, 0.088 * S, beamLen, 0.014 * S, 2, smoothVal);
    const beamMesh = markNamedPart(makeMesh('plow_beam_stub', beamGeo, matWood));
    beamMesh.position.set(L.frogX, L.collarY + 0.048 * S, L.collarZ - beamLen * 0.34);
    beamMesh.rotation.x = -0.18;
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.114 * S, 0.104 * S, 0.032 * S, 0.008 * S, 1, 3.0));
    const crossBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.132 * S, 8);
    crossBoltGeo.rotateZ(Math.PI * 0.5);

    for (const [sIdx, szOff] of [[1, -0.06 * S], [2, -0.22 * S]]) {
      const strap = makeMesh(`plow_beam_strap_${sIdx}`, strapGeo, matIron);
      strap.position.set(L.frogX, L.collarY + 0.048 * S + (-szOff * 0.175), L.collarZ + szOff);
      strap.rotation.x = -0.18;
      animGroup.add(strap);

      const cBolt = makeMesh(`plow_beam_bolt_${sIdx}`, crossBoltGeo, matBrass);
      cBolt.position.set(L.frogX, L.collarY + 0.048 * S + (-szOff * 0.175), L.collarZ + szOff);
      animGroup.add(cBolt);
    }
    strapGeo.dispose();
    crossBoltGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.094 * S, 0.018 * S, 0.007 * S, 1, 3.0));
    const endCap = makeMesh('plow_beam_endcap', endCapGeo, matSteel);
    endCap.position.set(L.frogX, L.collarY + 0.048 * S + 0.062 * S, L.collarZ - beamLen * 0.84);
    endCap.rotation.x = -0.18;
    animGroup.add(endCap);
    endCapGeo.dispose();
  }

  if (L.hasTimberCradle) {
    const sleepL = L.bladeL * 0.72;
    const sleepH = 0.052 * S;
    const sleepGeo = makeRoundedBox(0.095 * S, sleepH, sleepL, 0.010 * S, 2, smoothVal);
    for (const [sideTag, sx] of [['l', 0.165 * S], ['r', -0.165 * S]]) {
      const sleeper = markNamedPart(makeMesh(`cradle_sleeper_${sideTag}`, sleepGeo, matDarkWood));
      sleeper.position.set(sx, sleepH * 0.5, -L.halfL * 0.06);
      animGroup.add(sleeper);
    }
    sleepGeo.dispose();

    const chockFGeo = makeRoundedBox(0.42 * S, 0.088 * S, 0.082 * S, 0.010 * S, 2, smoothVal);
    const chockF = markNamedPart(makeMesh('cradle_chock_f', chockFGeo, matWood));
    chockF.position.set(0.0, sleepH + 0.036 * S, L.halfL * 0.34);
    animGroup.add(chockF);
    chockFGeo.dispose();

    const chockBGeo = makeRoundedBox(0.46 * S, 0.105 * S, 0.088 * S, 0.010 * S, 2, smoothVal);
    const chockB = markNamedPart(makeMesh('cradle_chock_b', chockBGeo, matWood));
    chockB.position.set(0.02 * S, sleepH + 0.046 * S, -L.halfL * 0.44);
    animGroup.add(chockB);
    chockBGeo.dispose();

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.038 * S, 0.096 * S, 0.007 * S, 1, 3.0));
    for (const [shTag, shZ] of [['f', L.halfL * 0.34], ['b', -L.halfL * 0.44]]) {
      const shoe = makeMesh(`cradle_shoe_${shTag}`, shoeGeo, matIron);
      shoe.position.set(L.xLand, sleepH + 0.068 * S, shZ);
      animGroup.add(shoe);
    }
    shoeGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0.0], [0.036 * S, 0.0], [0.022 * S, 0.044 * S], [-0.028 * S, 0.018 * S]],
      0.064 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const [wIdx, wx, wz] of [[1, 0.14 * S, L.halfL * 0.34], [2, 0.18 * S, -L.halfL * 0.44]]) {
      const wedge = makeMesh(`cradle_wedge_${wIdx}`, wedgeGeo, matDarkWood);
      wedge.position.set(wx, sleepH + 0.068 * S, wz);
      wedge.rotation.y = (rand() - 0.5) * 0.09;
      animGroup.add(wedge);
    }
    wedgeGeo.dispose();
  }

  addSocket('slot_1', animGroup, [L.frogX, L.collarY + 0.032 * S, L.collarZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.frogX, L.collarY + (L.hasBeamStub ? 0.115 * S : 0.055 * S), L.collarZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_plowshare_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}