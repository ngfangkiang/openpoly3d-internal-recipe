// Asset: effigy_of_grief | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted weeping gothic effigy shrine on a stepped octagonal plinth with offering basin,
// glowing Soul-Tear core, configurable iron halo, and optional ritual votive candles.

export const meta = {
  id: 'effigy_of_grief',
  name: 'Effigy of Grief',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shrine_altar', 'offering_basin', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shrine', 'effigy', 'statue', 'gothic', 'altar', 'dark_fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the offering basin for ritual pickups or soul-orb VFX',
    top_stack: 'Crown apex above the effigy hood for status icons or aura VFX',
    front_entry: 'Front kneeling altar step for offerings or interaction markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weeping_basalt',
      options: ['weeping_basalt', 'alabaster_shrine', 'oxidized_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    effigyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.8,
      min: 1.4,
      max: 2.2,
      step: 0.1
    },
    haloStyle: {
      type: 'select',
      group: 'structure',
      default: 'thorned_arch',
      options: ['thorned_arch', 'broken_crown', 'none']
    },
    hasOfferingCandles: {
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
      label: 'Weeping Basalt Effigy',
      values: { colorway: 'weeping_basalt', accentColor: '', effigyHeight: 1.8, haloStyle: 'thorned_arch', hasOfferingCandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stark Crypt Idol',
      values: { colorway: 'weeping_basalt', accentColor: '', effigyHeight: 1.4, haloStyle: 'none', hasOfferingCandles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Alabaster Monument',
      values: { colorway: 'alabaster_shrine', accentColor: '', effigyHeight: 2.2, haloStyle: 'thorned_arch', hasOfferingCandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturnal Vigil Shrine',
      values: { colorway: 'oxidized_bronze', accentColor: '#00E5FF', effigyHeight: 1.9, haloStyle: 'broken_crown', hasOfferingCandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Shattered Crown Reliquary',
      values: { colorway: 'alabaster_shrine', accentColor: '#FF3B6B', effigyHeight: 1.6, haloStyle: 'broken_crown', hasOfferingCandles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_votive_candelabra',
    'weeping_stone_brazier',
    'cracked_memorial_obelisk',
    'iron_ritual_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weeping_basalt', 'alabaster_shrine', 'oxidized_bronze'], 'weeping_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const effigyHeight = clamp(options.effigyHeight, 1.4, 2.2, 1.8);
  const haloStyle = pick(options.haloStyle, ['thorned_arch', 'broken_crown', 'none'], 'thorned_arch');
  const hasOfferingCandles = options.hasOfferingCandles !== undefined ? Boolean(options.hasOfferingCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, effigyHeight, haloStyle, hasOfferingCandles, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weeping_basalt:   { stone: '#58606D', robe: '#6C7482', metal: '#363D47', trim: '#C99B4E', wax: '#EAE0CE', core: '#5CD6FF', plaqueBg: '#2C313A' },
    alabaster_shrine: { stone: '#C4BFB6', robe: '#DCD7CE', metal: '#4C525C', trim: '#D4A24C', wax: '#F7EFE0', core: '#8AB4F8', plaqueBg: '#47433D' },
    oxidized_bronze:  { stone: '#4E5956', robe: '#5B7A72', metal: '#2E3A38', trim: '#B88B4A', wax: '#E6DBC6', core: '#4FFFD2', plaqueBg: '#24302E' }
  };
  const pal = PALETTES[colorway] || PALETTES.weeping_basalt;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = effigyHeight * S;
  const plinthBaseH = 0.14 * S;
  const plinthMidH = 0.18 * S;
  const plinthCapH = 0.08 * S;
  const plinthTopY = plinthBaseH + plinthMidH + plinthCapH;
  const rPlinthBase = 0.56 * S;
  const rPlinthMid = 0.44 * S;
  const rPlinthCap = 0.36 * S;

  const statueH = Math.max(0.95 * S, totalH - plinthTopY);
  const robeH = statueH * 0.76;
  const rRobeBot = 0.27 * S;
  const rRobeWaist = 0.18 * S;
  const rRobeShoulder = 0.22 * S;
  const headH = Math.min(0.32 * S, statueH * 0.27);
  const headCenterY = plinthTopY + robeH + headH * 0.40;
  const headCenterZ = 0.035 * S;

  const basinY = plinthTopY + robeH * 0.62;
  const basinZ = 0.26 * S;
  const rBasin = 0.145 * S;
  const basinH = 0.095 * S;
  const coreY = basinY + basinH * 0.85;
  const coreZ = basinZ;
  const rCore = 0.056 * S;

  const haloCenterY = headCenterY + headH * 0.10;
  const haloZ = -0.11 * S;
  const rHalo = 0.34 * S;
  const crownTopY = haloStyle === 'none' ? headCenterY + headH * 0.68 : haloCenterY + rHalo + 0.12 * S;

  const L = strictLayout({
    S, totalH, plinthBaseH, plinthMidH, plinthCapH, plinthTopY,
    rPlinthBase, rPlinthMid, rPlinthCap,
    statueH, robeH, rRobeBot, rRobeWaist, rRobeShoulder,
    headH, headCenterY, headCenterZ,
    basinY, basinZ, rBasin, basinH,
    coreY, coreZ, rCore,
    haloCenterY, haloZ, rHalo, crownTopY
  });

  const matStone = makeMat('mat_effigy_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matRobe = makeMat('mat_effigy_robe', 'primary_surface', {
    color: pal.robe, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_effigy_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_effigy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_effigy_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matCore = makeMat('mat_effigy_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.16,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_effigy_flame', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.04,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.85 : 0.75,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.75,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weeping_basalt;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_effigy_stone) matByName.mat_effigy_stone.color.set(p.stone);
    if (matByName.mat_effigy_robe) matByName.mat_effigy_robe.color.set(p.robe);
    if (matByName.mat_effigy_metal) matByName.mat_effigy_metal.color.set(p.metal);
    if (matByName.mat_effigy_trim) matByName.mat_effigy_trim.color.set(p.trim);
    if (matByName.mat_effigy_wax) matByName.mat_effigy_wax.color.set(p.wax);
    if (matByName.mat_effigy_core) {
      matByName.mat_effigy_core.color.set(cHex);
      setDayEmissive(matByName.mat_effigy_core, cHex, 0.28);
      setNightEmissive(matByName.mat_effigy_core, cHex, 1.55);
    }
    if (matByName.mat_effigy_flame) {
      setDayEmissive(matByName.mat_effigy_flame, '#FF9E2C', 0.75);
      setNightEmissive(matByName.mat_effigy_flame, '#FF9E2C', 1.85);
    }
  });

  // Helper for regular flat-faced octagon points
  const makeOctPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // ---- 1. Stepped Octagonal Stone Plinth ----
  const plinthGroup = makeGroup('effigy_plinth_group');
  animGroup.add(plinthGroup);

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinthBase), L.plinthBaseH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plinthBase = markNamedPart(makeMesh('effigy_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  plinthGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinthMid), L.plinthMidH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plinthMid = markNamedPart(makeMesh('effigy_plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.plinthBaseH + L.plinthMidH * 0.5, 0);
  plinthGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinthCap), L.plinthCapH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plinthCap = markNamedPart(makeMesh('effigy_plinth_cap', plinthCapGeo, matTrim));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthMidH + L.plinthCapH * 0.5, 0);
  plinthGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // Four diagonal buttress piers stepping up the plinth
  const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthMidH + 0.04 * S, 0.13 * S, 0.012 * S, 2, 2.5, 0.78));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const pierDist = L.rPlinthMid * 0.86;
    const pier = makeMesh(`effigy_plinth_pier_${i + 1}`, pierGeo, matStone);
    pier.position.set(Math.cos(ang) * pierDist, L.plinthBaseH + L.plinthMidH * 0.44, Math.sin(ang) * pierDist);
    pier.rotation.y = -ang + Math.PI * 0.5;
    plinthGroup.add(pier);
  }
  pierGeo.dispose();

  // Front engraved grief plaque decal & rear memorial seal
  const matPlaqueDecal = makeCanvasDecal('mat_effigy_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    // Teardrop emblem
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.25);
    ctx2d.quadraticCurveTo(w * 0.30, h * 0.62, w * 0.22, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.14, h * 0.62, w * 0.22, h * 0.25);
    ctx2d.fill();
    ctx2d.fillStyle = '#E8DFCF';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMENTO DOLOR', w * 0.60, h * 0.50, w * 0.58);
  }, {
    width: 256, height: 112, roughness: 0.42, metalness: 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.45
  });

  mountSurfaceDecal('effigy_front_plaque', plinthMid, matPlaqueDecal, [0.24 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const rearTabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.13 * S, 0.028 * S, 0.008 * S, 2, 2.6));
  const rearTablet = makeMesh('effigy_rear_tablet', rearTabletGeo, matMetal);
  rearTablet.position.set(0, L.plinthBaseH + L.plinthMidH * 0.5, -(L.rPlinthMid * 0.9239 + 0.006 * S));
  plinthGroup.add(rearTablet);
  rearTabletGeo.dispose();

  // ---- 2. Draped Effigy Monolith & Robes ----
  const statueGroup = makeGroup('effigy_statue_group');
  animGroup.add(statueGroup);

  const robeGeo = makeLatheProfile([
    [0, 0],
    [L.rRobeBot * 1.06, 0.0],
    [L.rRobeBot, 0.04 * S],
    [L.rRobeBot * 0.90, L.robeH * 0.24],
    [L.rRobeWaist * 1.05, L.robeH * 0.52],
    [L.rRobeWaist * 0.98, L.robeH * 0.68],
    [L.rRobeShoulder, L.robeH * 0.88],
    [L.rRobeShoulder * 0.72, L.robeH * 0.98],
    [0.095 * S, L.robeH + 0.02 * S],
    [0, L.robeH + 0.02 * S]
  ], 20, [1.0, 1.0, 0.88]);
  const robeMesh = markNamedPart(makeMesh('effigy_robe_body', robeGeo, matRobe));
  robeMesh.position.set(0, L.plinthTopY - 0.015 * S, 0);
  statueGroup.add(robeMesh);
  robeGeo.dispose();

  // Sculpted vertical drapery folds around front, flanks, and back
  const foldConfigs = [
    { name: 'effigy_fold_front_l', ang: 0.38, rScale: 0.96, rThick: 0.042 * S },
    { name: 'effigy_fold_front_r', ang: -0.38, rScale: 0.96, rThick: 0.042 * S },
    { name: 'effigy_fold_side_l', ang: 1.48, rScale: 0.94, rThick: 0.048 * S },
    { name: 'effigy_fold_side_r', ang: -1.48, rScale: 0.94, rThick: 0.048 * S },
    { name: 'effigy_fold_back_c', ang: Math.PI, rScale: 0.98, rThick: 0.052 * S },
    { name: 'effigy_fold_back_l', ang: Math.PI - 0.52, rScale: 0.95, rThick: 0.044 * S },
    { name: 'effigy_fold_back_r', ang: Math.PI + 0.52, rScale: 0.95, rThick: 0.044 * S }
  ];
  for (const fc of foldConfigs) {
    const sx = Math.sin(fc.ang);
    const sz = Math.cos(fc.ang) * 0.88;
    const pts = [
      [sx * L.rRobeShoulder * 0.86 * fc.rScale, L.plinthTopY + L.robeH * 0.88, sz * L.rRobeShoulder * 0.86 * fc.rScale],
      [sx * L.rRobeWaist * 1.02 * fc.rScale, L.plinthTopY + L.robeH * 0.54, sz * L.rRobeWaist * 1.02 * fc.rScale],
      [sx * L.rRobeBot * 0.95 * fc.rScale, L.plinthTopY + L.robeH * 0.22, sz * L.rRobeBot * 0.95 * fc.rScale],
      [sx * L.rRobeBot * 1.05 * fc.rScale, L.plinthTopY + 0.01 * S, sz * L.rRobeBot * 1.05 * fc.rScale]
    ];
    const fGeo = makeTaperedTube(pts, [fc.rThick * 0.65, fc.rThick * 0.85, fc.rThick, fc.rThick * 1.15], 12, 8);
    statueGroup.add(makeMesh(fc.name, fGeo, matRobe));
    fGeo.dispose();
  }

  // Sculpted shoulder mantle & bronze collar clasp
  const mantleGeo = makeLatheProfile([
    [0, 0],
    [L.rRobeShoulder * 1.18, 0.0],
    [L.rRobeShoulder * 1.12, 0.06 * S],
    [L.rRobeShoulder * 0.96, 0.14 * S],
    [0.125 * S, 0.20 * S],
    [0, 0.20 * S]
  ], 18, [1.04, 1.0, 0.94]);
  const mantleMesh = markNamedPart(makeMesh('effigy_shoulder_mantle', mantleGeo, matRobe));
  mantleMesh.position.set(0, L.plinthTopY + L.robeH * 0.76, -0.005 * S);
  statueGroup.add(mantleMesh);
  mantleGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.042 * S], [0.036 * S, 0], [0, -0.056 * S], [-0.036 * S, 0]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = makeMesh('effigy_collar_clasp', claspGeo, matTrim);
  claspMesh.position.set(0, L.plinthTopY + L.robeH * 0.89, L.rRobeShoulder * 0.88);
  statueGroup.add(claspMesh);
  claspGeo.dispose();

  // ---- 3. Bowed Weeping Head, Deep Cowl & Luminous Tear Streams ----
  const headPose = makeGroup('effigy_head_pose');
  headPose.position.set(0, L.headCenterY, L.headCenterZ);
  headPose.rotation.set(0.24, 0, 0);
  statueGroup.add(headPose);

  const headGeo = makeVinylHead(L.headH, 16);
  const headMesh = markNamedPart(makeMesh('effigy_head', headGeo, matStone));
  headPose.add(headMesh);
  headGeo.dispose();

  const hoodGeo = makeHoodShell(L.headH, {
    style: 'mage_deep',
    expand: 0.028 * S,
    wallThick: 0.024 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 34,
    faceBotElevDeg: -42,
    browPeak: 0.035 * S,
    browOverhang: 0.055 * S,
    tailLength: 0.14 * S,
    tailDroop: 0.08 * S,
    neckDrapeDrop: 0.08 * S,
    foldAmp: 0.008 * S
  });
  const hoodMesh = markNamedPart(makeMesh('effigy_hood', hoodGeo, matRobe));
  headPose.add(hoodMesh);
  hoodGeo.dispose();

  // Closed sorrowful eyelids + luminous tear trails down the cheeks
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const lidPts = [
      [sgn * L.headH * 0.10, L.headH * 0.02, L.headH * 0.44],
      [sgn * L.headH * 0.19, -L.headH * 0.015, L.headH * 0.43],
      [sgn * L.headH * 0.27, L.headH * 0.01, L.headH * 0.37]
    ];
    const lidGeo = makeTaperedTube(lidPts, [0.007 * S, 0.010 * S, 0.006 * S], 8, 6);
    headPose.add(makeMesh(`effigy_eyelid_${side}`, lidGeo, matMetal));
    lidGeo.dispose();

    const tearPts = [
      [sgn * L.headH * 0.18, -L.headH * 0.02, L.headH * 0.435],
      [sgn * L.headH * 0.17, -L.headH * 0.18, L.headH * 0.415],
      [sgn * L.headH * 0.14, -L.headH * 0.34, L.headH * 0.36]
    ];
    const tearGeo = makeTaperedTube(tearPts, [0.006 * S, 0.009 * S, 0.005 * S], 10, 6);
    headPose.add(makeMesh(`effigy_tear_stream_${side}`, tearGeo, matCore, false));
    tearGeo.dispose();
  }

  // ---- 4. Cradling Sleeves, Cupped Hands & Offering Basin ----
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const sleevePts = [
      [sgn * L.rRobeShoulder * 0.86, L.plinthTopY + L.robeH * 0.84, 0.01 * S],
      [sgn * (L.rRobeShoulder + 0.05 * S), L.plinthTopY + L.robeH * 0.66, 0.10 * S],
      [sgn * (L.rBasin * 0.88), L.basinY + 0.01 * S, L.basinZ - 0.04 * S]
    ];
    const sleeveGeo = makeTaperedTube(sleevePts, [0.068 * S, 0.076 * S, 0.056 * S], 12, 10);
    statueGroup.add(makeMesh(`effigy_sleeve_${side}`, sleeveGeo, matRobe));
    sleeveGeo.dispose();

    const handGeo = makeRoundedBox(0.052 * S, 0.046 * S, 0.088 * S, 0.016 * S, 2, 2.3);
    const hand = makeMesh(`effigy_hand_${side}`, handGeo, matStone);
    hand.position.set(sgn * (L.rBasin * 0.82), L.basinY + 0.005 * S, L.basinZ - 0.01 * S);
    hand.rotation.set(0.18, -sgn * 0.32, sgn * 0.14);
    statueGroup.add(hand);
    handGeo.dispose();
  }

  // Offering basin supported by sculpted stone corbel into torso
  const corbelPts = [
    [0, L.basinY - 0.14 * S, 0.06 * S],
    [0, L.basinY - 0.08 * S, L.basinZ * 0.65],
    [0, L.basinY - 0.01 * S, L.basinZ]
  ];
  const corbelGeo = makeTaperedTube(corbelPts, [0.055 * S, 0.048 * S, 0.065 * S], 10, 8);
  statueGroup.add(makeMesh('effigy_basin_corbel', corbelGeo, matStone));
  corbelGeo.dispose();

  const basinGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0.0],
    [L.rBasin * 0.78, L.basinH * 0.38],
    [L.rBasin, L.basinH * 0.88],
    [L.rBasin * 1.06, L.basinH],
    [L.rBasin * 0.86, L.basinH],
    [L.rBasin * 0.72, L.basinH * 0.44],
    [0, L.basinH * 0.34]
  ], 18);
  const basinMesh = markNamedPart(makeMesh('effigy_offering_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinY - 0.015 * S, L.basinZ);
  statueGroup.add(basinMesh);
  basinGeo.dispose();

  const basinRimGeo = new THREE.TorusGeometry(L.rBasin * 1.01, 0.011 * S, 8, 22);
  const basinRim = makeMesh('effigy_basin_rim', basinRimGeo, matTrim);
  basinRim.rotation.x = Math.PI * 0.5;
  basinRim.position.set(0, L.basinY + L.basinH - 0.018 * S, L.basinZ);
  statueGroup.add(basinRim);
  basinRimGeo.dispose();

  // ---- 5. Standard Energy Core (core_pivot) — Cradled Soul-Tear Crystal ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.014, bobHz: 0.65 }
  }));

  const tearCoreRaw = makeLatheProfile([
    [0, -L.rCore * 1.15],
    [L.rCore * 0.82, -L.rCore * 0.65],
    [L.rCore, -L.rCore * 0.15],
    [L.rCore * 0.66, L.rCore * 0.58],
    [L.rCore * 0.24, L.rCore * 1.15],
    [0, L.rCore * 1.48]
  ], 8);
  const tearCoreGeo = bakeConvexEdgeHighlight(makeFaceted(tearCoreRaw));
  const tearCore = markNamedPart(makeMesh('effigy_tear_core', tearCoreGeo, matCore, false));
  tearCore.userData.allowFloat = true;
  corePivot.add(tearCore);
  tearCoreGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  for (const [si, sx, sy, sz] of [[1, 0.085, 0.02, 0.02], [2, -0.082, -0.015, -0.025]]) {
    const shard = makeMesh(`effigy_core_shard_${si}`, shardGeo, matCore, false);
    shard.position.set(sx * S, sy * S, sz * S);
    shard.rotation.set(0.4 * si, 0.8 * si, 0.25 * si);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // ---- 6. Asymmetric Mourning Hardware & Back-3/4 Detail ----
  // Left-shoulder asymmetric mourning chain + brass seal
  const sashChainPts = [
    [L.rRobeShoulder * 0.72, L.plinthTopY + L.robeH * 0.86, 0.06 * S],
    [L.rRobeWaist * 1.08, L.plinthTopY + L.robeH * 0.56, 0.09 * S],
    [L.rRobeBot * 0.84, L.plinthTopY + L.robeH * 0.28, 0.11 * S]
  ];
  const sashChainGeo = makeTaperedTube(sashChainPts, [0.014 * S, 0.012 * S, 0.011 * S], 10, 6);
  statueGroup.add(makeMesh('effigy_mourning_chain', sashChainGeo, matMetal));
  sashChainGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.042 * S, -0.010 * S], [0.046 * S, 0], [0.042 * S, 0.010 * S], [0, 0.010 * S]
  ], 12));
  const sealMesh = makeMesh('effigy_mourning_seal', sealGeo, matTrim);
  sealMesh.rotation.x = Math.PI * 0.5;
  sealMesh.rotation.z = -0.25;
  sealMesh.position.set(L.rRobeBot * 0.84, L.plinthTopY + L.robeH * 0.27, 0.122 * S);
  statueGroup.add(sealMesh);
  sealGeo.dispose();

  // Back-3/4 iron spine brace & twin diagonal anchor chains into plinth cap
  const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.robeH * 0.62, 0.036 * S, 0.008 * S, 2, 2.6));
  const spinePlate = markNamedPart(makeMesh('effigy_rear_spine_brace', spinePlateGeo, matMetal));
  spinePlate.position.set(0, L.plinthTopY + L.robeH * 0.50, -(L.rRobeWaist * 0.92 + 0.01 * S));
  statueGroup.add(spinePlate);
  spinePlateGeo.dispose();

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const anchorStrut = makeStrutBetween(
      `effigy_rear_anchor_${side}`,
      [sgn * 0.04 * S, L.plinthTopY + L.robeH * 0.68, -(L.rRobeWaist * 0.90)],
      [sgn * (L.rPlinthCap * 0.72), L.plinthTopY + 0.01 * S, -(L.rPlinthCap * 0.68)],
      [0.014 * S, 0.016 * S],
      matMetal,
      { embed: 0.018 * S, radialSeg: 8 }
    );
    statueGroup.add(anchorStrut);
  }

  // ---- 7. Structural Knob: Wrought-Iron Weeping Halo ('thorned_arch' | 'broken_crown' | 'none') ----
  if (haloStyle !== 'none') {
    const haloGroup = makeGroup('effigy_halo_group');
    statueGroup.add(haloGroup);

    // Mount bridge connecting halo firmly to rear shoulders
    const haloBridge = makeStrutBetween(
      'effigy_halo_mount_stem',
      [0, L.plinthTopY + L.robeH * 0.76, -(L.rRobeWaist * 0.85)],
      [0, L.haloCenterY + L.rHalo * 0.15, L.haloZ],
      [0.022 * S, 0.018 * S],
      matMetal,
      { embed: 0.025 * S, radialSeg: 8 }
    );
    haloGroup.add(haloBridge);

    const startDeg = haloStyle === 'broken_crown' ? -68 : -118;
    const endDeg = haloStyle === 'broken_crown' ? 96 : 118;
    const archSteps = 16;
    const archPts = [];
    for (let i = 0; i <= archSteps; i++) {
      const t = i / archSteps;
      const deg = startDeg + (endDeg - startDeg) * t;
      const rad = (deg * Math.PI) / 180;
      const gothicPoint = haloStyle === 'thorned_arch' ? Math.pow(Math.max(0, Math.cos(rad)), 3) * 0.08 * S : 0;
      archPts.push([
        Math.sin(rad) * L.rHalo,
        L.haloCenterY + Math.cos(rad) * L.rHalo + gothicPoint,
        L.haloZ
      ]);
    }
    const archGeo = makeTaperedTube(archPts, [0.016 * S, 0.022 * S, 0.016 * S], 18, 8);
    haloGroup.add(markNamedPart(makeMesh('effigy_halo_arch', archGeo, matMetal)));
    archGeo.dispose();

    const spikeAngles = haloStyle === 'broken_crown' ? [-45, 0, 52] : [-82, -42, 0, 42, 82];
    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.014 * S, 0.03 * S], [0.005 * S, 0.11 * S], [0, 0.135 * S]
    ], 6));
    for (let si = 0; si < spikeAngles.length; si++) {
      const rad = (spikeAngles[si] * Math.PI) / 180;
      const gothicPoint = haloStyle === 'thorned_arch' ? Math.pow(Math.max(0, Math.cos(rad)), 3) * 0.08 * S : 0;
      const spike = makeMesh(`effigy_halo_spike_${si + 1}`, spikeGeo, matTrim);
      spike.position.set(
        Math.sin(rad) * (L.rHalo - 0.008 * S),
        L.haloCenterY + Math.cos(rad) * (L.rHalo - 0.008 * S) + gothicPoint,
        L.haloZ
      );
      spike.rotation.z = -rad;
      haloGroup.add(spike);
    }
    spikeGeo.dispose();

    // Asymmetric hanging mini-censer from left arch horn
    const censerTop = archPts[archPts.length - 1];
    const censerBot = [censerTop[0] + 0.01 * S, censerTop[1] - 0.15 * S, censerTop[2]];
    haloGroup.add(makeStrutBetween('effigy_censer_chain', censerTop, censerBot, 0.007 * S, matMetal, { embed: 0.01 * S, radialSeg: 6 }));
    const censerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.055 * S], [0.022 * S, -0.035 * S], [0.036 * S, 0], [0.026 * S, 0.028 * S], [0, 0.042 * S]
    ], 8));
    const censer = makeMesh('effigy_hanging_censer', censerGeo, matTrim);
    censer.position.set(censerBot[0], censerBot[1] - 0.025 * S, censerBot[2]);
    haloGroup.add(censer);
    censerGeo.dispose();
  }

  // ---- 8. Structural Knob: Ritual Votive Candles on Plinth Steps ----
  if (hasOfferingCandles) {
    const candleGroup = makeGroup('effigy_candles_group');
    animGroup.add(candleGroup);

    const candleSpecs = [
      { id: 'c1', x: -0.34 * S, z: 0.28 * S, y: L.plinthBaseH, r: 0.034 * S, h: 0.14 * S },
      { id: 'c2', x: -0.26 * S, z: 0.35 * S, y: L.plinthBaseH, r: 0.028 * S, h: 0.095 * S },
      { id: 'c3', x: 0.32 * S, z: 0.29 * S, y: L.plinthBaseH, r: 0.032 * S, h: 0.125 * S },
      { id: 'c4', x: 0.38 * S, z: 0.19 * S, y: L.plinthBaseH, r: 0.025 * S, h: 0.08 * S },
      { id: 'c5', x: 0.22 * S, z: -0.26 * S, y: L.plinthBaseH + L.plinthMidH, r: 0.029 * S, h: 0.105 * S }
    ];

    const flameGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.012 * S], [0.013 * S, 0.026 * S], [0.005 * S, 0.046 * S], [0, 0.056 * S]
    ], 8);

    for (const cs of candleSpecs) {
      const tiltX = (rand() - 0.5) * 0.06;
      const tiltZ = (rand() - 0.5) * 0.06;
      const holder = makeGroup(`effigy_candle_${cs.id}`);
      // Embed slightly into plinth step so micro-tilt never floats
      holder.position.set(cs.x, cs.y - 0.008 * S, cs.z);
      holder.rotation.set(tiltX, 0, tiltZ);
      candleGroup.add(holder);

      const waxGeo = makeLatheProfile([
        [0, 0],
        [cs.r * 1.12, 0.0],
        [cs.r * 1.04, cs.h * 0.16],
        [cs.r * 0.96, cs.h * 0.78],
        [cs.r * 1.05, cs.h * 0.94],
        [cs.r * 0.72, cs.h],
        [0, cs.h * 0.94]
      ], 10);
      holder.add(makeMesh(`effigy_candle_wax_${cs.id}`, waxGeo, matWax));
      waxGeo.dispose();

      const flame = makeMesh(`effigy_candle_flame_${cs.id}`, flameGeo, matFlame, false);
      flame.position.set(0, cs.h + 0.004 * S, 0);
      holder.add(flame);
    }
    flameGeo.dispose();
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.basinY + L.basinH * 0.52, L.basinZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBase + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_effigy_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(statueGroup, {
    name: 'col_effigy_statue',
    type: 'capsule',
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