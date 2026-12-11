// Asset: halloween_lamp_post | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'halloween_lamp_post',
  name: 'Halloween Lamp Post',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['halloween', 'lamp', 'lantern', 'pumpkin', 'holiday', 'spooky', 'street_lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top spire finial perch for a raven, bat, or small holiday prop',
    slot_1: 'Front cobblestone plinth ledge for placing a mini pumpkin or candy bucket',
    slot_2: 'Primary lantern core anchor for firefly, ember, or spooky wisp VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pumpkin_iron',
      options: ['pumpkin_iron', 'phantom_brass', 'witching_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.9,
      min: 2.4,
      max: 3.8,
      step: 0.1
    },
    armCount: {
      type: 'integer',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasBasePumpkins: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pumpkin Iron Lamp Post',
      values: { colorway: 'pumpkin_iron', accentColor: '', postHeight: 2.9, armCount: 1, hasBasePumpkins: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lane Lantern',
      values: { colorway: 'phantom_brass', accentColor: '', postHeight: 2.4, armCount: 1, hasBasePumpkins: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Twin-Arm Promenade Lamp',
      values: { colorway: 'pumpkin_iron', accentColor: '', postHeight: 3.6, armCount: 2, hasBasePumpkins: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Witching Hour Glow',
      values: { colorway: 'witching_violet', accentColor: '#FF9E2C', postHeight: 3.0, armCount: 1, hasBasePumpkins: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Phantom Streetlamp',
      values: { colorway: 'phantom_brass', accentColor: '#00E5FF', postHeight: 3.2, armCount: 2, hasBasePumpkins: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern',
    'wrought_iron_graveyard_fence',
    'spooky_wooden_signpost',
    'halloween_candy_cauldron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pumpkin_iron', 'phantom_brass', 'witching_violet'], 'pumpkin_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 3.8, 2.9);
  const armCount = clampInt(options.armCount, 1, 2, 1);
  const hasBasePumpkins = options.hasBasePumpkins !== undefined ? Boolean(options.hasBasePumpkins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, armCount, hasBasePumpkins, nightMode, scale: scaleVal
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
    pumpkin_iron:    { iron: '#343A44', brass: '#D4A24C', stone: '#767E8A', wood: '#7D512D', pumpkin: '#E86F24', vine: '#3B6E42', glass: '#FFD59E', glow: '#FF9E2C' },
    phantom_brass:   { iron: '#3B424D', brass: '#C9B178', stone: '#68737E', wood: '#5E4B3B', pumpkin: '#D9822B', vine: '#2F5E52', glass: '#9CEBFF', glow: '#00E5FF' },
    witching_violet: { iron: '#2C2838', brass: '#CFA05A', stone: '#625D70', wood: '#593B32', pumpkin: '#DF6420', vine: '#4A5E3A', glass: '#F2A6FF', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pumpkin_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH = 0.24 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.23 * S;
  const rPostBase = 0.088 * S;
  const rPostTop = 0.044 * S;
  const finialH = 0.30 * S;
  const armBaseY = postH * 0.84;
  const armPeakY = postH + 0.16 * S;
  const armHookY = postH - 0.04 * S;
  const armReach = 0.56 * S;
  const rLantern = 0.16 * S;
  const lanternBodyH = 0.28 * S;
  const lanternCapH = 0.14 * S;
  const lanternDropH = 0.10 * S;
  const chainLen = 0.12 * S;
  const signY = postH * 0.56;
  const signW = 0.54 * S;
  const signH = 0.17 * S;
  const signD = 0.036 * S;
  const rHeroPumpkin = 0.175 * S;
  const rMiniPumpkin = 0.115 * S;

  const L = strictLayout({
    S, postH, plinthH, rPlinthBot, rPlinthTop, rPostBase, rPostTop, finialH,
    armBaseY, armPeakY, armHookY, armReach,
    rLantern, lanternBodyH, lanternCapH, lanternDropH, chainLen,
    signY, signW, signH, signD, rHeroPumpkin, rMiniPumpkin,
    armCount, hasBasePumpkins
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matPumpkin = makeMat('mat_lamp_pumpkin', 'organic_skin', {
    color: pal.pumpkin,
    roughness: 0.44,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matVine = makeMat('mat_lamp_vine', 'cloth_accent', {
    color: pal.vine,
    roughness: 0.72,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_signboard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2E1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E86F24';
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.52, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A180D';
    ctx2d.beginPath();
    ctx2d.moveTo(36, h * 0.44); ctx2d.lineTo(42, h * 0.44); ctx2d.lineTo(39, h * 0.36); ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(50, h * 0.44); ctx2d.lineTo(56, h * 0.44); ctx2d.lineTo(53, h * 0.36); ctx2d.fill();
    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPOOKY LN', 82, h * 0.52, w - 102);
  }, {
    width: 256,
    height: 128,
    roughness: 0.68,
    metalness: 0.04,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFB347',
    nightEmissiveIntensity: 0.16
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pumpkin_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_pumpkin) matByName.mat_lamp_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_lamp_vine) matByName.mat_lamp_vine.color.set(p.vine);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.45);
    }
    if (matByName.mat_signboard_decal) {
      setDayEmissive(matByName.mat_signboard_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_signboard_decal, gHex, 0.16);
    }
  });

  // 1. Primary: Stepped Octagonal Cobblestone Plinth & Forged Iron Pedestal
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.96, L.plinthH * 0.44],
    [L.rPlinthBot * 0.84, L.plinthH * 0.48],
    [L.rPlinthTop * 1.06, L.plinthH * 0.54],
    [L.rPlinthTop, L.plinthH * 0.92],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rPlinthTop * 0.82, L.plinthH - 0.015 * S],
    [L.rPlinthTop * 0.78, L.plinthH + 0.06 * S],
    [L.rPostBase * 1.62, L.plinthH + 0.12 * S],
    [L.rPostBase * 1.38, L.plinthH + 0.30 * S],
    [L.rPostBase * 1.54, L.plinthH + 0.34 * S],
    [L.rPostBase * 1.05, L.plinthH + 0.40 * S],
    [0, L.plinthH + 0.40 * S]
  ], 10));
  const pedestalMesh = markNamedPart(makeMesh('lamp_iron_pedestal', pedestalGeo, matIron));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  // Slightly gnarled wrought-iron column (subtle Halloween organic bend)
  const postPts = [
    [0, L.plinthH + 0.34 * S, 0],
    [0.014 * S, L.postH * 0.38, -0.010 * S],
    [-0.012 * S, L.postH * 0.68, 0.012 * S],
    [0, L.postH + 0.02 * S, 0]
  ];
  const postRadii = [L.rPostBase, L.rPostBase * 0.80, L.rPostBase * 0.64, L.rPostTop];
  const postGeo = makeTaperedTube(postPts, postRadii, 16, 12);
  const postMesh = markNamedPart(makeMesh('lamp_main_post', postGeo, matIron));
  animGroup.add(postMesh);
  postGeo.dispose();

  // Brass decorative molding collars + rivets along post
  const collarYList = [
    [1, L.plinthH + 0.35 * S, L.rPostBase * 1.25],
    [2, L.postH * 0.48, L.rPostBase * 0.94],
    [3, L.postH * 0.82, L.rPostTop * 1.48]
  ];
  for (const [ci, cy, rCol] of collarYList) {
    const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S],
      [rCol * 0.88, -0.024 * S],
      [rCol, -0.008 * S],
      [rCol, 0.008 * S],
      [rCol * 0.88, 0.024 * S],
      [0, 0.024 * S]
    ], 12));
    const collar = makeMesh(`lamp_brass_collar_${ci}`, colGeo, matBrass);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
    colGeo.dispose();
  }

  // Gothic spire crown finial + asymmetric iron bat silhouette
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostTop * 1.45, 0],
    [L.rPostTop * 1.60, 0.045 * S],
    [L.rPostTop * 0.95, 0.09 * S],
    [L.rPostTop * 1.25, 0.135 * S],
    [L.rPostTop * 0.45, 0.21 * S],
    [0.010 * S, L.finialH],
    [0, L.finialH]
  ], 10));
  const finialMesh = markNamedPart(makeMesh('lamp_spire_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.postH - 0.012 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const batPts = [
    [0, 0.042 * S],
    [0.022 * S, 0.064 * S],
    [0.036 * S, 0.038 * S],
    [0.115 * S, 0.072 * S],
    [0.145 * S, 0.018 * S],
    [0.095 * S, -0.014 * S],
    [0.056 * S, 0.006 * S],
    [0.026 * S, -0.028 * S],
    [0, -0.016 * S],
    [-0.026 * S, -0.028 * S],
    [-0.056 * S, 0.006 * S],
    [-0.095 * S, -0.014 * S],
    [-0.145 * S, 0.018 * S],
    [-0.115 * S, 0.072 * S],
    [-0.036 * S, 0.038 * S],
    [-0.022 * S, 0.064 * S]
  ];
  const batGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(batPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const batOrnament = markNamedPart(makeMesh('lamp_crown_bat', batGeo, matIron));
  batOrnament.position.set(0.015 * S, L.postH + L.finialH * 0.46, 0.028 * S);
  batOrnament.rotation.set(0.06, 0.18, -0.10);
  animGroup.add(batOrnament);
  batGeo.dispose();

  // Rear riveted maintenance/fuse box for back_34 detail
  const fuseBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.07 * S, 0.012 * S, 2, 2.4));
  const fuseBox = markNamedPart(makeMesh('lamp_rear_fusebox', fuseBoxGeo, matIron));
  fuseBox.position.set(0, L.plinthH + 0.58 * S, -(L.rPostBase * 0.85 + 0.024 * S));
  animGroup.add(fuseBox);
  fuseBoxGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const fuseLatch = makeMesh('lamp_rear_latch', latchGeo, matBrass);
  fuseLatch.position.set(0.032 * S, L.plinthH + 0.58 * S, -(L.rPostBase * 0.85 + 0.060 * S));
  animGroup.add(fuseLatch);
  latchGeo.dispose();

  // 2. Primary: Cantilevered Gothic Scroll Arm(s) & Swinging Lantern(s)
  const armAngles = L.armCount === 1 ? [0] : [Math.PI * 0.5, -Math.PI * 0.5];
  let primaryCorePos = [0, L.armHookY - L.chainLen - L.lanternCapH - L.lanternBodyH * 0.5, L.armReach];

  for (const [idx, yaw] of armAngles.entries()) {
    const dx = Math.sin(yaw);
    const dz = Math.cos(yaw);
    const suffix = idx === 0 ? '' : '_2';

    const armCurve = [
      [dx * 0.01 * S, L.armBaseY, dz * 0.01 * S],
      [dx * L.armReach * 0.36, L.armPeakY * 0.97, dz * L.armReach * 0.36],
      [dx * L.armReach * 0.78, L.armPeakY, dz * L.armReach * 0.78],
      [dx * L.armReach * 1.04, L.armPeakY - 0.09 * S, dz * L.armReach * 1.04],
      [dx * L.armReach, L.armHookY, dz * L.armReach]
    ];
    const armGeo = makeTaperedTube(armCurve, [0.034 * S, 0.028 * S, 0.024 * S, 0.020 * S, 0.016 * S], 16, 8);
    const armMesh = markNamedPart(makeMesh(`lamp_crook_arm${suffix}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const scrollPts = [
      [dx * 0.01 * S, L.armBaseY - 0.34 * S, dz * 0.01 * S],
      [dx * L.armReach * 0.24, L.armBaseY - 0.22 * S, dz * L.armReach * 0.24],
      [dx * L.armReach * 0.42, L.armBaseY - 0.04 * S, dz * L.armReach * 0.42],
      [dx * L.armReach * 0.56, L.armPeakY - 0.05 * S, dz * L.armReach * 0.56]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.016 * S], 12, 8);
    const scrollMesh = makeMesh(`lamp_scroll_brace${suffix}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const hookPos = [dx * L.armReach, L.armHookY, dz * L.armReach];
    const hookRing = makeMesh(`lamp_hook_ring${suffix}`, new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12), matBrass);
    hookRing.position.set(hookPos[0], hookPos[1] - 0.016 * S, hookPos[2]);
    hookRing.rotation.y = yaw;
    animGroup.add(hookRing);

    const lanternPivotName = idx === 0 ? 'lantern_pivot' : 'lantern_2_pivot';
    const lanternPivot = markNamedPart(mountPivotAtLocal(lanternPivotName, animGroup, [hookPos[0], hookPos[1] - 0.020 * S, hookPos[2]], {
      role: 'lantern_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
    }));

    // Chain bridging hook ring to lantern cap bail
    const chainStrut = makeStrutBetween(
      `lantern_chain${suffix}`,
      [0, 0.006 * S, 0],
      [0, -L.chainLen, 0],
      0.010 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: lanternPivot }
    );
    const midLink = makeMesh(`lantern_chain_ring${suffix}`, new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 10), matBrass);
    midLink.position.set(0, -L.chainLen * 0.5, 0);
    midLink.rotation.y = yaw + Math.PI * 0.25;
    lanternPivot.add(midLink);

    const capTopY = -L.chainLen;
    const capBotY = capTopY - L.lanternCapH;
    const bodyBotY = capBotY - L.lanternBodyH;

    // Flared witch-hat gothic lantern cap
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, capTopY + 0.024 * S],
      [0.024 * S, capTopY + 0.018 * S],
      [0.036 * S, capTopY - 0.018 * S],
      [L.rLantern * 0.72, capBotY + 0.048 * S],
      [L.rLantern * 1.24, capBotY + 0.010 * S],
      [L.rLantern * 1.18, capBotY],
      [0, capBotY]
    ], 6)));
    const capMesh = markNamedPart(makeMesh(`lantern_cap${suffix}`, capGeo, matIron));
    lanternPivot.add(capMesh);
    capGeo.dispose();

    const capRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, capBotY - 0.014 * S],
      [L.rLantern * 0.96, capBotY - 0.014 * S],
      [L.rLantern * 1.04, capBotY + 0.006 * S],
      [0, capBotY + 0.006 * S]
    ], 6));
    const capRim = makeMesh(`lantern_cap_rim${suffix}`, capRimGeo, matBrass);
    lanternPivot.add(capRim);
    capRimGeo.dispose();

    // Hexagonal amber glass chamber
    const glassGeo = makeLatheProfile([
      [0, capBotY - 0.006 * S],
      [L.rLantern * 0.86, capBotY - 0.006 * S],
      [L.rLantern * 0.68, bodyBotY + 0.006 * S],
      [0, bodyBotY + 0.006 * S]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`lantern_glass${suffix}`, glassGeo, matGlass, false));
    lanternPivot.add(glassMesh);
    glassGeo.dispose();

    // 4 corner iron cage struts
    for (let s = 0; s < 4; s++) {
      const ang = (s * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      makeStrutBetween(
        `lantern_rib${suffix}_${s + 1}`,
        [ca * L.rLantern * 0.92, capBotY + 0.004 * S, sa * L.rLantern * 0.92],
        [ca * L.rLantern * 0.74, bodyBotY - 0.004 * S, sa * L.rLantern * 0.74],
        0.011 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
      );
    }

    // Bottom iron bowl & drop finial
    const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, bodyBotY + 0.010 * S],
      [L.rLantern * 0.80, bodyBotY + 0.010 * S],
      [L.rLantern * 0.84, bodyBotY - 0.016 * S],
      [L.rLantern * 0.42, bodyBotY - 0.056 * S],
      [0.014 * S, bodyBotY - L.lanternDropH],
      [0, bodyBotY - L.lanternDropH]
    ], 6)));
    const bowlMesh = markNamedPart(makeMesh(`lantern_bowl${suffix}`, bowlGeo, matIron));
    lanternPivot.add(bowlMesh);
    bowlGeo.dispose();

    // Glowing candle / jack-o'-lantern core inside glass
    const coreY = (capBotY + bodyBotY) * 0.5;
    let coreHost = lanternPivot;
    if (idx === 0) {
      coreHost = markNamedPart(mountPivotAtLocal('core_pivot', lanternPivot, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { bobAmpMeters: 0.008 * S, bobHz: 1.2 }
      }));
      primaryCorePos = [hookPos[0], hookPos[1] - 0.020 * S + coreY, hookPos[2]];
    }

    const coreBaseY = idx === 0 ? -0.055 * S : coreY - 0.055 * S;
    const candleGeo = makeLatheProfile([
      [0, coreBaseY],
      [0.042 * S, coreBaseY],
      [0.038 * S, coreBaseY + 0.068 * S],
      [0, coreBaseY + 0.068 * S]
    ], 8);
    const candle = makeMesh(`lantern_candle${suffix}`, candleGeo, matBrass, false);
    coreHost.add(candle);
    candleGeo.dispose();

    const flameGeo = makeSmoothBlob(0.046 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 0.82, scaleY: 1.48, scaleZ: 0.82, seed: 11 + idx
    });
    const flame = markNamedPart(makeMesh(`lantern_flame_core${suffix}`, flameGeo, matGlow, false));
    flame.position.set(0, coreBaseY + 0.115 * S, 0);
    coreHost.add(flame);
    flameGeo.dispose();

    if (chainStrut) markNamedPart(chainStrut);
  }

  // 3. Secondary: Hanging Crooked Wooden Halloween Signboard
  const signYaw = L.armCount === 1 ? Math.PI * 0.5 : 0;
  const sDx = Math.sin(signYaw);
  const sDz = Math.cos(signYaw);
  const barLen = L.signW + 0.12 * S;

  const barPts = [
    [0, L.signY, 0],
    [sDx * barLen * 0.5, L.signY + 0.018 * S, sDz * barLen * 0.5],
    [sDx * barLen, L.signY + 0.006 * S, sDz * barLen]
  ];
  const barGeo = makeTaperedTube(barPts, [0.022 * S, 0.017 * S, 0.013 * S], 10, 8);
  const signBar = markNamedPart(makeMesh('lamp_sign_crossbar', barGeo, matIron));
  animGroup.add(signBar);
  barGeo.dispose();

  const signBrace = makeStrutBetween(
    'lamp_sign_brace',
    [0, L.signY - 0.22 * S, 0],
    [sDx * barLen * 0.52, L.signY + 0.012 * S, sDz * barLen * 0.52],
    0.012 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );
  if (signBrace) markNamedPart(signBrace);

  const signCenterDist = barLen * 0.56;
  const signCenterY = L.signY - L.signH * 0.5 - 0.085 * S;
  const signArrowPts = [
    [-L.signW * 0.5, -L.signH * 0.48],
    [L.signW * 0.34, -L.signH * 0.50],
    [L.signW * 0.52, 0],
    [L.signW * 0.34, L.signH * 0.50],
    [-L.signW * 0.5, L.signH * 0.46]
  ];
  const signBoardGeo = makeBeveledExtrude(signArrowPts, L.signD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const signBoard = markNamedPart(makeMesh('lamp_halloween_signboard', signBoardGeo, matWood));
  signBoard.position.set(sDx * signCenterDist, signCenterY, sDz * signCenterDist);
  signBoard.rotation.set(0, signYaw - Math.PI * 0.5, (rand() - 0.5) * 0.06);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  // Twin iron chains connecting crossbar to signboard top
  for (const [ci, frac] of [[1, 0.30], [2, 0.76]]) {
    const dist = barLen * frac;
    makeStrutBetween(
      `lamp_sign_chain_${ci}`,
      [sDx * dist, L.signY + 0.010 * S, sDz * dist],
      [sDx * dist, signCenterY + L.signH * 0.44, sDz * dist],
      0.008 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Front & back decals on signboard
  mountSurfaceDecal('signboard_decal_front', signBoard, matSignDecal, [L.signW * 0.72, L.signH * 0.76], {
    face: '+z',
    offsetUV: [-0.03 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: signBoard
  });
  mountSurfaceDecal('signboard_decal_back', signBoard, matSignDecal, [L.signW * 0.72, L.signH * 0.76], {
    face: '-z',
    offsetUV: [-0.03 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: signBoard
  });

  // 4. Tertiary: Base Jack-o'-Lantern Cluster & Climbing Vine (when enabled)
  if (L.hasBasePumpkins) {
    const buildPumpkin = (namePrefix, rP, posXZ, yawRad, carvedFace) => {
      const pGroup = animGroup;
      const pH = rP * 1.42;
      const cx = posXZ[0];
      const cz = posXZ[1];
      const cy = pH * 0.48;

      const lobeGeo = makeSmoothBlob(rP * 0.62, {
        wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.86, scaleY: 1.12, scaleZ: 1.0, seed: carvedFace ? 3 : 9
      });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + yawRad;
        const lobe = makeMesh(`${namePrefix}_lobe_${i + 1}`, lobeGeo, matPumpkin);
        lobe.position.set(cx + Math.sin(a) * rP * 0.36, cy, cz + Math.cos(a) * rP * 0.36);
        lobe.rotation.y = a;
        pGroup.add(lobe);
      }
      lobeGeo.dispose();

      const stemPts = [
        [cx, cy + pH * 0.42, cz],
        [cx + Math.sin(yawRad + 0.6) * rP * 0.10, cy + pH * 0.68, cz + Math.cos(yawRad + 0.6) * rP * 0.10],
        [cx + Math.sin(yawRad + 1.1) * rP * 0.24, cy + pH * 0.80, cz + Math.cos(yawRad + 1.1) * rP * 0.24]
      ];
      const stemGeo = makeTaperedTube(stemPts, [rP * 0.16, rP * 0.11, rP * 0.07], 8, 6);
      const stem = markNamedPart(makeMesh(`${namePrefix}_stem`, stemGeo, matWood));
      pGroup.add(stem);
      stemGeo.dispose();

      if (carvedFace) {
        const fx = Math.sin(yawRad);
        const fz = Math.cos(yawRad);
        const rx = Math.cos(yawRad);
        const rz = -Math.sin(yawRad);
        const eyeGeo = makeBeveledExtrude(
          [[-0.026 * S, -0.016 * S], [0.026 * S, -0.016 * S], [0, 0.028 * S]],
          0.022 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
        );
        for (const side of [-1, 1]) {
          const eye = makeMesh(`${namePrefix}_eye_${side > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
          eye.position.set(
            cx + fx * (rP * 0.86) + rx * (side * rP * 0.34),
            cy + pH * 0.12,
            cz + fz * (rP * 0.86) + rz * (side * rP * 0.34)
          );
          eye.rotation.y = yawRad + side * 0.22;
          pGroup.add(eye);
        }
        eyeGeo.dispose();

        const grinGeo = makeBeveledExtrude(
          [
            [-0.072 * S, 0.014 * S], [-0.042 * S, -0.020 * S], [-0.018 * S, 0.002 * S],
            [0.018 * S, 0.002 * S], [0.042 * S, -0.020 * S], [0.072 * S, 0.014 * S],
            [0.048 * S, -0.036 * S], [0, -0.024 * S], [-0.048 * S, -0.036 * S]
          ],
          0.022 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
        );
        const grin = makeMesh(`${namePrefix}_grin`, grinGeo, matGlow, false);
        grin.position.set(cx + fx * (rP * 0.89), cy - pH * 0.14, cz + fz * (rP * 0.89));
        grin.rotation.y = yawRad;
        pGroup.add(grin);
        grinGeo.dispose();
      }
    };

    // Sum-of-radii spacing clear of stone plinth (rPlinthBot + rPumpkin + 0.02*S)
    const dHero = L.rPlinthBot + L.rHeroPumpkin + 0.022 * S;
    const heroAng = 0.58;
    buildPumpkin('pumpkin_hero', L.rHeroPumpkin, [Math.sin(heroAng) * dHero, Math.cos(heroAng) * dHero], 0.42, true);

    const dMini = L.rPlinthBot + L.rMiniPumpkin + 0.020 * S;
    const miniAng = -2.25;
    buildPumpkin('pumpkin_mini', L.rMiniPumpkin, [Math.sin(miniAng) * dMini, Math.cos(miniAng) * dMini], -2.1, false);

    // Spiraling ivy vine wrapped smoothly up the lower iron post
    const vineGeo = wrapRibbonOnSurface(
      (y, t) => L.rPostBase * (1.02 - 0.24 * t),
      L.plinthH + 0.34 * S,
      L.postH * 0.64,
      { turns: 2.2, samples: 34, thickness: 0.014 * S, width: 0.020 * S, embed: 0.002 * S, startDeg: 25, profile: 'round' }
    );
    const vineMesh = markNamedPart(makeMesh('lamp_climbing_vine', vineGeo, matVine));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafGeo = makeBeveledExtrude(
      [[0, 0], [0.034 * S, 0.022 * S], [0.046 * S, 0.068 * S], [0, 0.092 * S], [-0.046 * S, 0.068 * S], [-0.034 * S, 0.022 * S]],
      0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    );
    for (const [li, ly, lang] of [[1, 0.72, 0.5], [2, 1.08, 2.2], [3, 1.42, 4.0], [4, 1.72, 5.4]]) {
      const leaf = makeMesh(`lamp_vine_leaf_${li}`, leafGeo, matVine);
      const rAtY = L.rPostBase * 0.92;
      leaf.position.set(Math.sin(lang) * rAtY, Math.min(ly * S, L.postH * 0.62), Math.cos(lang) * rAtY);
      leaf.rotation.set(0.45, lang, (rand() - 0.5) * 0.3);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // 5. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.postH + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.14 * S, L.plinthH, L.rPlinthTop * 0.85], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, primaryCorePos, [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, pedestalMesh, postMesh, finialMesh], {
    name: 'col_lamp_post_shaft',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_post_bounds',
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