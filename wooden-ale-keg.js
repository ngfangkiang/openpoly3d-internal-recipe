// Asset: wooden_ale_keg | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Horizontal coopered oak ale keg on notched timber cradle with interactive brass spigot lever, bunghole cork, and optional drip tray tankard.
// Rig: hinge_mechanism (lever_pivot + zeroed rest pose) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'wooden_ale_keg',
  name: 'Wooden Ale Keg',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_tap', 'tavern_dispenser', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'keg', 'barrel', 'ale', 'prop', 'fantasy', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the keg for stacking lanterns, mugs, or small tavern props',
    slot_1: 'Drip tray spot directly beneath the brass spigot for tankards or flasks',
    interior_socket: 'Center volume inside the keg for liquid/status VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_tavern',
      options: ['oak_tavern', 'dark_stout', 'gilded_mead']
    },
    kegLength: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.12,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 4,
      max: 6,
      step: 1
    },
    hasDripMug: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Tavern Keg',
      values: { colorway: 'oak_tavern', kegLength: 0.90, scale: 1.0, hoopCount: 4, hasDripMug: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Cellar Cask',
      values: { colorway: 'dark_stout', kegLength: 0.72, scale: 0.80, hoopCount: 4, hasDripMug: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Mead Barrel',
      values: { colorway: 'gilded_mead', kegLength: 1.12, scale: 1.25, hoopCount: 6, hasDripMug: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Tavern Tap',
      values: { colorway: 'oak_tavern', kegLength: 0.95, scale: 1.0, hoopCount: 5, hasDripMug: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Long Ironbound Hogshead',
      values: { colorway: 'dark_stout', kegLength: 1.05, scale: 1.0, hoopCount: 6, hasDripMug: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_ale_tankard',
    'tavern_oak_table',
    'wall_mounted_torch',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_tavern', 'dark_stout', 'gilded_mead'], 'oak_tavern');
  const kegLength = clamp(options.kegLength, 0.72, 1.12, 0.90);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hoopCount = clampInt(options.hoopCount, 4, 6, 4);
  const hasDripMug = options.hasDripMug !== undefined ? Boolean(options.hasDripMug) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, kegLength, scale: scaleVal, hoopCount, hasDripMug, openAmount, nightMode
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
    oak_tavern:  { wood: '#9C6B3F', cradle: '#6E4726', hoop: '#3A414A', brass: '#D4A24C', cork: '#C8A376', foam: '#FFF6E5', gem: '#FF9E2C', crestBg: '#5C3A1E' },
    dark_stout:  { wood: '#6A4428', cradle: '#4A2F1C', hoop: '#2F3540', brass: '#B89B5E', cork: '#B38E63', foam: '#F2E6D0', gem: '#00E5FF', crestBg: '#3A2618' },
    gilded_mead: { wood: '#AD743B', cradle: '#784A22', hoop: '#C9963E', brass: '#E8BC52', cork: '#D2AD7C', foam: '#FFF9EC', gem: '#FF9E2C', crestBg: '#6B3E1B' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_tavern;

  const S = scaleVal;
  const kegLen = kegLength * S;
  const halfLen = kegLen * 0.5;
  const rEnd = 0.24 * S;
  const rBelly = 0.315 * S;
  const chimeDepth = 0.032 * S;
  const chimeThick = 0.022 * S;
  const hoopThick = 0.013 * S;
  const hoopW = 0.042 * S;
  const cradleClearY = 0.145 * S;
  const kegCenterY = cradleClearY + rBelly;
  const cradleZ = halfLen * 0.56;
  const cradleThick = 0.068 * S;
  const frontHeadZ = halfLen - chimeDepth;
  const rearHeadZ = -halfLen + chimeDepth;
  const spigotY = kegCenterY - rEnd * 0.44;
  const valveZ = frontHeadZ + 0.105 * S;
  const spigotTipZ = frontHeadZ + 0.168 * S;
  const dripShelfH = 0.036 * S;
  const dripShelfZ = spigotTipZ + 0.015 * S;

  const L = strictLayout({
    S, kegLen, halfLen, rEnd, rBelly, chimeDepth, chimeThick,
    hoopThick, hoopW, cradleClearY, kegCenterY, cradleZ, cradleThick,
    frontHeadZ, rearHeadZ, spigotY, valveZ, spigotTipZ, dripShelfH, dripShelfZ
  });

  const evalRadiusAtZ = (zPos) => {
    const u = Math.min(1, Math.abs(zPos) / L.halfLen);
    return L.rBelly - (L.rBelly - L.rEnd) * (u * u);
  };

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matCradle = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.cradle, roughness: 0.82, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHoop = makeMat('mat_keg_hoop', 'metal_hardware', {
    color: pal.hoop, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_keg_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matFoam = makeMat('mat_ale_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.46, metalness: 0.02
  });
  const matGem = makeMat('mat_tap_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.18,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_tavern;
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.cradle);
    if (matByName.mat_keg_hoop) matByName.mat_keg_hoop.color.set(p.hoop);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_ale_foam) matByName.mat_ale_foam.color.set(p.foam);
    if (matByName.mat_tap_gem) {
      matByName.mat_tap_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_tap_gem, p.gem, 0.18);
      setNightEmissive(matByName.mat_tap_gem, p.gem, 1.40);
    }
  });

  // 1. Primary Coopered Keg Body (watertight lathe revolved around Y, rotated +90 deg X so +Y -> +Z)
  const kegPairs = [
    [0, -L.halfLen + L.chimeDepth],
    [L.rEnd - L.chimeThick, -L.halfLen + L.chimeDepth],
    [L.rEnd - L.chimeThick, -L.halfLen],
    [L.rEnd, -L.halfLen]
  ];
  const bulgeSteps = 14;
  for (let i = 1; i < bulgeSteps; i++) {
    const t = i / bulgeSteps;
    const zVal = -L.halfLen + t * L.kegLen;
    kegPairs.push([evalRadiusAtZ(zVal), zVal]);
  }
  kegPairs.push(
    [L.rEnd, L.halfLen],
    [L.rEnd - L.chimeThick, L.halfLen],
    [L.rEnd - L.chimeThick, L.halfLen - L.chimeDepth],
    [0, L.halfLen - L.chimeDepth]
  );

  const kegGeo = makeLatheProfile(kegPairs, 24, null, 38);
  const kegMesh = markNamedPart(makeMesh('keg_body', kegGeo, matWood));
  kegMesh.rotation.x = Math.PI * 0.5;
  kegMesh.position.set(0, L.kegCenterY, 0);
  animGroup.add(kegMesh);
  kegGeo.dispose();

  // 2. Recessed Head Medallion Plates & Cooperage Cross-Cleats (Front +Z & Rear -Z)
  const rCrestPlate = L.rEnd * 0.42;
  const frontPlateGeo = makeLatheProfile([
    [0, -0.008 * S], [rCrestPlate, -0.008 * S], [rCrestPlate, 0.005 * S], [rCrestPlate * 0.94, 0.008 * S], [0, 0.008 * S]
  ], 18, null, 35);
  const frontPlate = makeMesh('keg_front_crest_plate', frontPlateGeo, matCradle);
  frontPlate.rotation.x = Math.PI * 0.5;
  frontPlate.position.set(0, L.kegCenterY + L.rEnd * 0.24, L.frontHeadZ + 0.002 * S);
  animGroup.add(frontPlate);

  const rearPlate = makeMesh('keg_rear_crest_plate', frontPlateGeo, matCradle);
  rearPlate.rotation.x = -Math.PI * 0.5;
  rearPlate.position.set(0, L.kegCenterY, L.rearHeadZ - 0.002 * S);
  animGroup.add(rearPlate);
  frontPlateGeo.dispose();

  const rearCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rEnd * 1.48, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const [idx, cyOff] of [[1, -L.rEnd * 0.48], [2, L.rEnd * 0.48]]) {
    const cleat = makeMesh(`keg_rear_cleat_${idx}`, rearCleatGeo, matCradle);
    cleat.position.set(0, L.kegCenterY + cyOff, L.rearHeadZ - 0.008 * S);
    animGroup.add(cleat);
  }
  rearCleatGeo.dispose();

  const matBrewCrest = makeCanvasDecal('mat_keg_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALE', w * 0.5, h * 0.44, w * 0.62);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST. 1420', w * 0.5, h * 0.68, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.14, clipCircle: true });

  const decalDiam = rCrestPlate * 1.72;
  mountSurfaceDecal('keg_front_crest_decal', frontPlate, matBrewCrest, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('keg_rear_crest_decal', rearPlate, matBrewCrest, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Forged Iron / Brass Barrel Hoops & Domed Rivets
  const hoopFracsMap = {
    4: [-0.86, -0.38, 0.38, 0.86],
    5: [-0.88, -0.48, 0.0, 0.48, 0.88],
    6: [-0.90, -0.56, -0.22, 0.22, 0.56, 0.90]
  };
  const hoopFracs = hoopFracsMap[hoopCount] || hoopFracsMap[4];
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const [hIdx, frac] of hoopFracs.entries()) {
    const hz = frac * L.halfLen;
    const zMin = hz - L.hoopW * 0.5;
    const zMax = hz + L.hoopW * 0.5;
    const rMin = evalRadiusAtZ(zMin);
    const rMid = evalRadiusAtZ(hz);
    const rMax = evalRadiusAtZ(zMax);
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rMin - 0.008 * S, zMin],
      [rMin + L.hoopThick * 0.72, zMin],
      [rMid + L.hoopThick, hz],
      [rMax + L.hoopThick * 0.72, zMax],
      [rMax - 0.008 * S, zMax],
      [rMin - 0.008 * S, zMin]
    ], 24, null, 35));
    const hoopMesh = makeMesh(`keg_hoop_${hIdx + 1}`, hoopGeo, matHoop);
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.kegCenterY, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rRiv = rMid + L.hoopThick + 0.002 * S;
    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
      const riv = makeMesh(`keg_rivet_${hIdx + 1}_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(ang) * rRiv, L.kegCenterY + Math.sin(ang) * rRiv, hz);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 4. Top Bunghole Collar & Micro-Tilted Cork Stopper
  const bungZ = hoopCount === 5 ? L.halfLen * 0.24 : 0;
  const rBungSurface = evalRadiusAtZ(bungZ);
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.036 * S, -0.012 * S], [0.056 * S, -0.012 * S], [0.054 * S, 0.012 * S],
    [0.038 * S, 0.014 * S], [0.036 * S, -0.012 * S]
  ], 16, null, 35));
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', bungCollarGeo, matHoop));
  bungCollar.position.set(0, L.kegCenterY + rBungSurface - 0.004 * S, bungZ);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungCorkGeo = makeLatheProfile([
    [0, -0.018 * S], [0.033 * S, -0.018 * S], [0.041 * S, 0.036 * S], [0.035 * S, 0.044 * S], [0, 0.044 * S]
  ], 14, null, 35);
  const bungCork = markNamedPart(makeMesh('keg_bung_cork', bungCorkGeo, matCork));
  bungCork.position.set(0, L.kegCenterY + rBungSurface + 0.004 * S, bungZ);
  bungCork.rotation.set((rand() - 0.5) * 0.07, 0, (rand() - 0.5) * 0.07);
  animGroup.add(bungCork);
  bungCorkGeo.dispose();

  // 5. Notched Timber Cradle Stand (Zero Floor Lift, Contoured Arc Saddle)
  const rCradle = evalRadiusAtZ(L.cradleZ);
  const arcHalfRad = 0.90;
  const rArc = rCradle - 0.006 * S;
  const cradleSideH = L.kegCenterY - rArc * Math.cos(arcHalfRad);
  const cradleTopHalfW = rArc * Math.sin(arcHalfRad) + 0.052 * S;
  const cradleFootHalfW = cradleTopHalfW + 0.036 * S;

  const saddlePts = [
    [-cradleFootHalfW, 0],
    [cradleFootHalfW, 0],
    [cradleTopHalfW, cradleSideH]
  ];
  const arcSteps = 8;
  for (let i = 0; i <= arcSteps; i++) {
    const theta = -Math.PI * 0.5 + arcHalfRad - (i / arcSteps) * (2 * arcHalfRad);
    saddlePts.push([Math.cos(theta) * rArc, L.kegCenterY + Math.sin(theta) * rArc]);
  }
  saddlePts.push([-cradleTopHalfW, cradleSideH]);

  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.cradleThick, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  for (const [sIdx, sz] of [[1, -L.cradleZ], [2, L.cradleZ]]) {
    const saddle = markNamedPart(makeMesh(`keg_cradle_saddle_${sIdx}`, saddleGeo, matCradle));
    saddle.position.set(0, 0, sz);
    animGroup.add(saddle);
  }
  saddleGeo.dispose();

  const stretcherLen = L.cradleZ * 2 + L.cradleThick + 0.075 * S;
  const stretcherX = cradleTopHalfW * 0.68;
  const stretcherY = 0.068 * S;
  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, stretcherLen, 0.008 * S, 1, 2.6));
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.5));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const stretcher = makeMesh(`keg_cradle_stretcher_${sideTag}`, stretcherGeo, matCradle);
    stretcher.position.set(sx * stretcherX, stretcherY, 0);
    animGroup.add(stretcher);

    for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
      const peg = makeMesh(`keg_cradle_peg_${sideTag}_${endTag}`, pegGeo, matHoop);
      peg.position.set(sx * stretcherX, stretcherY, sz * (stretcherLen * 0.5 + 0.006 * S));
      animGroup.add(peg);
    }

    makeStrutBetween(
      `keg_cradle_brace_${sideTag}`,
      [sx * stretcherX, stretcherY + 0.015 * S, -L.cradleZ + 0.02 * S],
      [sx * (cradleTopHalfW * 0.84), cradleSideH * 0.72, -L.cradleZ + 0.02 * S],
      0.018 * S, matHoop, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  stretcherGeo.dispose();
  pegGeo.dispose();

  // 6. Front Brass Spigot Assembly & Interactive Tap Lever (lever_pivot)
  const escGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [0.052 * S, -0.016 * S], [0.056 * S, 0.008 * S],
    [0.044 * S, 0.020 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
  ], 18, null, 35));
  const escMesh = markNamedPart(makeMesh('spigot_escutcheon', escGeo, matBrass));
  escMesh.rotation.x = Math.PI * 0.5;
  escMesh.position.set(0, L.spigotY, L.frontHeadZ);
  animGroup.add(escMesh);
  escGeo.dispose();

  const tapBodyLen = L.valveZ - L.frontHeadZ + 0.045 * S;
  const tapBodyGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.022 * S, tapBodyLen * 0.55], [0.026 * S, tapBodyLen * 0.82],
    [0.021 * S, tapBodyLen], [0, tapBodyLen]
  ], 14, null, 35);
  const tapBody = markNamedPart(makeMesh('spigot_body', tapBodyGeo, matBrass));
  tapBody.rotation.x = Math.PI * 0.5;
  tapBody.position.set(0, L.spigotY, L.frontHeadZ - 0.010 * S);
  animGroup.add(tapBody);
  tapBodyGeo.dispose();

  const valveBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.034 * S], [0.024 * S, -0.034 * S], [0.028 * S, -0.018 * S],
    [0.028 * S, 0.024 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
  ], 14, null, 35));
  const valveBoss = makeMesh('spigot_valve_boss', valveBossGeo, matBrass);
  valveBoss.position.set(0, L.spigotY, L.valveZ);
  animGroup.add(valveBoss);
  valveBossGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [0, L.spigotY, L.valveZ + 0.012 * S],
    [0, L.spigotY - 0.008 * S, L.spigotTipZ - 0.010 * S],
    [0, L.spigotY - 0.036 * S, L.spigotTipZ + 0.012 * S],
    [0, L.spigotY - 0.068 * S, L.spigotTipZ + 0.015 * S]
  ], [0.021 * S, 0.019 * S, 0.016 * S, 0.014 * S], 12, 12, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('spigot_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Interactive Tap Lever Pivot (Zeroed Rest Pose; preview angle sunk into lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.038 * S, L.valveZ], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.15, 0, 0] });

  const leverStemGeo = makeLatheProfile([
    [0, -0.014 * S], [0.013 * S, -0.014 * S], [0.011 * S, 0.026 * S],
    [0.018 * S, 0.036 * S], [0.012 * S, 0.044 * S], [0, 0.044 * S]
  ], 12, null, 35);
  const leverStem = makeMesh('tap_lever_stem', leverStemGeo, matBrass);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverHandleGeo = makeLatheProfile([
    [0, 0.038 * S], [0.013 * S, 0.038 * S], [0.020 * S, 0.095 * S],
    [0.024 * S, 0.125 * S], [0.016 * S, 0.136 * S], [0, 0.136 * S]
  ], 14, null, 35);
  const leverHandle = markNamedPart(makeMesh('tap_lever_handle', leverHandleGeo, matCradle));
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  const leverCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const leverGem = markNamedPart(makeMesh('tap_lever_gem', leverCapGeo, matGem, false));
  leverGem.position.set(0, 0.148 * S, 0);
  leverOffset.add(leverGem);
  leverCapGeo.dispose();

  // 7. Optional Front Drip Tray & Banded Wooden Ale Tankard (hasDripMug)
  if (hasDripMug) {
    const shelfD = (L.dripShelfZ + 0.115 * S) - L.cradleZ;
    const shelfCenterZ = L.cradleZ + shelfD * 0.5;
    const shelfGeo = makeRecessedPanel(0.26 * S, L.dripShelfH, shelfD, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
    const shelfMesh = markNamedPart(makeMesh('keg_drip_tray', shelfGeo, matCradle));
    shelfMesh.position.set(0, L.dripShelfH * 0.5, shelfCenterZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.008 * S, 0.14 * S, 0.003 * S, 1, 2.5));
    const grateMesh = makeMesh('keg_drip_grate', grateGeo, matBrass);
    grateMesh.position.set(0, L.dripShelfH - 0.006 * S, L.dripShelfZ);
    animGroup.add(grateMesh);
    grateGeo.dispose();

    const mugH = 0.162 * S;
    const mugBaseY = L.dripShelfH - 0.002 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.072 * S, mugH * 0.45],
      [0.064 * S, mugH], [0.052 * S, mugH], [0.050 * S, mugH * 0.80], [0, mugH * 0.80]
    ], 18, null, 35);
    const mugMesh = markNamedPart(makeMesh('ale_tankard_body', mugGeo, matWood));
    mugMesh.position.set(0, mugBaseY, L.dripShelfZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.062 * S, -0.010 * S], [0.075 * S, -0.010 * S], [0.075 * S, 0.010 * S], [0.062 * S, 0.010 * S], [0.062 * S, -0.010 * S]
    ], 18, null, 35));
    for (const [bIdx, by] of [[1, mugBaseY + mugH * 0.22], [2, mugBaseY + mugH * 0.78]]) {
      const mBand = makeMesh(`ale_tankard_band_${bIdx}`, mugBandGeo, matHoop);
      mBand.position.set(0, by, L.dripShelfZ);
      animGroup.add(mBand);
    }
    mugBandGeo.dispose();

    const handleGeo = makeTaperedTube([
      [0.058 * S, mugBaseY + mugH * 0.78, L.dripShelfZ],
      [0.108 * S, mugBaseY + mugH * 0.72, L.dripShelfZ],
      [0.112 * S, mugBaseY + mugH * 0.34, L.dripShelfZ],
      [0.062 * S, mugBaseY + mugH * 0.22, L.dripShelfZ]
    ], 0.013 * S, 12, 8, { capEnds: true });
    const mugHandle = makeMesh('ale_tankard_handle', handleGeo, matCradle);
    animGroup.add(mugHandle);
    handleGeo.dispose();

    const foamGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.04, scaleY: 0.56, scaleZ: 1.04, seed: 19
    });
    const foamMesh = markNamedPart(makeMesh('ale_tankard_foam', foamGeo, matFoam));
    foamMesh.position.set(0, mugBaseY + mugH * 0.94, L.dripShelfZ);
    animGroup.add(foamMesh);
    foamGeo.dispose();
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.kegCenterY + L.rBelly, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.dripShelfH, L.dripShelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.kegCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_ale_keg',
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