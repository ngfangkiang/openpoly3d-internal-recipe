// Asset: spigot_wine_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Horizontal oak wine cask on timber cradle with articulated brass spigot lever,
// recessed vintage crest medallion, bung stopper, and optional drip tray, mug & cellar lantern.

export const meta = {
  id: 'spigot_wine_barrel',
  name: 'Spigot Wine Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'liquid_dispenser', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'cellar', 'wine', 'barrel', 'keg', 'spigot', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the barrel for stacking candles, goblets, or small tavern props',
    slot_1: 'Pouring basin spot directly beneath the brass spigot nozzle for mugs or pitchers',
    interior_socket: 'Center of the wine cask for liquid level or enchanted brew status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'burgundy_cellar', 'gilded_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.74,
      max: 1.14,
      step: 0.04
    },
    hasServingSet: {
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
      label: 'Aged Oak Tavern Cask',
      values: { colorway: 'aged_oak', accentColor: '', barrelLength: 0.92, hasServingSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cellar Keg',
      values: { colorway: 'burgundy_cellar', accentColor: '', barrelLength: 0.74, hasServingSet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Pouring Tun',
      values: { colorway: 'gilded_tavern', accentColor: '', barrelLength: 1.14, hasServingSet: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Vintage Reserve',
      values: { colorway: 'burgundy_cellar', accentColor: '#FF9E2C', barrelLength: 0.96, hasServingSet: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Bare Aging Barrel',
      values: { colorway: 'gilded_tavern', accentColor: '#FF3B6B', barrelLength: 1.06, hasServingSet: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_tavern_tankard',
    'wall_mounted_torch',
    'stacked_oak_wine_rack',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'burgundy_cellar', 'gilded_tavern'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.74, 1.14, 0.92);
  const hasServingSet = options.hasServingSet !== undefined ? Boolean(options.hasServingSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasServingSet, openAmount, nightMode, scale: scaleVal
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
    aged_oak:        { wood: '#966339', woodDark: '#684020', cradle: '#784D2A', iron: '#3A414B', brass: '#D4A24C', copper: '#B86A42', wine: '#7A162C', wax: '#B8293D', glow: '#FF9E2C' },
    burgundy_cellar: { wood: '#724432', woodDark: '#4D2B20', cradle: '#5B3728', iron: '#313742', brass: '#C89B4F', copper: '#9F5C3D', wine: '#5E0E24', wax: '#9E1F38', glow: '#FF5C8A' },
    gilded_tavern:   { wood: '#87542C', woodDark: '#5B3418', cradle: '#6A4020', iron: '#443B34', brass: '#E6B84C', copper: '#C77A48', wine: '#8C1B30', wax: '#C93B4B', glow: '#FFB83F' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = barrelLength * S;
  const halfLen = len * 0.5;
  const chimeDepth = 0.042 * S;
  const headZ = halfLen - chimeDepth;
  const rBelly = 0.36 * S;
  const rHeadOuter = 0.285 * S;
  const rHeadInner = 0.258 * S;
  const cradleLift = 0.23 * S;
  const barrelCenterY = cradleLift + rBelly;
  const cradleZ = halfLen * 0.54;
  const cradleFootX = rBelly * 0.94;
  const cradleThick = 0.072 * S;
  const spigotY = barrelCenterY - rHeadInner * 0.44;
  const valveZ = headZ + 0.115 * S;
  const spigotTipZ = headZ + 0.185 * S;
  const spoutEndY = spigotY - 0.072 * S;
  const spoutEndZ = spigotTipZ + 0.022 * S;
  const rTray = 0.145 * S;
  const rMug = 0.062 * S;
  const mugH = 0.128 * S;
  const rLantern = 0.078 * S;

  const L = strictLayout({
    S, len, halfLen, chimeDepth, headZ, rBelly, rHeadOuter, rHeadInner,
    cradleLift, barrelCenterY, cradleZ, cradleFootX, cradleThick,
    spigotY, valveZ, spigotTipZ, spoutEndY, spoutEndZ,
    rTray, rMug, mugH, rLantern
  });

  const evalBarrelR = (z) => {
    const t = Math.max(-1, Math.min(1, z / L.halfLen));
    return L.rHeadOuter + (L.rBelly - L.rHeadOuter) * (1 - t * t * 0.92);
  };

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_barrel_oak', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weatherVal
  });
  const matWoodDark = makeMat('mat_barrel_oak_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: weatherVal
  });
  const matCradle = makeMat('mat_cradle_timber', 'wood_natural', {
    color: pal.cradle, roughness: 0.76, metalness: 0.02, weathering: weatherVal
  });
  const matCork = makeMat('mat_bung_cork', 'wood_natural', {
    color: '#C59B6D', roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matIron = makeMat('mat_hoop_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weatherVal
  });
  const matBrass = makeMat('mat_spigot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_drip_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWine = makeMat('mat_wine_liquid', 'glass_clear', {
    color: pal.wine, roughness: 0.10, metalness: 0.08,
    emissive: pal.wine, emissiveIntensity: 0.08
  });
  const matWax = makeMat('mat_wax_seal', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.04
  });
  const matGem = makeMat('mat_tap_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLanternFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_oak) matByName.mat_barrel_oak.color.set(p.wood);
    if (matByName.mat_barrel_oak_dark) matByName.mat_barrel_oak_dark.color.set(p.woodDark);
    if (matByName.mat_cradle_timber) matByName.mat_cradle_timber.color.set(p.cradle);
    if (matByName.mat_hoop_iron) matByName.mat_hoop_iron.color.set(p.iron);
    if (matByName.mat_spigot_brass) matByName.mat_spigot_brass.color.set(p.brass);
    if (matByName.mat_drip_copper) matByName.mat_drip_copper.color.set(p.copper);
    if (matByName.mat_wine_liquid) {
      matByName.mat_wine_liquid.color.set(p.wine);
      matByName.mat_wine_liquid.emissive.set(p.wine);
    }
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
    if (matByName.mat_tap_gem) {
      matByName.mat_tap_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tap_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_tap_gem, gHex, 1.35);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.25);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.65);
    }
  });

  // 1. Primary Oak Barrel Body (Watertight Recessed-Head Lathe)
  const caskPairs = [
    [0, -L.headZ],
    [L.rHeadInner, -L.headZ],
    [L.rHeadInner, -L.halfLen],
    [L.rHeadOuter, -L.halfLen]
  ];
  const bellySteps = 12;
  for (let i = 1; i < bellySteps; i++) {
    const zVal = -L.halfLen + (L.len * i) / bellySteps;
    caskPairs.push([evalBarrelR(zVal), zVal]);
  }
  caskPairs.push(
    [L.rHeadOuter, L.halfLen],
    [L.rHeadInner, L.halfLen],
    [L.rHeadInner, L.headZ],
    [0, L.headZ]
  );
  const caskGeo = makeLatheProfile(caskPairs, lodSeg(28, 16), null, 38);
  const caskMesh = markNamedPart(makeMesh('barrel_cask_body', caskGeo, matWood));
  caskMesh.rotation.x = Math.PI * 0.5;
  caskMesh.position.set(0, L.barrelCenterY, 0);
  animGroup.add(caskMesh);
  caskGeo.dispose();

  // Rear head structural batten & iron reinforcement bar (back_34 detail)
  const rearBattenGeo = makeRoundedBox(L.rHeadInner * 1.56, 0.056 * S, 0.024 * S, 0.008 * S, 1, smoothVal);
  const rearBatten = markNamedPart(makeMesh('barrel_rear_batten', rearBattenGeo, matWoodDark));
  rearBatten.position.set(0, L.barrelCenterY, -L.headZ - 0.010 * S);
  animGroup.add(rearBatten);
  rearBattenGeo.dispose();

  const rearPlugGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.028 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const rearPlug = makeMesh('barrel_rear_plug', rearPlugGeo, matCork);
  rearPlug.rotation.x = -Math.PI * 0.5;
  rearPlug.position.set(0, L.barrelCenterY + 0.095 * S, -L.headZ + 0.004 * S);
  animGroup.add(rearPlug);
  rearPlugGeo.dispose();

  // Front circular oak medallion plaque for vintage crest decal
  const rPlaque = L.rHeadInner * 0.44;
  const plaqueGeo = makeLatheProfile([
    [0, 0], [rPlaque, 0], [rPlaque, 0.014 * S], [rPlaque * 0.94, 0.018 * S], [0, 0.018 * S]
  ], 20);
  const plaqueMesh = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.rotation.x = Math.PI * 0.5;
  plaqueMesh.position.set(0, L.barrelCenterY + L.rHeadInner * 0.25, L.headZ - 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_vintage_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#4A2B15';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9E6E35';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    // Grape cluster emblem
    ctx2d.fillStyle = '#C93B4B';
    const grapes = [[-16, -12], [0, -12], [16, -12], [-8, 4], [8, 4], [0, 20]];
    for (const [gx, gy] of grapes) {
      ctx2d.beginPath();
      ctx2d.arc(cx + gx, cy + gy - 12, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.ellipse(cx + 10, cy - 34, 14, 7, -0.4, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F6DFB0';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE', cx, cy + 44, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.14 });

  mountSurfaceDecal('barrel_front_crest_decal', plaqueMesh, matCrestDecal, [rPlaque * 1.72, rPlaque * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Forged Iron Barrel Hoops with Riveted Clasps
  const hoopFracs = [-0.84, -0.35, 0.35, 0.84];
  const hoopWidth = 0.056 * S;
  const hoopThick = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, hoopWidth + 0.008 * S, 0.005 * S, 1, 2.8));

  for (const [idx, frac] of hoopFracs.entries()) {
    const hz = frac * L.halfLen;
    const rA = evalBarrelR(hz - hoopWidth * 0.5);
    const rB = evalBarrelR(hz + hoopWidth * 0.5);
    const rMid = evalBarrelR(hz);
    const rIn = Math.min(rA, rB) - 0.005 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, -hoopWidth * 0.5],
      [rA + hoopThick * 0.85, -hoopWidth * 0.5],
      [rMid + hoopThick, -hoopWidth * 0.36],
      [rMid + hoopThick, hoopWidth * 0.36],
      [rB + hoopThick * 0.85, hoopWidth * 0.5],
      [rIn, hoopWidth * 0.5],
      [rIn, -hoopWidth * 0.5]
    ], lodSeg(28, 16), null, 35));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${idx + 1}`, hoopGeo, matIron));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.barrelCenterY, hz);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const sideSign = idx % 2 === 0 ? 1 : -1;
    const claspAngle = sideSign * (0.28 + (idx % 2) * 0.08);
    const cx = Math.sin(claspAngle) * (rMid + hoopThick + 0.003 * S);
    const cy = L.barrelCenterY + Math.cos(claspAngle) * (rMid + hoopThick + 0.003 * S);
    const clasp = makeMesh(`barrel_hoop_clasp_${idx + 1}`, claspGeo, matIron);
    clasp.position.set(cx, cy, hz);
    clasp.rotation.z = -claspAngle;
    animGroup.add(clasp);

    for (const [rIdx, rzOff] of [-0.015 * S, 0.015 * S].entries()) {
      const rv = makeMesh(`barrel_hoop_rivet_${idx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      const rOut = rMid + hoopThick + 0.012 * S;
      rv.position.set(Math.sin(claspAngle) * rOut, L.barrelCenterY + Math.cos(claspAngle) * rOut, hz + rzOff);
      animGroup.add(rv);
    }
  }
  claspGeo.dispose();

  // 3. Top Bung Collar, Cork Stopper & Wax Seal (top_down detail)
  const topCrownY = L.barrelCenterY + L.rBelly;
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.032 * S, -0.012 * S],
    [0.064 * S, -0.012 * S],
    [0.060 * S, 0.014 * S],
    [0.044 * S, 0.018 * S],
    [0.032 * S, 0.016 * S],
    [0.032 * S, -0.012 * S]
  ], 18));
  const bungCollar = markNamedPart(makeMesh('barrel_bung_collar', bungCollarGeo, matBrass));
  bungCollar.position.set(0, topCrownY - 0.004 * S, 0);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungPlugGeo = makeLatheProfile([
    [0, -0.012 * S], [0.034 * S, -0.012 * S], [0.041 * S, 0.036 * S], [0.036 * S, 0.044 * S], [0, 0.044 * S]
  ], 16);
  const bungPlug = markNamedPart(makeMesh('barrel_bung_stopper', bungPlugGeo, matCork));
  bungPlug.position.set(0, topCrownY + 0.008 * S, 0);
  bungPlug.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
  animGroup.add(bungPlug);
  bungPlugGeo.dispose();

  const waxZ = -L.halfLen * 0.24;
  const waxX = 0.075 * S;
  const rAtWax = evalBarrelR(waxZ);
  const waxY = L.barrelCenterY + Math.sqrt(Math.max(0.01, rAtWax * rAtWax - waxX * waxX));
  const waxGeo = makeSmoothBlob(0.044 * S, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.28, scaleZ: 1.25, seed: 19
  });
  const waxSeal = markNamedPart(makeMesh('barrel_wax_seal', waxGeo, matWax));
  waxSeal.position.set(waxX, waxY - 0.002 * S, waxZ);
  waxSeal.rotation.z = -Math.atan2(waxX, waxY - L.barrelCenterY);
  animGroup.add(waxSeal);
  waxGeo.dispose();

  // 4. Sculpted Timber Cradle Stand & Tie-Beams (Zero Floor Float)
  const rCradleArc = evalBarrelR(L.cradleZ) - 0.010 * S;
  const saddlePts = [];
  const arcHalfAng = 0.96;
  const arcSegs = 12;
  saddlePts.push([-L.cradleFootX, 0.016 * S]);
  saddlePts.push([-L.cradleFootX * 0.92, L.barrelCenterY - Math.cos(arcHalfAng) * rCradleArc]);
  for (let i = 0; i <= arcSegs; i++) {
    const a = -arcHalfAng + (2 * arcHalfAng * i) / arcSegs;
    saddlePts.push([Math.sin(a) * rCradleArc, L.barrelCenterY - Math.cos(a) * rCradleArc]);
  }
  saddlePts.push([L.cradleFootX * 0.92, L.barrelCenterY - Math.cos(arcHalfAng) * rCradleArc]);
  saddlePts.push([L.cradleFootX, 0.016 * S]);
  saddlePts.push([L.cradleFootX * 0.56, 0.016 * S]);
  saddlePts.push([L.cradleFootX * 0.44, 0.095 * S]);
  saddlePts.push([-L.cradleFootX * 0.44, 0.095 * S]);
  saddlePts.push([-L.cradleFootX * 0.56, 0.016 * S]);

  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.cradleThick, 0.009 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, L.cradleThick + 0.018 * S, 0.006 * S, 1, 2.8));

  for (const [sIdx, sz] of [-L.cradleZ, L.cradleZ].entries()) {
    const tag = sz > 0 ? 'front' : 'rear';
    const saddle = markNamedPart(makeMesh(`cradle_saddle_${tag}`, saddleGeo, matCradle));
    saddle.position.set(0, 0, sz);
    animGroup.add(saddle);

    for (const sx of [-1, 1]) {
      const shoe = makeMesh(`cradle_shoe_${tag}_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matIron);
      shoe.position.set(sx * L.cradleFootX * 0.78, 0.012 * S, sz);
      animGroup.add(shoe);
    }
  }
  saddleGeo.dispose();
  shoeGeo.dispose();

  const beamLen = L.cradleZ * 2 + L.cradleThick + 0.095 * S;
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, beamLen, 0.009 * S, 1, smoothVal));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.026 * S, 0.005 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const beamX = sx * L.cradleFootX * 0.74;
    const beam = markNamedPart(makeMesh(`cradle_tie_beam_${sideTag}`, beamGeo, matWoodDark));
    beam.position.set(beamX, 0.135 * S, 0);
    animGroup.add(beam);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`cradle_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(beamX, 0.135 * S, sz * (beamLen * 0.5 + 0.004 * S));
      animGroup.add(bolt);
    }
  }
  beamGeo.dispose();
  boltGeo.dispose();

  // 5. Hero Brass Spigot Assembly + Zeroed Articulated Lever Pivot
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [0.056 * S, -0.018 * S],
    [0.058 * S, 0.010 * S],
    [0.044 * S, 0.020 * S],
    [0.032 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 16));
  const spigotFlange = markNamedPart(makeMesh('spigot_flange', flangeGeo, matBrass));
  spigotFlange.rotation.x = Math.PI * 0.5;
  spigotFlange.position.set(0, L.spigotY, L.headZ);
  animGroup.add(spigotFlange);
  flangeGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const screw = makeMesh(`spigot_flange_screw_${i + 1}`, rivetGeo, matIron);
    screw.position.set(Math.cos(a) * 0.042 * S, L.spigotY + Math.sin(a) * 0.042 * S, L.headZ + 0.012 * S);
    animGroup.add(screw);
  }
  rivetGeo.dispose();

  const bodyLen = L.spigotTipZ - L.headZ;
  const spigotBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S],
    [0.028 * S, -0.020 * S],
    [0.025 * S, bodyLen * 0.35],
    [0.033 * S, bodyLen * 0.45],
    [0.033 * S, bodyLen * 0.72],
    [0.023 * S, bodyLen * 0.80],
    [0.021 * S, bodyLen],
    [0, bodyLen]
  ], 16));
  const spigotBody = markNamedPart(makeMesh('spigot_body', spigotBodyGeo, matBrass));
  spigotBody.rotation.x = Math.PI * 0.5;
  spigotBody.position.set(0, L.spigotY, L.headZ);
  animGroup.add(spigotBody);
  spigotBodyGeo.dispose();

  const spoutCurve = [
    [0, L.spigotY, L.spigotTipZ - 0.018 * S],
    [0, L.spigotY - 0.006 * S, L.spigotTipZ + 0.012 * S],
    [0, L.spigotY - 0.030 * S, L.spigotTipZ + 0.022 * S],
    [0, L.spoutEndY, L.spoutEndZ]
  ];
  const spoutGeo = makeTaperedTube(spoutCurve, [0.022 * S, 0.020 * S, 0.018 * S, 0.015 * S], 12, 12, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('spigot_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const nozzleLipGeo = makeLatheProfile([
    [0.011 * S, 0], [0.021 * S, 0], [0.021 * S, 0.012 * S], [0.014 * S, 0.016 * S], [0.011 * S, 0.012 * S], [0.011 * S, 0]
  ], 14);
  const nozzleLip = makeMesh('spigot_nozzle_lip', nozzleLipGeo, matBrass);
  nozzleLip.position.set(0, L.spoutEndY - 0.004 * S, L.spoutEndZ);
  animGroup.add(nozzleLip);
  nozzleLipGeo.dispose();

  // Zeroed Rest Pose Lever Pivot (Y-axis rotation 0° closed -> 90° open)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.028 * S, L.valveZ], {
    role: 'spigot_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 90] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, openAmount * Math.PI * 0.5, 0]
  });

  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [0.022 * S, -0.016 * S], [0.018 * S, 0.014 * S],
    [0.014 * S, 0.048 * S], [0.022 * S, 0.056 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
  ], 14));
  const leverStem = markNamedPart(makeMesh('spigot_valve_stem', stemGeo, matBrass));
  leverOffset.add(leverStem);
  stemGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.022 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const leverBar = markNamedPart(makeMesh('spigot_lever_bar', barGeo, matBrass));
  leverBar.position.set(0, 0.056 * S, 0);
  leverOffset.add(leverBar);
  barGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.019 * S, 12, 8);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`spigot_lever_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matCopper);
    knob.position.set(sx * 0.074 * S, 0.056 * S, 0);
    leverOffset.add(knob);
  }
  knobGeo.dispose();

  const tapGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const tapGem = markNamedPart(makeMesh('spigot_valve_gem', tapGemGeo, matGem, false));
  tapGem.position.set(0, 0.076 * S, 0);
  leverOffset.add(tapGem);
  tapGemGeo.dispose();

  // Active Pouring Wine Stream when tap is opened (>= 0.25)
  if (openAmount >= 0.25) {
    const pourTargetY = hasServingSet ? (0.022 * S + L.mugH * 0.84) : 0.008 * S;
    const streamR = (0.005 + openAmount * 0.005) * S;
    const streamPts = [
      [0, L.spoutEndY + 0.002 * S, L.spoutEndZ],
      [0, (L.spoutEndY + pourTargetY) * 0.55, L.spoutEndZ + 0.004 * S],
      [0, pourTargetY, L.spoutEndZ + 0.006 * S]
    ];
    const streamGeo = makeTaperedTube(streamPts, [streamR * 1.15, streamR, streamR * 0.85], 10, 10, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('spigot_wine_stream', streamGeo, matWine, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();
  }

  // 6. Optional Serving Set: Hammered Copper Drip Tray, Oak Tankard Mug & Asymmetric Cellar Lantern
  if (hasServingSet) {
    const trayZ = L.spoutEndZ + 0.004 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTray * 0.84, 0],
      [L.rTray, 0.032 * S],
      [L.rTray * 1.04, 0.038 * S],
      [L.rTray * 0.94, 0.040 * S],
      [L.rTray * 0.80, 0.016 * S],
      [0, 0.014 * S]
    ], lodSeg(24, 14), null, 35));
    const trayMesh = markNamedPart(makeMesh('serving_drip_tray', trayGeo, matCopper));
    trayMesh.position.set(0, 0, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFloorY = 0.014 * S;
    const mugX = openAmount >= 0.25 ? 0 : 0.018 * S;
    const mugGeo = makeLatheProfile([
      [0, 0],
      [L.rMug * 1.04, 0],
      [L.rMug * 1.08, L.mugH * 0.35],
      [L.rMug * 0.96, L.mugH],
      [L.rMug * 0.84, L.mugH],
      [L.rMug * 0.82, L.mugH * 0.16],
      [0, L.mugH * 0.16]
    ], 18, null, 35);
    const mugMesh = markNamedPart(makeMesh('serving_tankard_mug', mugGeo, matWood));
    mugMesh.position.set(mugX, trayFloorY, trayZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = makeLatheProfile([
      [L.rMug * 0.94, -0.009 * S], [L.rMug * 1.12, -0.009 * S],
      [L.rMug * 1.12, 0.009 * S], [L.rMug * 0.94, 0.009 * S],
      [L.rMug * 0.94, -0.009 * S]
    ], 18);
    for (const [bIdx, by] of [L.mugH * 0.24, L.mugH * 0.78].entries()) {
      const mBand = makeMesh(`serving_mug_band_${bIdx + 1}`, mugBandGeo, matBrass);
      mBand.position.set(mugX, trayFloorY + by, trayZ);
      animGroup.add(mBand);
    }
    mugBandGeo.dispose();

    const handlePts = [
      [mugX + L.rMug * 0.90, trayFloorY + L.mugH * 0.78, trayZ],
      [mugX + L.rMug * 1.56, trayFloorY + L.mugH * 0.72, trayZ],
      [mugX + L.rMug * 1.54, trayFloorY + L.mugH * 0.30, trayZ],
      [mugX + L.rMug * 0.94, trayFloorY + L.mugH * 0.24, trayZ]
    ];
    const mugHandleGeo = makeTaperedTube(handlePts, 0.011 * S, 10, 8, { capEnds: true });
    const mugHandle = makeMesh('serving_mug_handle', mugHandleGeo, matWoodDark);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    const wineFillGeo = makeLatheProfile([
      [0, 0], [L.rMug * 0.85, 0], [L.rMug * 0.85, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const wineFill = makeMesh('serving_mug_wine', wineFillGeo, matWine, false);
    wineFill.position.set(mugX, trayFloorY + L.mugH * 0.80, trayZ);
    animGroup.add(wineFill);
    wineFillGeo.dispose();

    // Asymmetric Floor Cellar Lantern (sum-of-radii spaced clear of cradle foot)
    const lanternX = -(L.cradleFootX + L.rLantern + 0.055 * S);
    const lanternZ = L.cradleZ * 0.62;
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.96, 0.028 * S],
      [L.rLantern * 0.82, 0.042 * S], [0, 0.042 * S]
    ], 16));
    const lanternBase = markNamedPart(makeMesh('cellar_lantern_base', lanternBaseGeo, matIron));
    lanternBase.position.set(lanternX, 0, lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0.038 * S], [L.rLantern * 0.68, 0.038 * S],
      [L.rLantern * 0.74, 0.145 * S], [L.rLantern * 0.64, 0.185 * S], [0, 0.185 * S]
    ], 14);
    const lanternGlass = makeMesh('cellar_lantern_glass', lanternGlassGeo, matLanternGlass, false);
    lanternGlass.position.set(lanternX, 0, lanternZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 0.75, scaleY: 1.55, scaleZ: 0.75, seed: 31
    });
    const lanternFlame = markNamedPart(makeMesh('cellar_lantern_flame', flameGeo, matLanternFlame, false));
    lanternFlame.position.set(lanternX, 0.095 * S, lanternZ);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.175 * S], [L.rLantern * 0.92, 0.175 * S],
      [L.rLantern * 0.62, 0.225 * S], [0.022 * S, 0.248 * S], [0, 0.252 * S]
    ], 16));
    const lanternCap = markNamedPart(makeMesh('cellar_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, 0, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.036 * S, 0.0065 * S, 8, 14);
    const lanternBail = makeMesh('cellar_lantern_ring', bailGeo, matIron);
    lanternBail.position.set(lanternX, 0.268 * S, lanternZ);
    animGroup.add(lanternBail);
    bailGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, topCrownY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasServingSet ? 0.016 * S : 0.0, L.spoutEndZ + 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.barrelCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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